// Two product arrays
const electronics = ["Laptop", "Smartphone", "Tablet"];
const accessories = ["Headphones", "Charger", "Power Bank"];

// 1. Merge arrays using spread operator
const mergedProducts = [...electronics, ...accessories];
const mergedList = document.getElementById("mergedProducts");
mergedProducts.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  mergedList.appendChild(li);
});

// 2. Add a new product while keeping original array unchanged
const newProduct = "Smartwatch";
const updatedProducts = [...electronics, newProduct];

// Show original products
const originalList = document.getElementById("originalProducts");
electronics.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  originalList.appendChild(li);
});

// Show updated products
const newList = document.getElementById("newProducts");
updatedProducts.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  newList.appendChild(li);
});

// 3. Checkout function using rest operator
function checkout(...products) {
  return `Total products received: ${products.length}`;
}

// Example checkout call
const checkoutResult = checkout("Laptop", "Smartphone", "Tablet", "Headphones", "Smartwatch");
document.getElementById("checkoutSummary").textContent = checkoutResult;