import { body, validationResult } from 'express-validator'
import { Request, Response, NextFunction } from 'express'

export const validateLogin = [
  body('email').optional().isEmail().withMessage('Invalid email'),
  body('phone').optional().custom((value) => {
    if (value && typeof value === 'string') {
      // More lenient phone validation - just check it's not empty
      if (value.trim().length === 0) {
        throw new Error('Phone number cannot be empty');
      }
      // Basic validation - should contain digits
      if (!/^[\d\s\-\+\(\)]+$/.test(value)) {
        throw new Error('Phone number contains invalid characters');
      }
    }
    return true;
  }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      // Format errors consistently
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
    // Ensure at least email or phone is provided
    if (!req.body.email && !req.body.phone) {
      return res.status(400).json({
        success: false,
        error: { message: 'Either email or phone is required', code: 'VALIDATION_ERROR' },
      })
    }
    next()
  },
]

export const validateVerifyOtp = [
  body('email').optional().isEmail().withMessage('Invalid email'),
  body('phone').optional().custom((value) => {
    if (value && typeof value === 'string') {
      // More lenient phone validation - just check it's not empty
      if (value.trim().length === 0) {
        throw new Error('Phone number cannot be empty');
      }
      // Basic validation - should contain digits
      if (!/^[\d\s\-\+\(\)]+$/.test(value)) {
        throw new Error('Phone number contains invalid characters');
      }
    }
    return true;
  }),
  body('otp')
    .notEmpty()
    .withMessage('OTP is required')
    .isLength({ min: 4, max: 8 })
    .withMessage('OTP must be 4-8 characters')
    .matches(/^\d+$/)
    .withMessage('OTP must contain only digits'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      // Format errors consistently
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
    if (!req.body.email && !req.body.phone) {
      return res.status(400).json({
        success: false,
        error: { message: 'Either email or phone is required', code: 'VALIDATION_ERROR' },
      })
    }
    next()
  },
]

