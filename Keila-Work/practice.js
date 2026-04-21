// Question 1
const productName = "Indomie noodles";
const category = "food";
let price = 500;
let quantity = 20;
let instock = true;

console.log(productName);
console.log(category);
console.log(price);
console.log(quantity);
console.log(instock);
console.log(typeof price);

// Question 2
console.log(`${productName} (${category}) - ${price} RWF per unit`);
console.log(`${quantity} units in stock. In stock: ${instock}`);

const totalValue = price * quantity;
console.log(`Total value: ${totalValue} RWF`);

// Question 3
console.log(price > 1000);
console.log(quantity === 20);
console.log(quantity !== 0);
console.log(`Remainder after splitting 3 ways: ${totalValue % 3} RWF`);

const priceWithTax = price * 1.10;
console.log(`Price including 10% Tax: ${priceWithTax} RWF`);

// Question 4
if (quantity === 0) {
    console.log("CRITICAL: Out of stock. Reorder immediately.");
} else if (quantity < 10) {
    console.log("WARNING: Low stock. Consider reordering.");
} else if (quantity <= 50) {
    console.log("OK: Healthy stock level.");
} else {
    console.log("FULL: Warehouse well stocked.");
}

// TEST outputs as comments:
// quantity = 0 → CRITICAL: Out of stock...
// quantity = 5 → WARNING: Low stock...
// quantity = 100 → FULL: Warehouse well stocked.

//Question 5
// Q5: Product Object
const product = {
    name: "Imdomie noodles",
    category: "food",
    price: 500,
    quantity: 20,
    inStock: true  // true/false
};

// Print each property using dot notation
console.log(product.name);
console.log(product.category);  // category
console.log(product.price);  // price
console.log(product.quantity);  // quantity
console.log(product.instock);  // inStock

console.log(`${product.name} (${product.category}) - ${product.price} RwF, ${product.quantity} units in stock.`);

// Promotion: 20% off (multiply by 0.8)
product.price = product.price * 0.8;
console.log(`Promotion price: ${product.price} RwF`);