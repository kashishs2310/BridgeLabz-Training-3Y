// Q6. E-Commerce Inventory System

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 55000, stock: 5 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2500, stock: 40 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 600, stock: 8 },
  { id: 4, name: "Jeans", category: "Clothing", price: 1500, stock: 25 },
  { id: 5, name: "Notebook", category: "Stationery", price: 80, stock: 100 },
  { id: 6, name: "Pen Pack", category: "Stationery", price: 120, stock: 3 },
];

// 1. filter()
function getLowStockProducts(items, limit = 10) {
  return items.filter((p) => p.stock < limit);
}

// 2. sort() (copy first so the original array is not mutated)
function sortProductsByPrice(items) {
  return [...items].sort((a, b) => a.price - b.price);
}

// 3. reduce()
function calculateTotalInventoryValue(items) {
  return items.reduce((total, p) => total + p.price * p.stock, 0);
}

// 4. reduce() + object grouping
function groupByCategory(items) {
  return items.reduce((groups, p) => {
    if (!groups[p.category]) groups[p.category] = [];
    groups[p.category].push(p);
    return groups;
  }, {});
}

console.log("Low stock products:", getLowStockProducts(products).map((p) => p.name));
console.log("Sorted by price:", sortProductsByPrice(products).map((p) => `${p.name} (${p.price})`));
console.log("Total inventory value: Rs.", calculateTotalInventoryValue(products));
console.log("Grouped by category:", JSON.stringify(groupByCategory(products), null, 2));