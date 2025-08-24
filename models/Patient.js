// Patient model
const mongoose = require('mongoose');


const patientSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  condition: { type: String },
  doctor: { type: String },
  lastVisit: { type: Date },
  status: { type: String, default: 'Active' }
});

module.exports = mongoose.model('Patient', patientSchema);
