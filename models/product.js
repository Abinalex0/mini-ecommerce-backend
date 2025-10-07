const mongoose = require("mongoose");

const productsSchema = new mongoose.Schema({
  id: String,
  name: String,
  price: Number,
  description: String,
  stock: Number,
  image: String,
});

const productsModel = mongoose.model("products", productsSchema);
module.exports = productsModel;
