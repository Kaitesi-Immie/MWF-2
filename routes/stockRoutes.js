const express = require('express');
const router = express.Router();
const { ensureAuth } = require('../middleware/auth');
const Stock = require('../models/stockModel');
const Product = require('../models/productModel');

// List stock
router.get('/', ensureAuth, async (req, res) => {
  const stock = await Stock.find().populate('product');
  res.render('stock/list', { stock });
});

// Add stock
router.post('/add', ensureAuth, async (req, res) => {
  const { product, quantity } = req.body;
  const newStock = new Stock({ product, quantity });
  await newStock.save();
  res.redirect('/stock');
});

module.exports = router;
