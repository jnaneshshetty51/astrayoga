import { Router } from 'express'
import { login, refreshToken, logout } from '../controllers/auth.controller.js'
import { validateLogin } from '../middleware/validation.js'

const router = Router()

router.post('/login', validateLogin, login)
router.post('/refresh', refreshToken)
router.post('/logout', logout)

export default router

