const asyncHandler = require("express-async-handler");
const Product = require("../models/Product");

exports.createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, stock, image } = req.body;

  if (!name || !description || !price || !category || !stock) {
    res.status(400);
    throw new Error("All product fields are required");
  }

  const product = await Product.create({
    name,
    description,
    price,
    category,
    stock,
    image,
    vendor: req.user._id,
  });

  res.status(201).json(product);
});

exports.getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page);
  const limit = Number(req.query.limit) || 5;

  const keyword = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: "i" } }
    : {};

  const categoryFilter = req.query.category
    ? { category: req.query.category }
    : {};

  const priceFilter =
    req.query.minPrice && req.query.maxPrice
      ? {
          price: {
            $gte: Number(req.query.minPrice),
            $lte: Number(req.query.maxPrice),
          },
        }
      : {};

  const query = {
    ...keyword,
    ...categoryFilter,
    ...priceFilter,
  };

  if (page) {
    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .skip(skip)
      .limit(limit)
      .populate("vendor", "name email");

    res.json(products);
  } else {
    const products = await Product.find(query).populate(
      "vendor",
      "name email"
    );

    res.json(products);
  }
});

exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    "vendor",
    "name email"
  );

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.json(product);
});

exports.addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error("Product already reviewed");
  }

  const review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  product.reviews.push(review);
  product.numReviews = product.reviews.length;

  product.rating =
    product.reviews.reduce((acc, item) => item.rating + acc, 0) /
    product.reviews.length;

  await product.save();

  res.status(201).json({ message: "Review added successfully" });
});
