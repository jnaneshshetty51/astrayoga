import { Router } from 'express'
import { getRevenueStats, getRevenueHistory, requestWithdrawal } from '../controllers/revenue.controller.js'
import { authenticate, authorizeRoles } from '../middleware/auth.js'

const router = Router()

router.get('/stats', authenticate, authorizeRoles('ORG_ADMIN', 'FINANCE'), getRevenueStats)
router.get('/history', authenticate, authorizeRoles('ORG_ADMIN', 'FINANCE'), getRevenueHistory)
router.post('/withdraw', authenticate, authorizeRoles('ORG_ADMIN'), requestWithdrawal)

export default router
