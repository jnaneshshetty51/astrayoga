import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { env } from '../config/env.js'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid email or password', code: 'INVALID_CREDENTIALS' },
      })
    }

    // Compare password
    const isPasswordValid = user.password
      ? await bcrypt.compare(password, user.password)
      : false;

    // Development bypass: if no password set or is development, allow standard 'password123'
    // This is helpful because the current migration/seed might not have passwords set
    let authenticated = isPasswordValid;
    if (env.NODE_ENV === 'development' && password === 'password123') {
      authenticated = true;
    }

    if (!authenticated) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid email or password', code: 'INVALID_CREDENTIALS' },
      })
    }

    // Get organization data for subscription status
    let subscriptionStatus = null;
    let trialEndAt = null;

    if (user.organizationId) {
      let organization = await prisma.organization.findUnique({
        where: { id: user.organizationId },
        select: { id: true, subscriptionStatus: true, trialEndAt: true },
      });

      // AUTO-CONVERSION LOGIC: If trial expired, convert to ACTIVE_PAID
      if (
        organization?.subscriptionStatus === 'TRIAL_ACTIVE' &&
        organization.trialEndAt &&
        new Date(organization.trialEndAt) < new Date()
      ) {
        organization = await prisma.organization.update({
          where: { id: organization.id },
          data: { subscriptionStatus: 'ACTIVE_PAID' },
          select: { id: true, subscriptionStatus: true, trialEndAt: true }
        });
      }

      subscriptionStatus = organization?.subscriptionStatus || null;
      trialEndAt = organization?.trialEndAt?.toISOString() || null;
    }

    // Generate tokens
    const accessToken = jwt.sign(
      {
        userId: user.id,
        role: user.role,
        organizationId: user.organizationId,
        locationId: user.locationId
      },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN as any }
    )

    const refreshToken = jwt.sign(
      { userId: user.id },
      env.JWT_REFRESH_SECRET,
      { expiresIn: env.JWT_REFRESH_EXPIRES_IN as any }
    )

    // Store refresh token
    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    })

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        subscriptionStatus,
        trialEndAt,
      },
      tokens: {
        accessToken,
        refreshToken,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const sendOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { phone, email } = req.body

    // Validate that either phone or email is provided
    if (!phone && !email) {
      return res.status(400).json({
        success: false,
        error: { message: 'Phone number or email is required', code: 'MISSING_CONTACT' },
      })
    }

    let user = null

    // Find user by phone or email
    if (phone) {
      user = await prisma.user.findFirst({
        where: { phone },
      })
    } else if (email) {
      user = await prisma.user.findUnique({
        where: { email },
      })
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'User not found. Please check your credentials.', code: 'USER_NOT_FOUND' },
      })
    }

    // TODO: Implement actual OTP sending via SMS/Email service
    // For now, return success (development mode)
    const otp = Math.floor(100000 + Math.random() * 900000).toString() // 6-digit OTP

    // In development, return OTP in response for testing
    res.json({
      success: true,
      message: 'OTP sent successfully',
      ...(env.NODE_ENV === 'development' && { otp }), // Only include OTP in development
    })
  } catch (error) {
    next(error)
  }
}

