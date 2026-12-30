import mongoose from 'mongoose'
import Draft from '../models/Draft.js'

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const saveDraft = async (req, res) => {
  try {
    const { feature, messageType, purpose, tone, length, inputText, title, subject, body } = req.body
    if (!inputText || !body) {
      return res.status(400).json({ success: false, message: 'inputText and body are required' })
    }
    const draft = await Draft.create({
      user: req.user.id, feature, messageType, purpose, tone, length, inputText, title, subject, body
    })
    res.status(201).json({ success: true, message: 'Draft saved successfully', draft })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// GET /api/drafts?type=email|message&search=text
export const getDrafts = async (req, res) => {
  try {
    const filter = { user: req.user.id }
    if (['email', 'message'].includes(req.query.type)) filter.messageType = req.query.type
    if (typeof req.query.search === 'string' && req.query.search.trim()) {
      const regex = new RegExp(escapeRegExp(req.query.search.trim().slice(0, 100)), 'i')
      filter.$or = [{ title: regex }, { subject: regex }, { body: regex }, { inputText: regex }]
    }
    const drafts = await Draft.find(filter).sort({ createdAt: -1 })
    res.status(200).json({ success: true, count: drafts.length, drafts })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// GET /api/drafts/summary -> counts for the dashboard and the 5 most recent drafts
export const getDraftSummary = async (req, res) => {
  try {
    const base = { user: req.user.id }
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    const [total, emails, messages, thisWeek, recent] = await Promise.all([
      Draft.countDocuments(base),
      Draft.countDocuments({ ...base, messageType: 'email' }),
      Draft.countDocuments({ ...base, messageType: 'message' }),
      Draft.countDocuments({ ...base, createdAt: { $gte: weekAgo } }),
      Draft.find(base).sort({ createdAt: -1 }).limit(5).select('title subject body inputText messageType createdAt'),
    ])
    res.status(200).json({ success: true, summary: { total, emails, messages, thisWeek }, recent })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// GET /api/drafts/:id
export const getDraft = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ success: false, message: 'Draft not found' })
    }
    const draft = await Draft.findOne({ _id: req.params.id, user: req.user.id })
    if (!draft) return res.status(404).json({ success: false, message: 'Draft not found' })
    res.status(200).json({ success: true, draft })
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

// DELETE /api/drafts -> removes all drafts of the logged-in user
export const deleteAllDrafts = async (req, res) => {
  try {
    const result = await Draft.deleteMany({ user: req.user.id })
    res.json({ success: true, message: 'All drafts deleted', deleted: result.deletedCount })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
