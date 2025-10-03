const express = require('express');
const router = express.Router();
const { ensureAuth, ensureRole } = require('../middleware/auth');
const Stock = require('../models/stockModel');
const Sale = require('../models/salesModel');
const Worker = require('../models/workersModel');
const Product = require('../models/productModel');

// Stock report
router.get('/stock', ensureAuth, ensureRole('Manager'), async (req, res) => {
  const stocks = await Stock.find().populate('product');
  res.render('reports/stockReport', { stocks });
});

// Sales report
router.get('/sales', ensureAuth, async (req, res) => {
  let sales;
  if (req.session.userRole === 'Manager') {
    sales = await Sale.find().populate('product').populate('salesAgentRef');
  } else {
    sales = await Sale.find({ salesAgentRef: req.session.userId }).populate('product').populate('salesAgentRef');
  }
  res.render('reports/salesReport', { sales });
});

// Worker report
router.get('/workers', ensureAuth, ensureRole('Manager'), async (req, res) => {
  const workers = await Worker.find();
  res.render('reports/workerReport', { workers });
});

module.exports = router;
