# Stillwell Gallery • Stage 4

## Install over the committed Stage 3.1 project

This ZIP is an update for the existing Stillwell-Gallery repository. Keep your Stage 3.1 files in place. No dependency changes or new repository are needed.

1. Check that `git status` is clean. From the project root in Windows Command Prompt run `explorer .`. The window should show src, public and package.json together.
2. Extract Stillwell-Stage-04-Revised.zip outside the repository. Copy its src folder into the project root. Merge folders and replace the two matching files. If prompted to replace styles.css or GalleryPage.vue, check the ZIP name.
3. Copy READMEs4.md into README. Append the text from AI-Usage-Append.md to your existing AI-Usage.md. Keep earlier entries. Leave the separate append file outside the repository.
4. Run `git status -uall`. Expect three modified files including AI-Usage.md and six new files including this README. If Vite is already running, refresh the dev page. Otherwise run `npm run dev`.
5. After the checks below, stop Vite with Ctrl+C, run `npm run build`, then `npm run preview`. Open the printed URL. Use the same origin throughout each persistence test. Dev and preview normally use different ports and separate storage.
6. Complete your AI log evaluation and review Source Control before committing. Keep node_modules and dist excluded.

## What changed

| File under src | Purpose |
| --- | --- |
| App.vue — replace | Owns cart state, computed lines, count, totals, storage and hash navigation. Opens the product dialog, cart drawer, review and confirmation. |
| components/SiteHeader.vue — replace | Receives the count prop and emits a cart event. |
| assets/shop.css — new | Styles the product preview, choices, quantities, drawer and order summary. Imported by App.vue. |
| components/ProductPage.vue — new | Uses v-model and computed selections to display print options. Emits add for curated prints. Discovery records stay view-only. |
| components/QuantityControl.vue — new | Emits changes from plus and minus buttons. Product minimum is one. Cart minimum is zero. |
| components/CartLines.vue — new | Displays configurations, quantities, prices and subtotals. Emits updates and supports read-only checkout lines. |
| data/shop.js — new | Defines USD prices, choices, storage validation and the key that groups matching configurations. |

The existing styles.css, GalleryPage.vue, HomePage.vue, MuseumSearch.vue, SiteFooter.vue and catalogue.js stay in place. This preserves the gallery gap, larger dot targets, Monet crop, chevrons, internal discovery and compact oxblood footer. The mat and frame display is illustrative. Wall preview still opens the original room. Canvas and personal photos belong to Stage 5.

## Acceptance test

- [ ] From Gallery search Green Parrot. Add one 8 × 10 print only at $35. Close the drawer. Confirm the search still shows Green Parrot.
- [ ] Search Monet. Choose 11 × 14, Framed, Warm Ivory and Dark Walnut. Increase to two. Check $159 each and $318 for the pair. Add to Cart. Expect three prints on two lines and $353 USD.
- [ ] Open View Cart. In Chrome DevTools open Application → Local Storage → the current address. Inspect stillwell.cart.v1 and refresh. The same quantities and $353 should return. Demonstrate this during the assignment video for REQ-009.
- [ ] Decrease Green Parrot to zero. That line disappears. Remove the remaining line. The cart should be empty and the storage key gone.
- [ ] Add the same framed configuration twice. It should combine. Change only the mat and add again. This creates another line. Compare all size prices in the table below.
- [ ] Check Clear Cart, Keep shopping, then Remove all items. Refill the cart. Checkout → Back to Cart preserves the order. Confirm simulated order clears storage and leaves a receipt with the prior total. No funds or orders are transmitted.
- [ ] Check the desktop and mobile layouts, Escape, radio options using arrow keys and keyboard focus. Confirm that live discovery still opens view-only work. Check the gallery buttons, room arrows, Monet wall and dot spacing.

| Sheet size | Print only | Framed |
| --- | ---: | ---: |
| 8 × 10 | $35 | $109 |
| 11 × 14 | $49 | $159 |
| 16 × 20 | $69 | $199 |

Prices are assignment examples. Shipping and taxes are excluded. Only selections and quantities are persisted. The app reconstructs prices from the local table. Invalid stored configurations are skipped. Real payment processing and server-side pricing are outside this assignment.
