const asyncHandler = require("express-async-handler");
const {
  placeOrderService,
  getUserOrdersService,
  updateOrderStatusService,
  getRevenueService,
} = require("../services/orderService");

exports.placeOrder = asyncHandler(async (req, res) => {
  const order = await placeOrderService(req.user._id);
  res.status(201).json(order);
});

exports.getUserOrders = asyncHandler(async (req, res) => {
  const orders = await getUserOrdersService(req.user._id);
  res.json(orders);
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await updateOrderStatusService(
    req.params.id,
    req.body.status
  );
  res.json(order);
});

exports.getRevenue = asyncHandler(async (req, res) => {
  const revenue = await getRevenueService();
  res.json(revenue);
});
