import { Router } from 'express'
import { getClients, getClientById } from '../controllers/client.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

router.get('/', getClients)
router.get('/:id', getClientById)

export default router

