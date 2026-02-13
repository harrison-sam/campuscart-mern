const express = require("express");
const {
  placeOrder,
  getUserOrders,
  updateOrderStatus,
  getRevenue
} = require("../controllers/orderController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// User
router.post("/", protect, placeOrder);
router.get("/", protect, getUserOrders);

// Admin
router.put("/:id", protect, adminOnly, updateOrderStatus);
router.get("/analytics/revenue", protect, adminOnly, getRevenue);

module.exports = router;
