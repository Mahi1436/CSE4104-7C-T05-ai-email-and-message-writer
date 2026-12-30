import express from 'express'
import { protect } from '../middlewares/auth.middleware.js'
import { generateMessage, refineMessage, suggestReplies, proofreadText } from '../controllers/ai.controller.js'

const router = express.Router()
router.post('/generate', protect, generateMessage)
router.post('/refine', protect, refineMessage)
router.post('/reply', protect, suggestReplies)
router.post('/proofread', protect, proofreadText)
export default router
