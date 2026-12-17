# Stillwell Gallery

**Jacqueline Williams · NSCC · PROG 5012 · Assignment 3**  
Modern Front-End Development with Frameworks, Libraries & Toolkits

Stillwell Gallery is a fictional fine-art print shop. Visitors can explore five furnished rooms, browse 20 curated works, preview a print on a wall and configure a framed or unframed order. A separate live search lets visitors explore more works from the Cleveland Museum of Art.

## Explore the site

| Section | What to try |
| --- | --- |
| Home | Use the arrows to change rooms and the dots to switch perspectives. Select an artwork to see its details. Expand **About Stillwell & Contact** in the footer. |
| Gallery | Search by title or artist, filter by room and sort the collection. Choose a print size, presentation and quantity. Framed prints also offer mats and finishes. |
| Discover | Search for Monet and open a result. Live museum results are for viewing only. The curated collection supplies the products for sale. |
| In Your Space | Select a preset wall or a local photograph. Drag the artwork or focus the canvas and use the arrow keys. Try outlining and tinting a wall, then download a PNG. |
| Cart | Change quantities, review subtotals, remove an item or open **View Cart** to clear the cart. Checkout is simulated. No payment is collected and no order is sent. |

## Run locally

Install Node.js 22.12.0 or later and npm. Open a terminal in the folder containing `package.json` and `package-lock.json`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the development server with Ctrl+C when finished. No API key is required.

## Build and deploy

```sh
npm run build
npm run preview
```

The build generates `dist/`. The preview command serves the build locally. For manual Netlify deployment, upload the entire generated `dist/` folder, including `index.html`, `assets/` and `_redirects`. For a Git-connected build, use `npm run build` and publish `dist`.

Vite proxies `/museum-search` during development and local preview. On Netlify, [public/_redirects](public/_redirects) forwards the same path to the museum API. A static host without an equivalent rewrite can display the local catalogue while live search fails.

## Implementation

| Assignment requirements | Where to look |
| --- | --- |
| REQ-001–004 · Vite, layout and navigation | [package.json](package.json), [vite.config.js](vite.config.js), [SiteHeader.vue](src/components/SiteHeader.vue) and [styles.css](src/assets/styles.css). Vue 3 uses the Options API. Tailwind CSS, Grid, Flexbox and custom styles adapt the interface to screen width. |
| REQ-005 · HTML5 Canvas | [WallCanvas.vue](src/components/WallCanvas.vue) handles pointer and keyboard input. [preview.js](src/data/preview.js) draws the scene using the Canvas 2D context and creates the export. |
| REQ-006–007 · Public JSON API and safe display | [MuseumSearch.vue](src/components/MuseumSearch.vue) uses Fetch with async/await, checks the HTTP response and JSON structure, and filters for CC0 works with valid identifiers and museum image URLs. Vue renders titles and artist names as text. The component handles empty results and failed requests. |
| REQ-008–010 · Vue catalogue and cart | [GalleryPage.vue](src/components/GalleryPage.vue), [ProductPage.vue](src/components/ProductPage.vue) and [CartLines.vue](src/components/CartLines.vue) handle selection and quantity changes. [App.vue](src/App.vue) computes line subtotals and totals. [shop.js](src/data/shop.js) validates restored selections and looks up prices in USD. |
| REQ-011–013 · Delivery and documentation | The production build uses Vite. The [stage notes](README/) and [AI usage log](AI-Usage.md) document development decisions. |

## Public website

[Stillwell Gallery](https://candid-salmiakki-3780ba.netlify.app/)

## Verify the public deployment

1. Open the public site in a signed-out browser. Check the desktop navigation and mobile menu. Discover opens the internal search page. Verify the current link changes when returning to Gallery.
2. Search **Discover more artwork** for Monet. Open a result and return to the results list.
3. Move a print on the canvas and change its presentation. Repeat at phone width.
4. Add two different products and change a quantity. Check the line subtotals and overall total.
5. In browser Developer Tools, open **Application → Local Storage** for the deployed site. Inspect `stillwell.cart.v1`, refresh and confirm the cart and totals return. Remove one item, then clear the cart and verify that the key disappears.

## Limitations and privacy

- The wall preview illustrates placement. It does not measure the room or guarantee physical scale. Wall tint follows the outline drawn by the visitor.
- The browser processes a selected photograph locally. Reloading clears the photograph. A downloaded PNG includes the photograph and remains on the device.
- Cart selections persist in localStorage for the current browser and origin. Local development, preview and the public site have separate storage.
- The contact address is fictional. This front-end demonstration has no payment or fulfilment service.

## Credits

The curated artwork reproductions and live search data come from the [Cleveland Museum of Art Open Access collection](https://www.clevelandart.org/open-access). [catalogue.js](src/data/catalogue.js) records the artists, accession numbers and museum source links. The room scenes are AI-generated illustrations. The web images are for screen previews.

DM Serif Display and Plus Jakarta Sans are bundled with their [font licences](src/assets/fonts/).
