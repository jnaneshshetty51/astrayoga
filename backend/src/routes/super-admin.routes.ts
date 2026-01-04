import { Router } from 'express'
import { authenticate, requireSuperAdmin } from '../middleware/auth.js'
import * as superAdminController from '../controllers/super-admin.controller.js'

const router = Router()

// All routes here require authentication and SUPER_ADMIN role
router.use(authenticate)
router.use(requireSuperAdmin)

// Organizations
router.get('/organizations', superAdminController.getOrganizations)
router.get('/organizations/:id', superAdminController.getOrganizationById)
router.put('/organizations/:id', superAdminController.updateOrganization)
router.delete('/organizations/:id', superAdminController.deleteOrganization)

// Platform Stats & Health
router.get('/platform/stats', superAdminController.getPlatformStats)
router.get('/platform/health', superAdminController.getPlatformHealth)

// Platform Settings
router.get('/platform/settings', superAdminController.getPlatformSettings)
router.put('/platform/settings', superAdminController.updatePlatformSettings)

// Payments (across all organizations)
router.get('/payments', superAdminController.getAllPayments)

// Subscriptions
router.get('/subscriptions', superAdminController.getAllSubscriptions)

// Audit Logs
router.get('/audit-logs', superAdminController.getAuditLogs)

export default router
