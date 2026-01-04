import { body, validationResult } from 'express-validator'
import { Request, Response, NextFunction } from 'express'

export const validateLogin = [
  body('email').optional().isEmail().withMessage('Invalid email'),
  body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }
    // Ensure at least email or phone is provided
    if (!req.body.email && !req.body.phone) {
      return res.status(400).json({
        success: false,
        error: { message: 'Either email or phone is required' },
      })
    }
    next()
  },
]

export const validateVerifyOtp = [
  body('email').optional().isEmail().withMessage('Invalid email'),
  body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
  body('otp').isLength({ min: 4, max: 8 }).withMessage('OTP must be 4-8 characters'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }
    if (!req.body.email && !req.body.phone) {
      return res.status(400).json({
        success: false,
        error: { message: 'Either email or phone is required' },
      })
    }
    next()
  },
]

