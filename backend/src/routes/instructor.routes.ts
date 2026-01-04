import { Router } from 'express'
import { getInstructors, getInstructorById } from '../controllers/instructor.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

router.get('/', getInstructors)
router.get('/:id', getInstructorById)

export default router

