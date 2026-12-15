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
    console.log("Products loaded:", allProducts);
  } catch (error) {
    console.error("Could not load products:", error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

loadProducts();
