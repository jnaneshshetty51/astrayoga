import { Router } from 'express'
import { authenticate } from '../middleware/auth.js'
import * as organizationController from '../controllers/organization.controller.js'

const router = Router()

// All routes require authentication
router.use(authenticate)

// Stats and Profile
router.get('/stats', organizationController.getOrganizationStats)
router.get('/dashboard-stats', organizationController.getOwnerDashboardStats)
router.get('/profile', organizationController.getOrganizationProfile)
router.get('/locations', organizationController.getOrganizationLocations)

export default router
