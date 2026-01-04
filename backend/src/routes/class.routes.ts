import { Router } from 'express'
import { getClasses, getClassById, createClass, updateClass, deleteClass } from '../controllers/class.controller.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate) // All routes require authentication

router.get('/', getClasses)
router.get('/:id', getClassById)
router.post('/', createClass)
router.put('/:id', updateClass)
router.delete('/:id', deleteClass)

export default router

