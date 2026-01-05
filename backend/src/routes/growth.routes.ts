import { Router } from 'express'
import { getMarketingServices, purchaseMarketingService, getGrowthRecommendations } from '../controllers/growth.controller.js'
import { authenticate, authorizeRoles } from '../middleware/auth.js'

const router = Router()

router.get('/services', authenticate, getMarketingServices)
router.get('/recommendations', authenticate, authorizeRoles('ORG_ADMIN'), getGrowthRecommendations)
router.post('/purchase', authenticate, authorizeRoles('ORG_ADMIN'), purchaseMarketingService)

export default router
