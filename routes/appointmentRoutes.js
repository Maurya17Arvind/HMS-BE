const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// Create appointment
router.post('/', appointmentController.createAppointment);
// Get all appointments
router.get('/', appointmentController.getAppointments);
// Get appointment by ID
router.get('/:id', appointmentController.getAppointmentById);
// Update appointment
router.put('/:id', appointmentController.updateAppointment);
// Delete appointment
router.delete('/:id', appointmentController.deleteAppointment);

module.exports = router;