export const startTrial = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        error: { message: 'Authentication required', code: 'UNAUTHORIZED' },
      });
    }

    // Get user's organization
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      include: { organization: true },
    });

    if (!user?.organization) {
      return res.status(404).json({
        success: false,
        error: { message: 'Organization not found', code: 'ORG_NOT_FOUND' },
      });
    }

    // Check if already on trial or paid
    if (user.organization.subscriptionStatus === 'TRIAL_ACTIVE' || user.organization.subscriptionStatus === 'ACTIVE_PAID') {
      return res.status(400).json({
        success: false,
        error: { message: 'Trial already active or subscription active', code: 'TRIAL_ALREADY_ACTIVE' },
      });
    }

    // Calculate trial end date (7 days from now)
    const trialEndDate = new Date();
    trialEndDate.setDate(trialEndDate.getDate() + 7);

    // Update organization to trial status
    const updatedOrg = await prisma.organization.update({
      where: { id: user.organization.id },
      data: {
        subscriptionStatus: 'TRIAL_ACTIVE',
        trialEndAt: trialEndDate,
      },
    });

    res.json({
      success: true,
      message: 'Trial started successfully',
      trialEndAt: trialEndDate.toISOString(),
      organization: {
        id: updatedOrg.id,
        subscriptionStatus: updatedOrg.subscriptionStatus,
        trialEndAt: updatedOrg.trialEndAt?.toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { fullName, studioName, email, phone, password } = req.body

    // Validate required fields
    if (!fullName || !studioName || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        error: { message: 'All fields are required', code: 'MISSING_FIELDS' },
      })
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: { message: 'User with this email already exists', code: 'EMAIL_ALREADY_EXISTS' },
      })
    }

    // Check if organization name already exists
    const existingOrg = await prisma.organization.findFirst({
      where: { name: studioName },
    })

    if (existingOrg) {
      return res.status(400).json({
        success: false,
        error: { message: 'Organization with this name already exists', code: 'ORG_NAME_EXISTS' },
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create organization first
    const organization = await prisma.organization.create({
      data: {
        name: studioName,
        email,
        phone,
        subscriptionStatus: 'FREE', // Start as free user
      },
    })

    // Create user as organization admin
    const user = await prisma.user.create({
      data: {
        name: fullName,
        email,
        phone,
        password: hashedPassword,
        role: 'ORG_ADMIN',
        organizationId: organization.id,
      },
    })

    // Generate tokens
    const accessToken = jwt.sign(
      {
        userId: user.id,
        role: user.role,
        organizationId: user.organizationId,
        locationId: user.locationId,
      },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN as any }
    )

    const refreshToken = jwt.sign(
      { userId: user.id },
      env.JWT_REFRESH_SECRET,
      { expiresIn: env.JWT_REFRESH_EXPIRES_IN as any }
    )

    // Store refresh token
    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    })

    res.status(201).json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        organizationId: user.organizationId,
        subscriptionStatus: organization.subscriptionStatus,
        trialEndAt: organization.trialEndAt?.toISOString() || null,
      },
      tokens: {
        accessToken,
        refreshToken,
      },
    })
  } catch (error) {
    next(error)
  }
}



export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        error: { message: 'Refresh token required', code: 'INVALID_REQUEST' },
      })
    }

    try {
      const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { userId: string }

      // Verify token exists in database
      const tokenRecord = await prisma.refreshToken.findFirst({
        where: {
          token: refreshToken,
          userId: decoded.userId,
          expiresAt: { gt: new Date() },
        },
        include: { user: true },
      })

      if (!tokenRecord) {
        return res.status(401).json({
          success: false,
          error: { message: 'Invalid refresh token', code: 'UNAUTHORIZED' },
        })
      }

      // Generate new access token
      const accessToken = jwt.sign(
        {
          userId: tokenRecord.userId,
          role: tokenRecord.user.role,
          organizationId: tokenRecord.user.organizationId,
          locationId: tokenRecord.user.locationId
        },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN as any }
      )

      res.json({
        success: true,
        tokens: {
          accessToken,
          refreshToken,
        },
      })
    } catch (error) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid refresh token', code: 'UNAUTHORIZED' },
      })
    }
  } catch (error) {
    next(error)
  }
}

export const logout = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body

    if (refreshToken && req.userId) {
      // Delete refresh token
      await prisma.refreshToken.deleteMany({
        where: {
          token: refreshToken,
          userId: req.userId,
        },
      })
    }

    res.json({
      success: true,
      message: 'Logged out successfully',
    })
  } catch (error) {
    next(error)
  }
}

