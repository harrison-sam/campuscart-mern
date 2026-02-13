const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.placeOrderService = async (userId) => {
  const cart = await Cart.findOne({ user: userId }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    const error = new Error("Cart is empty");
    error.statusCode = 400;
    throw error;
  }

  let total = 0;
  const orderItems = [];

  for (let item of cart.items) {
    if (item.product.stock < item.quantity) {
      const error = new Error("Insufficient stock");
      error.statusCode = 400;
      throw error;
    }

    item.product.stock -= item.quantity;
    await item.product.save();

    total += item.product.price * item.quantity;

    orderItems.push({
      product: item.product._id,
      quantity: item.quantity,
      price: item.product.price,
    });
  }

  const order = await Order.create({
    user: userId,
    items: orderItems,
    totalAmount: total,
  });

  cart.items = [];
  await cart.save();

  return order;
};

exports.getUserOrdersService = async (userId) => {
  return await Order.find({ user: userId }).populate("items.product");
};

exports.updateOrderStatusService = async (orderId, status) => {
  const order = await Order.findById(orderId);

  if (!order) {
    const error = new Error("Order not found");
    error.statusCode = 404;
    throw error;
  }

  order.status = status;
  await order.save();

  return order;
};

exports.getRevenueService = async () => {
  const orders = await Order.find();

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  return {
    totalRevenue,
    totalOrders: orders.length,
  };
};
