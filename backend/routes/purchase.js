const express = require('express');
const PurchaseRequest = require('../models/PurchaseRequest');

const router = express.Router();

router.post('/', async (req, res) => {
  const { customerName, email, phone, message, selectedProperties } = req.body;

  try {
    if (!customerName || !email || !phone || !Array.isArray(selectedProperties)) {
      return res.status(400).json({ message: 'Name, email, phone, and selected properties are required.' });
    }

    const purchaseRequest = await PurchaseRequest.create({
      customerName,
      email,
      phone,
      message,
      selectedProperties,
    });

    return res.status(201).json(purchaseRequest);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
