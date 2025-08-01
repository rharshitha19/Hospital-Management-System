const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Billing = require('../models/Billing');

router.get('/', async (req, res) => {
  const patients = await Patient.countDocuments();
  const appointments = await Appointment.countDocuments({ date: { $gte: new Date() } });
  const revenueAgg = await Billing.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]);
  const revenue = revenueAgg[0]?.total || 0;
  res.json({ patients, appointments, revenue });
});

module.exports = router;
