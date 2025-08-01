const mongoose = require('mongoose');
const patientSchema = new mongoose.Schema({
  name: String,
  dob: Date,
  gender: String,
  diagnosis: String,
  medicalHistory: [{ date: Date, diagnosis: String, notes: String }]
});
module.exports = mongoose.model('Patient', patientSchema);
