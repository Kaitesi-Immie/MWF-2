const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/userModel');

// ================= SIGNUP ================= //
router.get('/signup', (req, res) => res.render('signup'));

router.post('/signup', async (req, res) => {
  const { name, email, password, confirmPassword, role } = req.body;

  if (password !== confirmPassword) {
    return res.render('signup', { error: 'Passwords do not match' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('signup', { error: 'Email already registered' });
    }

    const newUser = new User({ name, role });
    await User.register(newUser, password); // passport-local-mongoose handles hashing

    res.redirect('/login');
  } catch (err) {
    console.error(err);
    res.render('signup', { error: 'Something went wrong. Please try again.' });
  }
});

// ================= LOGIN ================= //
router.get('/login', (req, res) => res.render('login'));

router.post('/login', passport.authenticate('local', {
  failureRedirect: '/login',
  failureFlash: true
}), (req, res) => {
  // Redirect based on role
  if (req.user.role === 'manager') return res.redirect('/dashboard/manager');
  if (req.user.role === 'worker') return res.redirect('/dashboard/worker');
});

// ================= LOGOUT ================= //
router.get('/logout', (req, res) => {
  req.logout(err => {
    if (err) console.error(err);
    res.redirect('/login');
  });
});

module.exports = router;
