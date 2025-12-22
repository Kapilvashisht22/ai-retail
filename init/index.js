const mongoose = require("mongoose");

const Department = require("../models/depart");
const Category = require("../models/category");
const Division = require("../models/division");
const Product = require("../models/product");
const Order=require("../models/order");
const User=require("../models/user");

const departmentData = require("./data/departments");
const categoryData = require("./data/categories");
const divisionData = require("./data/divisions");
const productData = require("./data/products");
const orderData=require("./data/order");


mongoose
  .connect("mongodb://127.0.0.1:27017/ai-retail")
  .then(() => console.log("📦 MongoDB Connected"))
  .catch(err => console.log(err));

const seedDB = async () => {
  await Department.deleteMany({});
  await Category.deleteMany({});
  await Division.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});

  // 1️⃣ Departments
  const departments = {};
  for (let dept of departmentData) {
    const saved = await Department.create(dept);
    departments[saved.name] = saved._id;
  }

  // 2️⃣ Categories
  const categories = {};
  for (let cat of categoryData(departments)) {
    const saved = await Category.create(cat);
    categories[saved.name] = saved._id;
  }

  // 3️⃣ Divisions
  const divisions = {};
  for (let div of divisionData(categories)) {
    const saved = await Division.create(div);
    divisions[saved.name] = saved._id;
  }

  // 4️⃣ Products
  const products={};
  for (let prod of productData({ departments, categories, divisions })) {
    await Product.create(prod);
  }

    // 3️⃣ Divisions
  const orders = {};
  for (let ord of orderData(products)) {
    const saved = await Order.create(ord);
    orders[saved.name] = saved._id;
  }
  console.log("✅ Database seeded successfully!");
  mongoose.connection.close();
};

seedDB();
