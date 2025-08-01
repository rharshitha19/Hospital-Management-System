/*const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const auth = require('../middleware/auth');

router.get('/', auth(['admin']), async (req, res) => {
  res.json(await Staff.find());
});
router.post('/', auth(['admin']), async (req, res) => {
  const s = new Staff(req.body);
  res.json(await s.save());
});
module.exports = router;*/
const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');

router.post('/', async (req, res) => {
  try {
    const s = new Staff(req.body);
    await s.save();
    res.status(201).json(s);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  res.json(await Staff.find());
});

module.exports = router;
