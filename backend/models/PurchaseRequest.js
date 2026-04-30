const mongoose = require('mongoose');

const purchaseRequestSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  message: {
    type: String,
    trim: true,
  },
  selectedProperties: [
    {
      type: {
        type: String,
      },
      city: String,
      area: String,
      bedrooms: Number,
      price: Number,
      sqft: Number,
      status: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('PurchaseRequest', purchaseRequestSchema);
