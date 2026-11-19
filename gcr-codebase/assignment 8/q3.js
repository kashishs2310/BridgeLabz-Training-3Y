// Q3. Product Discount System (constructor function + prototype)

function Product(name, price) {
  this.name = name;
  this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
  return this.price - (this.price * percent) / 100;
};

const laptop = new Product("Laptop", 60000);
const phone = new Product("Phone", 25000);
const headphones = new Product("Headphones", 3000);

console.log(`${laptop.name}: Rs. ${laptop.price} -> Rs. ${laptop.applyDiscount(10)} (10% off)`);
console.log(`${phone.name}: Rs. ${phone.price} -> Rs. ${phone.applyDiscount(20)} (20% off)`);
console.log(`${headphones.name}: Rs. ${headphones.price} -> Rs. ${headphones.applyDiscount(50)} (50% off)`);

// Abstraction: the caller only uses applyDiscount(percent) and does not need
// to know how the new price is calculated. The calculation logic is hidden
// inside the method, so every product uses the same simple call.