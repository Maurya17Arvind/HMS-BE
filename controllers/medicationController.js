const Medication = require('../models/Medication');

// Create a new medication
exports.createMedication = async (req, res) => {
  try {
    const medication = new Medication(req.body);
    await medication.save();
    res.status(201).json(medication);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all medications
exports.getMedications = async (req, res) => {
  try {
    const medications = await Medication.find();
    const formatted = medications.map(m => ({
      id: m._id,
      name: m.name,
      category: m.category,
      manufacturer: m.manufacturer,
      stock: m.stock,
      status: m.status,
      price: m.price,
      lastUpdated: m.lastUpdated
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get medication by ID
exports.getMedicationById = async (req, res) => {
  try {
    const medication = await Medication.findById(req.params.id);
    if (!medication) return res.status(404).json({ error: 'Medication not found' });
    res.json(medication);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update medication
exports.updateMedication = async (req, res) => {
  try {
    const medication = await Medication.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!medication) return res.status(404).json({ error: 'Medication not found' });
    res.json(medication);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete medication
exports.deleteMedication = async (req, res) => {
  try {
    const medication = await Medication.findByIdAndDelete(req.params.id);
    if (!medication) return res.status(404).json({ error: 'Medication not found' });
    res.json({ message: 'Medication deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
