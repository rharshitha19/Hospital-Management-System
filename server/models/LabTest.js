/*const mongoose = require('mongoose');
const labSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,
  testName: String,
  status: { type: String, enum: ['ordered','completed'] },
  reportUrl: String,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('LabTest', labSchema);*/
const mongoose = require('mongoose');
const labSchema = new mongoose.Schema({
  patientName: String,
  testName: String,
  result: String,
  date: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('LabTest', labSchema);

