const express  = require('express');
const router   = express.Router();
const Consumer = require('../models/Consumer');

// ── POST /api/consumers  →  Register a new consumer ──────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    // Basic validation
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, email, phone) are required.',
      });
    }

    // Check for duplicate email
    const existing = await Consumer.findOne({ email });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'A consumer with this email already exists.',
      });
    }

    const consumer = new Consumer({ name, email, phone });
    await consumer.save();

    res.status(201).json({
      success: true,
      message: 'Consumer registered successfully!',
      data: consumer,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── GET /api/consumers  →  Fetch all consumers ───────────────────────────────
router.get('/', async (req, res) => {
  try {
    const consumers = await Consumer.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: consumers.length,
      data: consumers,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── GET /api/consumers/:id  →  Fetch single consumer ─────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const consumer = await Consumer.findById(req.params.id);
    if (!consumer) {
      return res.status(404).json({ success: false, message: 'Consumer not found' });
    }
    res.json({ success: true, data: consumer });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

module.exports = router;
