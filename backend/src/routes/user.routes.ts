import { Router } from 'express'
import { getProfile, updateProfile } from '../controllers/user.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

router.get('/profile', getProfile)
router.put('/profile', updateProfile)

export default router

