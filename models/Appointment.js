// Appointment model
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctor: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  department: { type: String },
  type: { type: String },
  notes: { type: String }
});

module.exports = mongoose.model('Appointment', appointmentSchema);
