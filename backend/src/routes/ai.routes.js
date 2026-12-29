import express from 'express'
import { protect } from '../middlewares/auth.middleware.js'
import { generateMessage } from '../controllers/ai.controller.js'

const router = express.Router()
router.post('/generate', protect, generateMessage)
export default router
