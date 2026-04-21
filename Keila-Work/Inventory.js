// Q6: Product One Object
const product1 = {
    name: "Indomie noodles",
    category: "food",
    price: 500,
    quantity: 8,
    minStockLevel: 10,
    discountRate: 0.15
};

// Print two-line summary
console.log(`Product: ${product1.name} (${product1.category})`);
console.log(`Price: ${product1.price} RWF | Quantity: ${product1.quantity} units`);

// Q7: Calculations
const totalValue = product1.price * product1.quantity;
const discountAmount = product1.price * product1.discountRate;
const discountedPrice = product1.price - discountAmount;

console.log(`Total stock value: ${totalValue} RWF`);
console.log(`Discount per unit: ${discountAmount} RWF`);
console.log(`Discounted price: ${discountedPrice} RWF`);

// Q8: Stock Status
if (product1.quantity === 0) {
    console.log(`${product1.name}: OUT OF STOCK - Reorder immediately.`);
} else if (product1.quantity < product1.minStockLevel) {
    console.log(`${product1.name}: LOW STOCK - ${product1.quantity} units remaining.`);
} else if (product1.quantity <= 50) {
    console.log(`${product1.name}: Healthy stock - ${product1.quantity} units.`);
} else {
    console.log(`${product1.name}: Well stocked - ${product1.quantity} units.`);
}

// Test by changing product1.quantity to 0, 8, 30
// Add comments with outputs

// Q9: Second Product
const product2 = {
    name: "Inyange juice",
    category: "drink",
    price: 1400,
    quantity: 14,
    minStockLevel: 10,
    discountRate: 0.15
};


// Price comparison
console.log("PRICE COMPARISON");
if (product1.price < product2.price) {
    const difference = product2.price - product1.price;
    console.log(`Budget pick: ${product1.name}`);
    console.log(`${product1.name} is ${difference} RWF cheaper than ${product2.name}.`);
} else if (product2.price < product1.price) {
    const difference = product1.price - product2.price;
    console.log(`Budget pick: ${product2.name}`);
    console.log(`${product2.name} is ${difference} RWF cheaper than ${product1.name}.`);
} else {
    console.log("Both products are the same price.");
}

// Q10: Combined Alerts
// Alert 1 - either out of stock
if (product1.quantity === 0 || product2.quantity === 0) {
    console.log("URGENT: One or more products out of stock!");
}

// Alert 2 - both below their minStockLevel
if (product1.quantity < product1.minStockLevel && product2.quantity < product2.minStockLevel) {
    console.log("RESTOCK ALERT: Both products need restocking.");
}

// Alert 3 - premium item at risk (price > 1500 AND quantity < minStockLevel)
if (product1.price > 1500 && product1.quantity < product1.minStockLevel) {
    console.log(`PRIORITY: ${product1.name} is premium and low stock.`);
}
if (product2.price > 1500 && product2.quantity < product2.minStockLevel) {
    console.log(`PRIORITY: ${product2.name} is premium and low stock.`);
}

// Q11: Inventory Report
console.log("=== KIGALI SHOP INVENTORY REPORT ===");
console.log("--------------------------------");

const totalProducts = 2;
console.log(`Total products: ${totalProducts}`);

const totalInventoryValue = (product1.price * product1.quantity) + (product2.price * product2.quantity);
console.log(`Total inventory value: ${totalInventoryValue} RWF`);

// Most expensive
let mostExpensiveName = product1.price > product2.price ? product1.name : product2.name;
let mostExpensivePrice = product1.price > product2.price ? product1.price : product2.price;
console.log(`Most expensive item: ${mostExpensiveName} (${mostExpensivePrice} RWF)`);

// Low-stock count
let lowStockCount = 0;
if (product1.quantity < product1.minStockLevel) lowStockCount++;
if (product2.quantity < product2.minStockLevel) lowStockCount++;
console.log(`Products needing restock: ${lowStockCount}`);

// Your insight
console.log("Insight: Indomie Noodles is below minimum stock. Restock before the next market day.");