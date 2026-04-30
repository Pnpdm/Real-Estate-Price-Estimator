const express = require('express');
const Property = require('../models/Property');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/', async (req, res) => {
  const { city, type, bedrooms, minPrice, maxPrice, sqft } = req.body;
  try {
    const property = await Property.create({ city, type, bedrooms, minPrice, maxPrice, sqft });
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
