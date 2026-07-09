// Product list
const products = [
  "Laptop",
  "Smartphone",
  "Tablet",
  "Smartwatch",
  "Headphones",
  "Charger",
  "Power Bank"
];

function searchProduct() {
  let input = document.getElementById("searchBox").value;

  // 1. Remove extra spaces using trim()
  input = input.trim();

  // 2. Convert search text to lowercase
  const keyword = input.toLowerCase();

  // 3. Check whether product contains the search keyword using includes()
  const found = products.filter(product =>
    product.toLowerCase().includes(keyword)
  );

  // 4. Highlight the searched word using replace()
  const resultArea = document.getElementById("searchResult");
  if (found.length > 0) {
    resultArea.innerHTML = found.map(product => {
      const regex = new RegExp(keyword, "gi");
      return product.replace(regex, match => `<mark>${match}</mark>`);
    }).join("<br>");
  } else {
    resultArea.textContent = "No products found.";
  }
}