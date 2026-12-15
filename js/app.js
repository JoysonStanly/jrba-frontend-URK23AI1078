// app.js - Thendral Organics product list
// cart.js is loaded before this file, so addToCart() can be used here.

// ---------- Page elements ----------
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const productGrid = document.getElementById("product-grid");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");

// ---------- State ----------
let allProducts = []; // every product from data/products.json

// AI-assisted (Claude): load the products with fetch, async/await and try/catch. Checked by me: not yet
async function loadProducts() {
  statusMessage.textContent = "Loading products…";

  try {
    const response = await fetch("data/products.json");

    // fetch() does not throw for a 404 or 500 page, so check the HTTP status ourselves
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }

    allProducts = await response.json();
    statusMessage.textContent = ""; // remove the loading message
    renderProducts(allProducts);
  } catch (error) {
    console.error("Could not load products:", error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

// Turns 120 into "₹120.00" (Indian rupee format)
function formatPrice(price) {
  return price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });
}

// AI-assisted (Claude): build one product card with safe DOM methods (no innerHTML). Checked by me: not yet
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const image = document.createElement("img");
  image.src = "https://placehold.co/300x200?text=" + product.id;
  image.alt = product.name;
  image.width = 300;
  image.height = 200;

  const body = document.createElement("div");
  body.className = "product-body";

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-primary add-btn";
  button.textContent = "Add to cart";
  button.addEventListener("click", function () {
    addToCart(product);
  });

  actions.appendChild(button);
  body.append(category, name, price, actions);
  card.append(image, body);
  return card;
}

// AI-assisted (Claude): replace the grid contents with cards for the given products. Checked by me: not yet
function renderProducts(products) {
  productGrid.replaceChildren(); // remove the old cards

  products.forEach(function (product) {
    productGrid.appendChild(createProductCard(product));
  });

  resultCount.textContent = "Showing " + products.length + " of " + allProducts.length + " products";
}

loadProducts();
