const express  = require('express');
const router   = express.Router();
const MenuItem = require('../models/MenuItem');

// ── POST /api/menu  →  Add a new menu item ────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, description, price, category, imageUrl } = req.body;

    if (!name || !description || price === undefined) {
      return res.status(400).json({
        success: false,
        message: 'name, description and price are required.',
      });
    }

    const item = new MenuItem({ name, description, price, category, imageUrl });
    await item.save();

    res.status(201).json({
      success: true,
      message: 'Menu item added successfully!',
      data: item,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── GET /api/menu  →  Fetch all menu items (with optional price filter) ───────
//
//  Query params:
//    ?maxPrice=100          → items below ₹100
//    ?minPrice=100&maxPrice=500  → items in ₹100–₹500 range
//
router.get('/', async (req, res) => {
  try {
    const filter = {};
    const { minPrice, maxPrice } = req.query;

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
    }

    // MongoDB aggregation: group by category, count items, compute avg price
    const aggregation = await MenuItem.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          items: { $push: '$$ROOT' },
        },
      },
    ]);

    // Also return flat list for convenience
    const items = await MenuItem.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      data: items,
      aggregation,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ── GET /api/menu/:id  →  Fetch single item ───────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

module.exports = router;
