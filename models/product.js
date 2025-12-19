const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true
  },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },

  division: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Division",
    required: true
  },

  stock: {
    type: Number,
    default: 0
  },

  sellingPrice: Number,
  mrp: Number,

  expiryDate: Date,

  lastSoldAt: Date
});

module.exports = mongoose.model("Product", productSchema);
