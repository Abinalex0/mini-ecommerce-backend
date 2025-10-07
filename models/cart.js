const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: String,
  items:[{productId: String,
  quantity: Number}],


});
const cartModel = mongoose.model("cart", cartSchema);
module.exports = cartModel;
