const Product = require("../models/Product");

exports.createProductService = async (data, userId) => {
  const { name, description, price, category, stock, image } = data;

  if (!name || !description || !price || !category || !stock) {
    throw new Error("All product fields are required");
  }

  const product = await Product.create({
    name,
    description,
    price,
    category,
    stock,
    image,
    vendor: userId,
  });

  return product;
};

exports.getProductsService = async (query) => {
  const page = Number(query.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const keyword = query.keyword
    ? { name: { $regex: query.keyword, $options: "i" } }
    : {};

  const categoryFilter = query.category
    ? { category: query.category }
    : {};

  const priceFilter =
    query.minPrice && query.maxPrice
      ? {
          price: {
            $gte: Number(query.minPrice),
            $lte: Number(query.maxPrice),
          },
        }
      : {};

  return await Product.find({
    ...keyword,
    ...categoryFilter,
    ...priceFilter,
  })
    .skip(skip)
    .limit(limit)
    .populate("vendor", "name email");
};
