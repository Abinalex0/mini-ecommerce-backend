const bcrypt = require("bcrypt");
const adminModel = require("../models/admin");
const userModel = require("../models/user");
const productsModel = require("../models/product");
const categoryModel = require("../models/category");
const orderModel = require("../models/order");
const SALT_ROUNDS = 10;

exports.loginAdmin = async ({ email, password }) => {
  const admin = await adminModel.findOne({ email });
  if (!admin) throw new Error("Invalid email or password");

  if (!admin.password.startsWith("$2b$")) {
    const hashed = await bcrypt.hash(admin.password, SALT_ROUNDS);
    admin.password = hashed;
    await admin.save();
  }

  const match = await bcrypt.compare(password, admin.password);
  if (!match) throw new Error("Invalid email or password");

  return admin;
};

exports.listUsers = async () => {
  return await userModel.find();
};

exports.listProducts = async () => {
  return await productsModel.find();
};

exports.createProduct = async ({
  id,
  name,
  price,
  description,
  stock,
  image,
}) => {
  return await productsModel.create({
    id,
    name,
    price,
    description,
    stock,
    image,
  });
};

exports.updateProduct = async (id, updates) => {
  const updated = await productsModel.findOneAndUpdate({ id }, updates, {
    new: true,
  });
  if (!updated) throw new Error("Product not found");
  return updated;
};

exports.deleteProduct = async (id) => {
  const deleted = await productsModel.deleteOne({ id });
  if (!deleted) throw new Error("product not found");
  return deleted;
};

exports.getAllCategories = async () => {
  return await categoryModel.find({}, { _id: 0, name: 1 });
};

exports.createCategory = async (name,id) => {
  const existing = await categoryModel.findOne({ name ,id});
  if (existing) throw new Error("Category already exists");
  return await categoryModel.create({ name ,id});
};

exports.updateCategory = async (id, updates) => {
  const updated = await categoryModel.findOneAndUpdate({ id }, updates, {
    new: true,
  });
  if (!updated) throw new Error("Category not found");
  return updated;
};
exports.deleteCategory=async(id)=>{
  const deleted=await categoryModel.deleteOne({id});
  if (!deleted) throw new Error("Category not found");
  return deleted;
}

exports.getAllOrders = async () => {
  return await orderModel .find()}


exports.updateOrderStatus=async(id,status)=>{
  const updated=await orderModel.findOneAndUpdate({orderId:id},{status},{new:true});
   if (!updated) throw new Error("Order not found");
  return updated;
}

exports.deleteOrder=async(id)=>{
  const deleted=await orderModel.findOneAndDelete({orderId:id});
  if (!deleted) throw new Error("Order not found");
  return deleted;
}
