const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorName: { type: String, required: true },
  itemName: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Food', 'Medical', 'Shelter', 'Other'], 
    default: 'Food' 
  },
  quantity: { type: Number, required: true },
  targetCenter: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Approved', 'Delivered'], 
    default: 'Pending' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);
