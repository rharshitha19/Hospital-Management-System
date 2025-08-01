/*const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const auth = require('../middleware/auth');

router.get('/', auth(['admin','doctor','nurse']), async (req, res) => {
  const data = await Patient.find();
  res.json(data);
});

router.post('/', auth(['admin','doctor']), async (req, res) => {
  const p = new Patient(req.body);
  res.json(await p.save());
});

router.put('/:id', auth(['admin','doctor']), async (req, res) => {
  res.json(await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

router.delete('/:id', auth(['admin']), async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;*/
const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
// const auth = require('../middleware/auth'); // Temporarily disabled for testing

// 🔍 Fetch all patients
router.get('/', async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    console.error('Error fetching patients:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ➕ Add new patient
router.post('/', async (req, res) => {
  try {
    console.log('📥 Received Patient:', req.body); // ✅ Debug log
    const p = new Patient(req.body);
    const saved = await p.save();
    res.json(saved);
  } catch (err) {
    console.error('Error saving patient:', err);
    res.status(500).json({ error: 'Failed to save patient' });
  }
});

// ✏️ Update patient
router.put('/:id', async (req, res) => {
  try {
    const updated = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update patient' });
  }
});

// ❌ Delete patient
router.delete('/:id', async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete patient' });
  }
});

module.exports = router;


