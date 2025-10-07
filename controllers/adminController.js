const adminService = require("../services/adminService");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await adminService.loginAdmin({ email, password });

    req.session.adminId = admin._id;
    res.json({ message: "Admin login successful" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const users = await adminService.listUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.listProducts = async (req, res) => {
  try {
    const products = await adminService.listProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { id, name, price, description, stock, image } = req.body;
    const newProduct = await adminService.createProduct({
      id,
      name,
      price,
      description,
      stock,
      image,
    });
    res.status(201).json({ message: "product created", newProduct });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await adminService.updateProduct(id, req.body);
    res.status(200).json({ message: "Product updated", product: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await adminService.deleteProduct(id);
    res.status(200).json({ message: "Product Deleted", product: deleted });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await adminService.getAllCategories();
    res.json(categories);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { name, id } = req.body;

    if (!name) return res.status(400).json({ message: "Name is required" });
    const category = await adminService.createCategory(name, id);
    res
      .status(201)
      .json({ message: "Category created successfully", category });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await adminService.updateCategory(id, req.body);
    res.status(200).json({ message: "Product updated", product: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await adminService.deleteCategory(id);
    res.status(200).json({ message: "Category deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await adminService.getAllOrders();
    res.status(200).json({ message: "All orders retrieved", orders });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedOrder = await adminService.updateOrderStatus(id, status);
    res
      .status(200)
      .json({ message: "Order status updated", order: updatedOrder });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOrder = await adminService.deleteOrder(id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
