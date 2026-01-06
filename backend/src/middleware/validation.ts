import { body, validationResult } from 'express-validator'
import { Request, Response, NextFunction } from 'express'

export const validateLogin = [
  body('email').isEmail().withMessage('Invalid email address').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((err: any) => err.msg).join(', ')
      return res.status(400).json({
        success: false,
        error: {
          message: errorMessages,
          code: 'VALIDATION_ERROR'
        },
        errors: errors.array()
      })
    }
    next()
  },
]

export const validateSignup = [
  body('fullName').notEmpty().withMessage('Full name is required').trim(),
  body('studioName').notEmpty().withMessage('Studio name is required').trim(),
  body('email').isEmail().withMessage('Invalid email address').normalizeEmail(),
  body('phone').notEmpty().withMessage('Phone number is required').matches(/^[6-9]\d{9}$/).withMessage('Invalid phone number format'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((err: any) => err.msg).join(', ')
      return res.status(400).json({
        success: false,
        error: {
          message: errorMessages,
          code: 'VALIDATION_ERROR',
        },
        errors: errors.array(),
      })
    }
    next()
  },
]



