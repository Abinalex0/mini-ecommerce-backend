const cartModel = require("../models/cart");
const productsModel = require("../models/product");
const orderModel = require("../models/order");

exports.addToCart = async (userId, productId, quantity = 1) => {
  const product = await productsModel.findOne({id:productId});
  if (!product) throw new Error("Product not found");

  // find cart for this user
  let cart = await cartModel.findOne({ userId });

  if (!cart) {
    // create new cart if not exists
    cart = new cartModel({
      userId,
      items: [{ productId, quantity }],
    });
  } else {
    // check if product already exists in cart
    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
      // update quantity
      cart.items[itemIndex].quantity += quantity;
    } else {
      // add new product
      cart.items.push({ productId, quantity });
    }
  }

  await cart.save();
  return cart;
};
exports.updateCartItem = async (userId, productId, quantity) => {
  if (quantity <= 0) throw new Error("Quantity must be greater than 0");

  const cart = await cartModel.findOne({ userId });
  if (!cart) throw new Error("Cart not found");

  const item = cart.items.find(
    (i) => i.productId.toString() === productId
  );
  if (!item) throw new Error("Item not found in cart");

  item.quantity = quantity;
  await cart.save();

  return cart;
};
exports.deleteCartItem = async (userId, productId) => {
  const cart = await cartModel.findOne({ userId });
  if (!cart) throw new Error("Cart not found");

  cart.items = cart.items.filter(
    (item) => item.productId.toString() !== productId
  );

  await cart.save();
  return cart;
};
exports.clearCart = async (userId) => {
  const cart = await cartModel.findOne({ userId });
  if (!cart) throw new Error("Cart not found");
  cart.items = [];
  await cart.save();
  return { message: "Cart cleared successfully" };
};

exports.addOrder = async (userId,orderId, productId, quantity,status) => {
  const orders = await orderModel.create({ userId, orderId,productId, quantity ,status});
  return orders;
};