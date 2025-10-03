const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const workerSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  NIN: { type: String, required: true, unique: true, trim: true },
  contact: { type: String, required: true, trim: true },
  bioData: { type: String },
  role: { type: String, enum: ['Manager', 'Sales', 'Stock'], required: true },
  registrationID: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  profilePic: { type: String, default: '/uploads/default.png' },
  createdAt: { type: Date, default: Date.now }
});

workerSchema.pre('save', async function(next) {
  if(this.isModified('password')){
    this.password = await bcryptjs.hash(this.password, 10);
  }
  next();
});

workerSchema.methods.comparePassword = async function(password){
  return await bcryptjs.compare(password, this.password);
}

module.exports = mongoose.model('Worker', workerSchema);
