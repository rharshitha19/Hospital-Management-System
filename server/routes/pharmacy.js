/*const express = require('express');
const router = express.Router();
const Pharmacy = require('../models/Pharmacy');
const auth = require('../middleware/auth');

router.get('/', auth(['admin','pharmacist']), async (req, res) => {
  res.json(await Pharmacy.find());
});
router.post('/', auth(['admin','pharmacist']), async (req, res) => {
  const p = new Pharmacy(req.body);
  res.json(await p.save());
});
module.exports = router;*/

/*const express = require('express');
const router = express.Router();
const Pharmacy = require('../models/Pharmacy');

router.post('/', async (req, res) => {
  try {
    const p = new Pharmacy(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  res.json(await Pharmacy.find());
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const Pharmacy = require('../models/Pharmacy');

// Create
router.post('/', async (req, res) => {
  try {
    const p = new Pharmacy(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  try {
    const records = await Pharmacy.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch records' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    await Pharmacy.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed' });
  }
});

module.exports = router;
