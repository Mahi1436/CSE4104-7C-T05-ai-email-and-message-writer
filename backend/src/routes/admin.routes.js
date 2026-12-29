import express from 'express'
import { protect, adminOnly } from '../middlewares/auth.middleware.js'

const router = express.Router()
router.get('/stats', protect, adminOnly, (req, res) => {
  res.json({ success: true, message: 'Admin stats' })
})
export default router
