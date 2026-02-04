const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  products: Array,
  total: Number,
  userId: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
