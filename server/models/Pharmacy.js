/*const mongoose = require('mongoose');
const pharmSchema = new mongoose.Schema({
  prescriptionId: mongoose.Schema.Types.ObjectId,
  drugName: String,
  quantity: Number,
  dispensedBy: mongoose.Schema.Types.ObjectId,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Pharmacy', pharmSchema);*/
const mongoose = require('mongoose');
const pharmSchema = new mongoose.Schema({
  patientName: String,
  drugName: String,
  quantity: Number,
  date: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Pharmacy', pharmSchema);

