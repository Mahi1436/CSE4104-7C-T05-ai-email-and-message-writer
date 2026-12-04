import express from 'express'
import { protect } from '../middlewares/auth.middleware.js'
import { getProfile, updateProfile } from '../controllers/profile.controller.js'

const router = express.Router()
router.get('/', protect, getProfile)
router.put('/', protect, updateProfile)
export default router
