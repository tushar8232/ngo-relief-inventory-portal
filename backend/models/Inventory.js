const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Food', 'Medical', 'Shelter', 'Other'], 
    required: true 
  },
  quantity: { type: Number, required: true, default: 0 },
  minThreshold: { type: Number, default: 10 }, // Triggers "Low Stock" alert if quantity drops below this
  expiryDate: { type: Date },
  centerLocation: { type: String, required: true } // e.g., Nagpur, Mumbai, Pune
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
