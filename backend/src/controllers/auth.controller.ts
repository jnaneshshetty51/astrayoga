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

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = req.body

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

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'CLIENT', // Default role for public signups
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

