const express = require("express");
const {
  createProduct,
  getProducts,
  getProductById,
  addReview,
} = require("../controllers/productController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// GET ALL PRODUCTS
router.get("/", getProducts);

// GET SINGLE PRODUCT
router.get("/:id", getProductById);

// CREATE PRODUCT (ADMIN)
router.post("/", protect, adminOnly, createProduct);

// ADD REVIEW
router.post("/:id/reviews", protect, addReview);

module.exports = router;
