import { Router } from 'express'
import { login, signup, sendOtp, startTrial, refreshToken, logout } from '../controllers/auth.controller.js'
import { validateLogin, validateSignup } from '../middleware/validation.js'

const router = Router()

router.post('/login', validateLogin, login)
router.post('/signup', validateSignup, signup)
router.post('/send-otp', sendOtp)
router.post('/start-trial', startTrial)
router.post('/refresh', refreshToken)
router.post('/logout', logout)

export default router

