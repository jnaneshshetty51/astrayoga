import { Router } from 'express'
import {
    getInstructors,
    getInstructorById,
    getInstructorDashboardStats,
    updateInstructorProfile,
    getStudentNotes,
    addStudentNote,
    getSubstituteRequests,
    createSubstituteRequest,
    getSocialMediaPack
} from '../controllers/instructor.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

// Instructor Self-Service & Stats
router.get('/dashboard-stats', getInstructorDashboardStats)
router.put('/profile', updateInstructorProfile)

// Student Insights (Instructor access only)
router.get('/student-notes/:studentId', getStudentNotes)
router.post('/student-notes/:studentId', addStudentNote)

// Substitute Marketplace
router.get('/substitute-requests', getSubstituteRequests)
router.post('/substitute-requests', createSubstituteRequest)

// Branding & Marketing
router.get('/social-pack', getSocialMediaPack)

// General Instructor Browsing
router.get('/', getInstructors)
router.get('/:id', getInstructorById)

export default router

