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
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('email').isEmail().withMessage('Invalid email address').normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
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



