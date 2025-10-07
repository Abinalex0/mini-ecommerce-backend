const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const adminAuth = require("../middlewares/adminAuth");

router.post("/login", adminController.login);
router.get("/users", adminAuth, adminController.listUsers);
router.get("/products", adminAuth, adminController.listProducts);
router.post("/products", adminAuth, adminController.createProduct);
router.put("/products/:id", adminAuth, adminController.updateProduct);
router.delete("/products/:id", adminAuth, adminController.deleteProduct);
router.get("/categories",adminAuth,adminController.getAllCategories);
router.post("/categories",adminAuth,adminController.createCategory)
router.put("/categories/:id",adminAuth,adminController.updateCategory)
router.delete("/categories/:id",adminAuth,adminController.deleteCategory)
router.get("/orders",adminAuth,adminController.getAllOrders)
router.put("/orders/:id",adminAuth,adminController.updateOrderStatus)
router.delete("/orders/:id",adminAuth,adminController.deleteOrder)

module.exports = router;
