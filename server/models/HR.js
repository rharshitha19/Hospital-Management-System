/*const mongoose = require('mongoose');
const hrSchema = new mongoose.Schema({
  staffId: mongoose.Schema.Types.ObjectId,
  leaveBalance: Number,
  salary: Number
});
module.exports = mongoose.model('HR', hrSchema);*/
const mongoose = require('mongoose');
const hrSchema = new mongoose.Schema({
  staffName: String,
  leaveBalance: Number,
  salary: Number
}, { timestamps: true });
module.exports = mongoose.model('HR', hrSchema);

