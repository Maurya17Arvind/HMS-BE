// Medication model
const mongoose = require('mongoose');

const medicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String },
  manufacturer: { type: String },
  stock: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  status: { type: String, default: 'Available' },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Medication', medicationSchema);
