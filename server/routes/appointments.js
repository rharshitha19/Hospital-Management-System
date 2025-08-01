/*const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');

router.get('/', auth(['admin','doctor','nurse']), async (req, res) => {
  res.json(await Appointment.find());
});
router.post('/', auth(['admin','doctor']), async (req, res) => {
  const a = new Appointment(req.body);
  res.json(await a.save());
});
router.put('/:id', auth(['admin','doctor']), async (req, res) => {
  res.json(await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});
router.delete('/:id', auth(['admin']), async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});
module.exports = router;*/

/*const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  const all = await Appointment.find();
  res.json(all);
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// Create new appointment
router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all appointments
router.get('/', async (req, res) => {
  try {
    const all = await Appointment.find();
    res.json(all);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete appointment by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ message: 'Appointment deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;


