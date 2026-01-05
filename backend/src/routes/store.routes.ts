import { Router } from 'express'
import { getStoreProducts, processAffiliateSale } from '../controllers/store.controller.js'
import { authenticate, authorizeRoles } from '../middleware/auth.js'

const router = Router()

router.get('/products', authenticate, getStoreProducts)
router.post('/process-sale', authenticate, authorizeRoles('SUPER_ADMIN'), processAffiliateSale)

export default router
