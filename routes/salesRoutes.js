const express = require('express');
const router = express.Router();
const { ensureAuth } = require('../middleware/auth');
const Sale = require('../models/salesModel');
const Product = require('../models/productModel');

// List sales
router.get('/', ensureAuth, async (req, res) => {
  const sales = await Sale.find().populate('salesAgentRef').populate('product');
  res.render('sales/list', { sales });
});

// Add sale
router.post('/add', ensureAuth, async (req, res) => {
  const { product, quantity, salesAgentRef } = req.body;
  const newSale = new Sale({ product, quantity, salesAgentRef });
  await newSale.save();
  res.redirect('/sales');
});

module.exports = router;
