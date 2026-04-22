const mongoose = require('mongoose');

const grocerySchema = new mongoose.Schema({
  name: { type: String, required: true },
  purchased: { type: Boolean, default: false }
});

module.exports = mongoose.model('Grocery', grocerySchema);
