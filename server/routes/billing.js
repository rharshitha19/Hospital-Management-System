/*const express = require('express');
const router = express.Router();
const Billing = require('../models/Billing');
const auth = require('../middleware/auth');

router.get('/', auth(['admin','doctor','nurse']), async (req, res) => {
  res.json(await Billing.find());
});
router.post('/', auth(['admin','nurse']), async (req, res) => {
  const b = new Billing(req.body);
  res.json(await b.save());
});
module.exports = router;*/
const express = require('express');
const router = express.Router();
const Billing = require('../models/Billing');

router.post('/', async (req, res) => {
  try {
    const bill = new Billing(req.body);
    await bill.save();
    res.status(201).json(bill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  const all = await Billing.find();
  res.json(all);
});

module.exports = router;

