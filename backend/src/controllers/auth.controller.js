import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import Profile from '../models/Profile.js'

export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body
    if (!fullName || !email || !email.includes('@') || !password || password.length < 8) {
      return res.status(400).json({ success: false, message: 'Please provide valid fullName, email, and password (min 8 chars)' })
    }
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) return res.status(409).json({ success: false, message: 'Email is already registered' })

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ fullName, email, password: hashedPassword })
    await Profile.create({ user: user._id })

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({ success: true, message: 'User registered successfully', token })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email: email?.toLowerCase() }).select('+password')
    if (!user) return res.status(401).json({ success: false, message: 'Invalid email or password' })
    if (user.status === 'blocked') return res.status(403).json({ success: false, message: 'Account is blocked' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid email or password' })

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.status(200).json({ success: true, token, user: { id: user._id, fullName: user.fullName, role: user.role } })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
