/*const mongoose = require('mongoose');
const billingSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  insuranceClaim: Boolean,
  paid: Boolean,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Billing', billingSchema);*/
const mongoose = require('mongoose');

const billingSchema = new mongoose.Schema({
  patientName: String,
  service: String,
  amount: Number,
  insurance: String,
}, { timestamps: true });

module.exports = mongoose.model('Billing', billingSchema);

