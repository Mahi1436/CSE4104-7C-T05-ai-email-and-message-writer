import express from 'express'
import { protect } from '../middlewares/auth.middleware.js'
import { saveDraft, getDrafts, deleteDraft } from '../controllers/draft.controller.js'

const router = express.Router()
router.post('/', protect, saveDraft)
router.get('/', protect, getDrafts)
router.delete('/:id', protect, deleteDraft)
export default router
