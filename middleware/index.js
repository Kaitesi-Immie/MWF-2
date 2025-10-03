const multer = require('multer');
const path = require('path');

// ------------------ Auth ------------------
function ensureAuth(req,res,next){
  if(req.session.userId){
    return next();
  }
  res.redirect('/login');
}

// ------------------ Role Check ------------------
function ensureManager(req,res,next){
  if(req.session.role === 'Manager') return next();
  res.status(403).send('Access denied');
}

// ------------------ File Upload ------------------
const storage = multer.diskStorage({
  destination: './public/uploads/',
  filename: (req,file,cb)=>{
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

module.exports = { ensureAuth, ensureManager, upload };

// middleware/index.js

// Ensure user is logged in
function ensureAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  res.redirect('/');
}

// Ensure user is a manager
function ensureManager(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === 'Manager') {
    return next();
  }
  res.status(403).send('Access denied');
}

module.exports = { ensureAuth, ensureManager };
