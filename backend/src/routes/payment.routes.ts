import { Router } from 'express'
import { getPayments, createPayment, verifyPayment } from '../controllers/payment.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

router.get('/', getPayments)
router.post('/', createPayment)
router.post('/verify', verifyPayment)

export default router

