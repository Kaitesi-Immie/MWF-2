const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  type: { type: String, enum: ['Timber','Furniture','Hardwood','Softwood'], required: true },
  description: { type: String },
  costPrice: { type: Number, required: true, min: 0 },
  productPrice: { type: Number, required: true, min: 0 },
  supplierName: { type: String, required: true, trim: true },
  quality: { type: String },
  color: { type: String },
  measurements: { type: String },
  dateAdded: { type: Date, default: Date.now },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker' } // manager who added
});

module.exports = mongoose.model('Product', productSchema);
