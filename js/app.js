// app.js - Thendral Organics product list
// cart.js is loaded before this file, so addToCart() can be used here.

// ---------- Page elements ----------
// AI-assisted (Claude): find the page elements once and keep them in constants. Checked by me: not yet
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const productGrid = document.getElementById("product-grid");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");

// ---------- State ----------
// AI-assisted (Claude): variables that remember the products, the selected category and loading. Checked by me: not yet
let allProducts = [];       // every product from data/products.json
let activeCategory = "All"; // the selected category button
let productsLoaded = false; // becomes true only after products.json loads successfully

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
    productsLoaded = true;
    statusMessage.textContent = ""; // remove the loading message
    showProducts();
  } catch (error) {
    console.error("Could not load products:", error);
    statusMessage.classList.add("is-error"); // red error style from style.css
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

// AI-assisted (Claude): turn 120 into "₹120.00" (Indian rupee format). Checked by me: not yet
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

  const stock = document.createElement("p");

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-primary add-btn";
  button.textContent = "Add to cart";

  if (product.inStock) {
    stock.className = "stock in-stock";
    stock.textContent = "In stock";
    button.addEventListener("click", function () {
      addToCart(product);
    });
  } else {
    // Out of stock is shown as text (not only colour), and the button cannot be clicked
    stock.className = "stock out-of-stock";
    stock.textContent = "Out of stock";
    button.disabled = true;
  }

  actions.appendChild(button);
  body.append(category, name, price, stock, actions);
  card.append(image, body);
  return card;
}

// AI-assisted (Claude): replace the grid contents with cards, or a message when nothing matches. Checked by me: not yet
function renderProducts(products) {
  productGrid.replaceChildren(); // remove the old cards

  if (products.length === 0) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = "No products match your search.";
    productGrid.appendChild(message);
    return;
  }

  products.forEach(function (product) {
    productGrid.appendChild(createProductCard(product));
  });
}

// AI-assisted (Claude): keep only products that match BOTH the category and the search text. Checked by me: not yet
function getFilteredProducts() {
  // trim() ignores extra spaces; toLowerCase() makes "MILLET" and "millet" the same
  const searchText = searchInput.value.trim().toLowerCase();

  return allProducts.filter(function (product) {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    // An empty search text is found inside every name, so it matches every product
    const matchesSearch = product.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });
}

// AI-assisted (Claude): filter the products, draw them and update "Showing X of Y products". Checked by me: not yet
function showProducts() {
  // If someone types before loading finishes (or after it failed), keep the status message
  if (!productsLoaded) {
    return;
  }

  const filteredProducts = getFilteredProducts();
  renderProducts(filteredProducts);
  resultCount.textContent = "Showing " + filteredProducts.length + " of " + allProducts.length + " products";
}

// Live search: the "input" event fires on every key press, paste, or when the search is cleared
searchInput.addEventListener("input", showProducts);

// AI-assisted (Claude): category buttons – mark the clicked one as pressed and refilter. Checked by me: not yet
const categoryButtons = filterButtons.querySelectorAll("button");

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category;

    // aria-pressed tells screen readers which button is selected; the CSS uses it for the green style
    categoryButtons.forEach(function (otherButton) {
      otherButton.setAttribute("aria-pressed", otherButton === button ? "true" : "false");
    });

    showProducts();
  });
});

loadProducts();
