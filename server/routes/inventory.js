/*const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');
const auth = require('../middleware/auth');

router.get('/', auth(['admin','nurse']), async (req, res) => {
  res.json(await Inventory.find());
});
router.post('/', auth(['admin']), async (req, res) => {
  const i = new Inventory(req.body);
  res.json(await i.save());
});
router.put('/:id', auth(['admin']), async (req, res) => {
  res.json(await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});
module.exports = router;*/

/*const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');

router.post('/', async (req, res) => {
  try {
    const rec = new Inventory(req.body);
    await rec.save();
    res.status(201).json(rec);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  res.json(await Inventory.find());
});

module.exports = router;*/

const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');

// Create
router.post('/', async (req, res) => {
  try {
    const rec = new Inventory(req.body);
    await rec.save();
    res.status(201).json(rec);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  res.json(await Inventory.find());
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    await Inventory.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ message: 'Delete failed' });
  }
});

module.exports = router;


