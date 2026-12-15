# Thendral Organics – Shop

A responsive shop page for **Thendral Organics**, a small organic food shop in Gandhipuram, Coimbatore. Customers can browse millets, cold-pressed oils, spices and healthy snacks, search for products by name, filter by category and add products to a shopping cart.

Built for the JRBA Section 2 Front-end Developer Assessment.

- **Live site:** https://joysonstanly.github.io/jrba-frontend-URK23AI1078/
- **Repository:** https://github.com/JoysonStanly/jrba-frontend-URK23AI1078

## Technology stack

- **HTML5**: semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3**: custom properties (brand colours), CSS Grid, Flexbox and mobile-first media queries
- **Vanilla JavaScript**: Fetch API, `async`/`await`, DOM methods
- **JSON**: product data in `data/products.json`
- **GitHub Pages**: hosting

There are no frameworks, libraries, npm packages or build steps. Product images are placeholders from [placehold.co](https://placehold.co).

## Main features

- Responsive layout: 1 product column on phones, 2 from 600px and 4 from 1024px
- Products loaded from a JSON file, with a loading message and an error message
- Live, case-insensitive search by product name
- Category filter buttons (All, Millets, Oils, Spices, Snacks) that work together with the search
- Result count ("Showing 4 of 10 products") and a message when nothing matches
- Prices in Indian rupees, e.g. ₹120.00
- Out-of-stock products show "Out of stock" and their Add to cart button is disabled
- Cart summary in the header: `Cart: 0 items | ₹0.00`
- Accessibility: visible search label, `aria-pressed` on category buttons, result count and cart summary announced to screen readers (`aria-live`), visible keyboard focus, skip link and text (not only colour) for stock status

## Project structure

```
jrba-frontend-URK23AI1078/
├── index.html          Page structure
├── css/
│   └── style.css       Brand colours, layout and responsive styles
├── js/
│   ├── app.js          Loads, shows, searches and filters products
│   └── cart.js         Shopping cart functions
├── data/
│   └── products.json   The 10 products
├── README.md
└── BUGS.md             Log of the cart bugs and their fixes
```

## Run it on your computer

1. Clone the repository:

   ```bash
   git clone https://github.com/JoysonStanly/jrba-frontend-URK23AI1078.git
   cd jrba-frontend-URK23AI1078
   ```

2. Open the folder in VS Code (**File → Open Folder**).
3. Install the **Live Server** extension by Ritwick Dey if you do not have it.
4. Click **Go Live** in the bottom-right corner of VS Code. The site opens at `http://127.0.0.1:5500/`.

Use Live Server instead of double-clicking `index.html`. Browsers block `fetch()` for pages opened as `file://`, so the products would not load.

## How it works

### Loading products

`js/app.js` calls `fetch("data/products.json")` inside an `async` function. While it waits, the page shows "Loading products…". If the response is not OK (for example a 404), or the request fails, the page shows "Sorry, products could not be loaded. Please refresh." On success, each product becomes an `<article>` card built with `document.createElement` and `textContent`.

### Search and category filter

The search box listens for the `input` event, so results update while you type. Each product is shown only if it matches **both** the selected category **and** the search text. Names and search text are compared in lowercase, so "MILLET" and "millet" give the same result. Clearing the search shows all products in the selected category again. The selected category button has `aria-pressed="true"`, and the result count updates every time.

### Cart

`js/cart.js` has four functions:

- `addToCart(product)`: adds a product, or increases its quantity if it is already in the cart
- `removeFromCart(id)`: removes a product by its ID
- `getCartTotal()`: adds up price × quantity for every item
- `renderCart()`: updates the item count and total in the header

The cart code was written by a previous freelancer and contained bugs. The bugs are being fixed one at a time. Each fix is recorded in [BUGS.md](BUGS.md) and has its own Git commit starting with `Fix:`.
