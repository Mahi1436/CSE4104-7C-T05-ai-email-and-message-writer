import Draft from '../models/Draft.js'

export const saveDraft = async (req, res) => {
  try {
    const { feature, messageType, purpose, tone, length, inputText, subject, body } = req.body
    if (!inputText || !body) {
      return res.status(400).json({ success: false, message: 'inputText and body are required' })
    }
    const draft = await Draft.create({
      user: req.user.id, feature, messageType, purpose, tone, length, inputText, subject, body
    })
    res.status(201).json({ success: true, message: 'Draft saved successfully', draft })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getDrafts = async (req, res) => {
  try {
    const drafts = await Draft.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.status(200).json({ success: true, count: drafts.length, drafts })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const deleteDraft = async (req, res) => {
  try {
    const draft = await Draft.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!draft) return res.status(404).json({ success: false, message: 'Draft not found' })
    res.json({ success: true, message: 'Draft deleted successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
