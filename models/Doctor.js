// Doctor model
const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  department: { type: String },
  experience: { type: String },
  phone: { type: String },
  email: { type: String },
  status: { type: String, default: 'Available' },
  location: { type: String },
  rating: { type: Number, default: 0 },
  patients: { type: Number, default: 0 }
});

module.exports = mongoose.model('Doctor', doctorSchema);
