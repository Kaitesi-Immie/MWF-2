const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  customerName: { type: String, required: true, trim: true },
  productType: { type: String, required: true, trim: true },
  productName: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  date: { type: Date, default: Date.now },
  paymentType: { type: String, enum: ['Cash','Cheque','Bank Overdraft'], required: true },
  salesAgentName: { type: String, required: true, trim: true },
  transportProvided: { type: Boolean, default: false },
  unitPrice: { type: Number, required: true, min: 0 },
  totalPrice: { type: Number, required: true, min: 0 }
});

module.exports = mongoose.model('Sale', saleSchema);
