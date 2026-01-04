import { Router } from 'express'
import { getBookings, createBooking, cancelBooking } from '../controllers/booking.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

router.get('/', getBookings)
router.post('/', createBooking)
router.delete('/:id', cancelBooking)

export default router

