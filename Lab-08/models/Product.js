const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: Number,
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);