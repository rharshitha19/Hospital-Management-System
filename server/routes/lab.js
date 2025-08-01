/*const express = require('express');
const router = express.Router();
const LabTest = require('../models/LabTest');
const auth = require('../middleware/auth');

router.get('/', auth(['admin','doctor','labtech']), async (req, res) => {
  res.json(await LabTest.find());
});
router.post('/', auth(['admin','labtech']), async (req, res) => {
  const l = new LabTest(req.body);
  res.json(await l.save());
});
module.exports = router;*/

/*const express = require('express');
const router = express.Router();
const LabTest = require('../models/LabTest');

router.post('/', async (req, res) => {
  try {
    const t = new LabTest(req.body);
    await t.save();
    res.status(201).json(t);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  res.json(await LabTest.find());
});

module.exports = router;
*/

const express = require('express');
const router = express.Router();
const LabTest = require('../models/LabTest');

// Create
router.post('/', async (req, res) => {
  try {
    const t = new LabTest(req.body);
    await t.save();
    res.status(201).json(t);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Read
router.get('/', async (req, res) => {
  res.json(await LabTest.find());
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    await LabTest.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ message: 'Delete failed' });
  }
});

module.exports = router;

