const express = require('express');
const router = express.Router();
const { ensureAuth, ensureRole } = require('../middleware/auth');
const Worker = require('../models/workersModel');
const Stock = require('../models/stockModel');
const Sale = require('../models/salesModel');

// List all workers (Manager only)
router.get('/', ensureAuth, ensureRole('Manager'), async (req, res) => {
  const workers = await Worker.find();
  res.render('workers/list', { workers });
});

module.exports = router;
