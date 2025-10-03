const express = require('express');
const router = express.Router();
const { ensureAuth, ensureRole } = require('../middleware/auth');

// Manager Dashboard
router.get('/manager', ensureAuth, ensureRole('manager'), (req, res) => {
  res.render('managerDashboard', { name: req.session.name });
});

// Worker Dashboard
router.get('/worker', ensureAuth, ensureRole('worker'), (req, res) => {
  res.render('workerDashboard', { name: req.session.name });
});

module.exports = router;
