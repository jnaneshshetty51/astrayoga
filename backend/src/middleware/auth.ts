import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export interface AuthRequest extends Request {
  userId?: string
  userRole?: string
  organizationId?: string
  locationId?: string
}


export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: { message: 'No token provided', code: 'UNAUTHORIZED' },
      })
    }

    const token = authHeader.substring(7)

    try {
      const decoded = jwt.verify(token, env.JWT_SECRET) as {
        userId: string;
        role: string;
        organizationId?: string;
        locationId?: string;
      }
      req.userId = decoded.userId
      req.userRole = decoded.role
      req.organizationId = decoded.organizationId
      req.locationId = decoded.locationId
      next()
    } catch (error) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid or expired token', code: 'UNAUTHORIZED' },
      })
    }
  } catch (error) {
    next(error)
  }
}

export const authorizeRoles = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      return res.status(403).json({
        success: false,
        error: {
          message: 'You do not have permission to perform this action',
          code: 'FORBIDDEN',
        },
      })
    }
    next()
  }
}

export const requireSuperAdmin = authorizeRoles('SUPER_ADMIN', 'super_admin')

