const express = require('express');
const router = express.Router();
const { ensureAuth, ensureRole } = require('../middleware/auth');
const Product = require('../models/productModel');

// List products
router.get('/', ensureAuth, async (req, res) => {
  const products = await Product.find().populate('addedBy');
  res.render('products', { products });
});

// Add product (Manager only)
router.post('/add', ensureAuth, ensureRole('Manager'), async (req, res) => {
  const data = req.body;
  data.addedBy = req.session.userId;
  await Product.create(data);
  res.redirect('/products');
});

module.exports = router;
