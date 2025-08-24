const express = require('express');
const router = express.Router();
const medicationController = require('../controllers/medicationController');

// Create medication
router.post('/', medicationController.createMedication);
// Get all medications
router.get('/', medicationController.getMedications);
// Get medication by ID
router.get('/:id', medicationController.getMedicationById);
// Update medication
router.put('/:id', medicationController.updateMedication);
// Delete medication
router.delete('/:id', medicationController.deleteMedication);

module.exports = router;
