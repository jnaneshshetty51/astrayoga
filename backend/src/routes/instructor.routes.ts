import { Router } from 'express'
import { getInstructors, getInstructorById, getInstructorDashboardStats } from '../controllers/instructor.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

// Basic routes
router.get('/', getInstructors)
router.get('/dashboard-stats', getInstructorDashboardStats)
router.get('/:id', getInstructorById)


export default router

