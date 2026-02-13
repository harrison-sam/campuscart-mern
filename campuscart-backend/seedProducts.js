const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/Product");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Seed connected to DB:", mongoose.connection.name);

    await Product.deleteMany();
    await Product.insertMany(products);

    console.log("All 18 Products Seeded Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const products = [
  {
    name: "A4 Notebook Pack",
    description: "High quality ruled A4 notebook set for college students.",
    price: 299,
    category: "Stationery",
    stock: 50,
    image: "/images/a4-notebook.jpg",
  },
  {
    name: "College Backpack",
    description: "Spacious and durable backpack for daily campus use.",
    price: 1499,
    category: "Essentials",
    stock: 25,
    image: "/images/backpack.jpg",
  },
  {
    name: "Bluetooth Headphones",
    description: "Wireless over-ear headphones with deep bass.",
    price: 1999,
    category: "Gadgets",
    stock: 30,
    image: "/images/blue-headphones.jpg",
  },
  {
    name: "Computer Networks Book",
    description: "Comprehensive guide to networking fundamentals.",
    price: 599,
    category: "Books",
    stock: 40,
    image: "/images/cn-book.jpg",
  },
  {
    name: "Data Structures Book",
    description: "Master DSA concepts for interviews and exams.",
    price: 699,
    category: "Books",
    stock: 35,
    image: "/images/dsa-book.jpg",
  },
  {
    name: "Operating Systems Book",
    description: "Complete OS reference for CSE students.",
    price: 749,
    category: "Books",
    stock: 30,
    image: "/images/os-books.jpg",
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB mechanical keyboard for coding and gaming.",
    price: 2499,
    category: "Electronics",
    stock: 15,
    image: "/images/m-keyboard.jpg",
  },
  {
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse for productivity.",
    price: 799,
    category: "Electronics",
    stock: 35,
    image: "/images/wireless-mouse.jpg",
  },
  {
    name: "USB-C Hub",
    description: "Multi-port USB-C hub for laptops.",
    price: 1499,
    category: "Electronics",
    stock: 20,
    image: "/images/usb-c-hub.jpg",
  },
  {
    name: "Scientific Calculator",
    description: "Advanced calculator for engineering students.",
    price: 899,
    category: "Stationery",
    stock: 20,
    image: "/images/sci-calc.jpg",
  },
  {
    name: "Gel Pen Set",
    description: "Smooth writing colorful gel pen pack.",
    price: 199,
    category: "Stationery",
    stock: 60,
    image: "/images/pen-set.jpg",
  },
  {
    name: "Water Bottle",
    description: "Stainless steel insulated water bottle.",
    price: 499,
    category: "Essentials",
    stock: 50,
    image: "/images/water-bottle.jpg",
  },
  {
    name: "Study Lamp",
    description: "LED study table lamp with adjustable brightness.",
    price: 699,
    category: "Essentials",
    stock: 30,
    image: "/images/study-lamp.jpg",
  },
  {
    name: "Laptop Stand",
    description: "Ergonomic aluminum laptop stand.",
    price: 899,
    category: "Gadgets",
    stock: 30,
    image: "/images/laptop-stand.jpg",
  },
  {
    name: "Power Bank",
    description: "10000mAh fast charging power bank.",
    price: 1299,
    category: "Gadgets",
    stock: 40,
    image: "/images/power-bank.jpg",
  },
  {
    name: "Sneakers",
    description: "Comfortable sneakers for everyday use.",
    price: 2199,
    category: "Lifestyle",
    stock: 25,
    image: "/images/sneakers.jpg",
  },
  {
    name: "Hoodie",
    description: "Comfortable cotton hoodie for campus wear.",
    price: 999,
    category: "Lifestyle",
    stock: 20,
    image: "/images/hoodie.jpg",
  },
  {
    name: "Wrist Watch",
    description: "Classic analog wrist watch.",
    price: 1799,
    category: "Lifestyle",
    stock: 15,
    image: "/images/wrist-watch.jpg",
  },
];

seedData();
