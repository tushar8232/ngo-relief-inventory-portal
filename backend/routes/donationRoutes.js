const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const Inventory = require('../models/Inventory');

// 1. GET all donation pledges
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST a new donation pledge (Donor submits supplies)
router.post('/', async (req, res) => {
  try {
    const newDonation = new Donation(req.body);
    const savedDonation = await newDonation.save();
    res.status(201).json(savedDonation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. PATCH approve & deliver donation (Automatically adds quantity to Inventory!)
router.patch('/:id/deliver', async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });
    if (donation.status === 'Delivered') {
      return res.status(400).json({ message: 'Donation already delivered' });
    }

    // Update donation status
    donation.status = 'Delivered';
    await donation.save();

    // Find matching item in that center's inventory (case-insensitive) or create it
    let stockItem = await Inventory.findOne({
      itemName: { $regex: new RegExp(`^${donation.itemName}$`, 'i') },
      centerLocation: donation.targetCenter
    });

    if (stockItem) {
      stockItem.quantity += donation.quantity;
      await stockItem.save();
    } else {
      stockItem = await Inventory.create({
        itemName: donation.itemName,
        category: donation.category || 'Food',
        quantity: donation.quantity,
        centerLocation: donation.targetCenter
      });
    }

    res.json({ donation, updatedInventory: stockItem });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
