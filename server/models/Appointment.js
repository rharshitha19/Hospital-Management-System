/*const mongoose = require('mongoose');
const apptSchema = new mongoose.Schema({
  patientId: mongoose.Schema.Types.ObjectId,
  doctorId: mongoose.Schema.Types.ObjectId,
  date: Date,
  status: { type: String, enum: ['scheduled','completed','cancelled'], default: 'scheduled' },
  offline: Boolean
});
module.exports = mongoose.model('Appointment', apptSchema);*/
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: String,
  doctorName: String,
  date: String,
  time: String,
  type: { type: String, enum: ['online', 'offline'], default: 'offline' },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);

