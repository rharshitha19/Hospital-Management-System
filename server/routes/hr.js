/*const express = require('express');
const router = express.Router();
const HR = require('../models/HR');
const auth = require('../middleware/auth');

router.get('/', auth(['admin']), async (req, res) => {
  res.json(await HR.find());
});
router.post('/', auth(['admin']), async (req, res) => {
  const rec = new HR(req.body);
  res.json(await rec.save());
});
module.exports = router;*/

/*const express = require('express');
const router = express.Router();
const HR = require('../models/HR');

router.post('/', async (req, res) => {
  try {
    const hrRec = new HR(req.body);
    await hrRec.save();
    res.status(201).json(hrRec);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  res.json(await HR.find());
});

module.exports = router;
*/

const express = require('express');
const router = express.Router();
const HR = require('../models/HR');

// Create
router.post('/', async (req, res) => {
  try {
    const hrRec = new HR(req.body);
    await hrRec.save();
    res.status(201).json(hrRec);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  res.json(await HR.find());
});

// Delete by ID
router.delete('/:id', async (req, res) => {
  try {
    await HR.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ message: 'Delete failed' });
  }
});

module.exports = router;

