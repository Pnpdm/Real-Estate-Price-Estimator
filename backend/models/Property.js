const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  city: String,
  type: String,
  bedrooms: Number,
  minPrice: Number,
  maxPrice: Number,
  sqft: Number
});

module.exports = mongoose.model('Property', propertySchema);