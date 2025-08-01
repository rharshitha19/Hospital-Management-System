/*const mongoose = require('mongoose');
const invSchema = new mongoose.Schema({
  itemName: String,
  quantity: Number,
  lowThreshold: Number
});
module.exports = mongoose.model('Inventory', invSchema);*/
const mongoose = require('mongoose');
const invSchema = new mongoose.Schema({
  itemName: String,
  quantity: Number,
  lowThreshold: Number
}, { timestamps: true });
module.exports = mongoose.model('Inventory', invSchema);

