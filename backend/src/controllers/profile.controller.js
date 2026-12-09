import Profile from '../models/Profile.js'

export const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate('user', 'fullName email role')
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' })
    res.json({ success: true, profile })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { defaultTone, outputLanguage, designation, institution, idNumber, phone } = req.body
    const profile = await Profile.findOneAndUpdate(
      { user: req.user.id },
      { defaultTone, outputLanguage, designation, institution, idNumber, phone },
      { new: true }
    )
    res.json({ success: true, message: 'Profile updated', profile })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
