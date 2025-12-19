module.exports = ({ departments, categories, divisions }) => {

  // 🚨 Guards (VERY IMPORTANT)
  if (!divisions["Basmati Rice"]) {
    throw new Error("❌ Division 'Basmati Rice' not found");
  }

  if (!divisions["Milk Products"]) {
    throw new Error("❌ Division 'Milk Products' not found");
  }

  return [
    {
      name: "India Gate Basmati Rice 5kg",
      department: departments["Groceries"],
      category: categories["Rice & Grains"],
      division: divisions["Basmati Rice"],

      stock: 120,
      sellingPrice: 650,
      mrp: 700,

      expiryDate: new Date("2026-06-01")
    },

    {
      name: "Amul Toned Milk 1L",
      department: departments["Groceries"],
      category: categories["Dairy"],
      division: divisions["Milk Products"],

      stock: 45,
      sellingPrice: 56,
      mrp: 58,

      expiryDate: new Date("2025-01-15")
    }
  ];
};
