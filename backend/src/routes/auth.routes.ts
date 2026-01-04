import { Router } from 'express'
import { login, verifyOtp, refreshToken, logout } from '../controllers/auth.controller.js'
import { validateLogin, validateVerifyOtp } from '../middleware/validation.js'

const router = Router()

router.post('/login', validateLogin, login)
router.post('/verify-otp', validateVerifyOtp, verifyOtp)
router.post('/refresh', refreshToken)
router.post('/logout', logout)

export default router

