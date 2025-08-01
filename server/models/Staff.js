/*const mongoose = require('mongoose');
const staffSchema = new mongoose.Schema({
  name: String,
  role: String,
  specialization: String,
  schedule: [{
    date: Date,
    shift: String
  }]
});
module.exports = mongoose.model('Staff', staffSchema);*/
const mongoose = require('mongoose');
const staffSchema = new mongoose.Schema({
  name: String,
  role: String,
  specialization: String
}, { timestamps: true });
module.exports = mongoose.model('Staff', staffSchema);

