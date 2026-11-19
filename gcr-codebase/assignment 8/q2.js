// Q2. Online Food Ordering (map + Error Handling)

const menu = [
  { item: "Burger", price: 120 },
  { item: "Pizza", price: 250 },
  { item: "Pasta", price: 180 },
  { item: "Coke", price: 50 },
];

function calculateBill(orderItems) {
  // map() to get the price list; throws if an item is not on the menu
  const prices = orderItems.map((name) => {
    const found = menu.find((m) => m.item.toLowerCase() === name.toLowerCase());
    if (!found) {
      throw new Error(`Invalid item ordered: "${name}" is not on the menu`);
    }
    return found.price;
  });

  // reduce() to calculate the total
  return prices.reduce((total, price) => total + price, 0);
}

// Valid order
try {
  const bill = calculateBill(["Burger", "Coke", "Pizza"]);
  console.log(`Total bill: Rs. ${bill}`);
} catch (error) {
  console.log(`Order failed: ${error.message}`);
}

// Invalid order
try {
  const bill = calculateBill(["Burger", "Sushi"]);
  console.log(`Total bill: Rs. ${bill}`);
} catch (error) {
  console.log(`Order failed: ${error.message}`);
}