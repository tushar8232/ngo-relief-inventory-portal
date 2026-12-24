const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');

// 1. GET all inventory items (supports filtering by ?center=Nagpur)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.center) {
      filter.centerLocation = req.query.center;
    }
    const items = await Inventory.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST a new inventory item
router.post('/', async (req, res) => {
  try {
    const newItem = new Inventory(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. PATCH stock quantity (+1 or -1 when supplies are added or distributed)
router.patch('/:id/stock', async (req, res) => {
  try {
    const { change } = req.body;
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    item.quantity = Math.max(0, item.quantity + Number(change));
    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
