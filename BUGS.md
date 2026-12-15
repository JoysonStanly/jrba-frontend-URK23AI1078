# Cart bug log – Thendral Organics

Bugs found in `js/cart.js` (the freelancer's starter code, commit `d78a70c`). Each fix has its own Git commit starting with `Fix:`.

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | `getCartTotal()` | Clicking Add to cart shows a red `TypeError: Cannot read properties of undefined (reading 'price')` in the Console, and the cart total stays ₹0.00. | The loop used `i <= cart.length`, so it also read `cart[cart.length]`, a position that does not exist (`undefined`). | Changed the loop condition to `i < cart.length`. | **Found by me.** I clicked Add to cart on Foxtail Millet and the Console showed the TypeError at `getCartTotal (cart.js:22)`. Typing `cart` in the Console showed the item had still been added. The AI then explained why the loop went one step too far. |
| 2 | `addToCart()` | Adding a different product does not add it. Instead the first cart item's ID changes (Foxtail Millet became P04 after adding Groundnut Oil). | `item.id = product.id` uses one `=`, which **assigns** the new ID instead of comparing. The result counts as true, so `find` always returns the first item. | Changed `=` to `===`. | Found by the AI (Claude Code) when I asked it to fix the cart. Reproduced by adding Foxtail Millet, then Groundnut Oil, and typing `cart`. |
| 3 | `addToCart()` | Adding the same product again does not change its quantity or the total. | `existing.qty + 1;` calculates a new number but never stores it. | Changed to `existing.qty += 1;`. | Found by the AI. Reproduced by adding Foxtail Millet twice: `qty` stayed 1. |
| 4 | `renderCart()` | After adding Foxtail Millet twice, Groundnut Oil and Turmeric, the header says 3 items instead of 4. | `cart.length` counts different products (rows), not the total quantity. | The count now adds up every item's `qty` with `cart.reduce((sum, item) => sum + item.qty, 0)`. | Found by the AI. Seen in the assessment's cart test: the header said 3 items when 4 were expected. |
| 5 | `removeFromCart()` | `removeFromCart("P04")` also removes every item after Groundnut Oil, and `removeFromCart("P99")` deletes the last item even though P99 is not in the cart. | `splice(index)` with no count removes everything from `index` to the end. For an unknown ID, `findIndex` returns -1, and `splice(-1)` removes the last item. | Return early when `index === -1`, and use `splice(index, 1)` to remove exactly one item. | Found by the AI. Reproduced in the Console by running `removeFromCart("P04")` and `removeFromCart("P99")`, then typing `cart`. |
| 6 | `removeFromCart()` | After removing an item, the header still shows the old count and total. | `removeFromCart` never called `renderCart()`, unlike `addToCart`. | Added `renderCart()` after the item is removed. | Found by the AI. After fix 5, `cart` was correct but the header still said "4 items \| ₹650.00". |

## Fix commits

1. `0bead88` Fix: getCartTotal loop read one item past the end of the cart
2. `a4125e1` Fix: addToCart used = instead of === when finding an existing item
3. `a560ce8` Fix: addToCart did not increase the quantity of an existing item
4. `95d02c4` Fix: renderCart showed the number of different products instead of total quantity
5. `cf8d3c8` Fix: removeFromCart deleted the wrong items
6. `7b8e7ec` Fix: removeFromCart did not update the cart header

## Final cart test

Run by the AI in headless Chrome after all six fixes, using the real Add to cart buttons and the Console commands:

| Step | Expected header | Result |
|---|---|---|
| Add Foxtail Millet twice | Cart: 2 items \| ₹240.00 | Pass |
| Add Cold-pressed Groundnut Oil | Cart: 3 items \| ₹560.00 | Pass |
| Add Turmeric Powder | Cart: 4 items \| ₹650.00 | Pass |
| `removeFromCart("P04")` | Cart: 3 items \| ₹330.00 | Pass |
| `removeFromCart("P99")` | Cart: 3 items \| ₹330.00 (no change) | Pass |
| Red errors in the Console | None | Pass |

Also passed: total of an empty cart is 0, removing from an empty cart changes nothing, adding the same product three times gives quantity 3, and removing the last product shows "Cart: 0 items | ₹0.00".
