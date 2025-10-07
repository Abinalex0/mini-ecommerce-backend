const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.get("/", orderController.getOrderByUser);
router.get("/:id",orderController.getOrderById)
module.exports = router;
