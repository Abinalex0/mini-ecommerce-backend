const orderService = require("../services/orderService");

exports.getOrderByUser = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Invalid user" });

    const orders = await orderService.getOrderByUser(userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const userId = req.session.userId;
    const { id } = req.params;
    if (!userId) return res.status(401).json({ message: "Unauthorized user" });
    const ordersById = await orderService.getOrderById(userId, id);
    res.json(ordersById);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
