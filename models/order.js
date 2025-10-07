const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  userId: String,
  orderId: String,
  productId: String,
  quantity: Number,
  status: {
    type: String,
    enum: ["pending", "shipped", "delivered", "cancelled"],
    default: "pending",
  },
});

const orderModel = mongoose.model("order", orderSchema);
module.exports = orderModel;
