const asyncHandler = require("express-async-handler");
const {
  addToCartService,
  getCartService,
  removeItemService,
} = require("../services/cartService");

exports.addToCart = asyncHandler(async (req, res) => {
  const cart = await addToCartService(req.user._id, req.body);
  res.json(cart);
});

exports.getCart = asyncHandler(async (req, res) => {
  const cart = await getCartService(req.user._id);
  res.json(cart);
});

exports.removeItem = asyncHandler(async (req, res) => {
  const cart = await removeItemService(req.user._id, req.body.productId);
  res.json(cart);
});
  