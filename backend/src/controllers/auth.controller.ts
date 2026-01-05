import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import prisma from '../config/database.js'
import { generateOtp, verifyOtp as verifyOtpCode } from '../services/otp.service.js'
import { AuthRequest } from '../middleware/auth.js'

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, phone } = req.body

    // For now, generate OTP (in production, send via SMS/Email)
    const otp = generateOtp()
    const identifier = email || phone

    // Store OTP temporarily (in production, use Redis or similar)
    // For now, we'll just return it (development only)
    if (env.NODE_ENV === 'development') {
      console.log(`OTP for ${identifier}: ${otp}`)
    }

    // In production, send OTP via SMS/Email service

    res.json({
      success: true,
      message: 'OTP sent successfully',
      otpSent: true,
      ...(env.NODE_ENV === 'development' && { otp }), // Only in dev
    })
  } catch (error) {
    next(error)
  }
}

export const verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, phone, otp } = req.body

    if (env.NODE_ENV === 'development') {
      console.log('OTP Verification Request:', { email, phone, otp })
    }

    // For development: accept any 6-digit OTP starting with '1', or '000000'
    // This aligns with mobile mock behavior and simplifies testing
    const isDevelopmentValid = env.NODE_ENV === 'development' && (otp?.startsWith('1') || otp === '000000');

    if (isDevelopmentValid) {
      // Development mode: create or get user
      const identifier = email || phone

      let user = await prisma.user.findFirst({
        where: {
          OR: [
            email ? { email } : undefined,
            phone ? { phone } : undefined,
          ].filter(Boolean) as any,
        },
      })

      if (!user) {
        console.log(`Creating demo user for ${identifier}`)
        // Create demo user for development
        user = await prisma.user.create({
          data: {
            email: email || undefined,
            phone: phone || undefined,
            name: 'Demo User',
            role: 'CLIENT',
          },
        })
      }

      // Generate tokens
      const accessToken = jwt.sign(
        { userId: user.id, role: user.role },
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
    } else {
      console.warn('Invalid OTP attempt:', { identifier: email || phone, otp })
      res.status(400).json({
        success: false,
        error: { message: 'Invalid OTP. Please use 123456 for testing.', code: 'INVALID_OTP' },
      })
    }
  } catch (error: any) {
    console.error('OTP Verification Error:', error)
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
        { userId: tokenRecord.userId, role: tokenRecord.user.role },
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

