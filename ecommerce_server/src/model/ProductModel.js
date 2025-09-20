const mongoose = require("mongoose");

const DataSchema = mongoose.Schema(
  {
    brand: { type: String, unique: true, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    stock: { type: Number, required: true },
  },
  {
    versionKey: false,
    timestamps: true,
  }
);

const ProductModel = mongoose.model("Product", DataSchema);

module.exports = ProductModel;
