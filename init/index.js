const mongoose = require("mongoose");

const Department = require("../models/depart");
const Category = require("../models/category");
const Division = require("../models/division");
const Product = require("../models/product");

const departmentData = require("./data/departments");
const categoryData = require("./data/categories");
const divisionData = require("./data/divisions");
const productData = require("./data/products");

mongoose
  .connect("mongodb://127.0.0.1:27017/ai-retail")
  .then(() => console.log("📦 MongoDB Connected"))
  .catch(err => console.log(err));

const seedDB = async () => {
  await Department.deleteMany({});
  await Category.deleteMany({});
  await Division.deleteMany({});
  await Product.deleteMany({});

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
  for (let prod of productData({ departments, categories, divisions })) {
    await Product.create(prod);
  }

  console.log("✅ Database seeded successfully!");
  mongoose.connection.close();
};

seedDB();
