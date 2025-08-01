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
const express = require('express');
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

module.exports = router;

