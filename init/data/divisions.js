module.exports = (categories) => {
  if (!categories["Rice & Grains"]) {
    throw new Error("❌ Category 'Rice & Grains' not found");
  }

  if (!categories["Dairy"]) {
    throw new Error("❌ Category 'Dairy' not found");
  }

  return [
    {
      name: "Basmati Rice",
      category: categories["Rice & Grains"]
    },
    {
      name: "Wheat & Flour",
      category: categories["Rice & Grains"]
    },
    {
      name: "Milk Products",
      category: categories["Dairy"]
    }
  ];
};
