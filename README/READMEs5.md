# Stillwell Gallery • Stage 5 of 6

## Applying In Your Space over your Stage 4 commit

Use your existing Stillwell-Gallery project. This update contains only changed files. Keep earlier notes and your Git history.

1. Check `git status`. In your project root type `explorer .` in Windows Command Prompt. This folder should contain public, src and package.json together.
2. Extract Stillwell-Stage-05-Revised.zip outside the repository. In the extracted folder select **public** and **src** together. Copy them into the blank area of the project root window. Merge folders and replace the four matching Vue files. Keep the existing public/art, public/rooms and public/_redirects.
3. Copy README/READMEs5.md to the existing README folder. Append the text in AI-Usage-Append.md to AI-Usage.md. Keep that separate append file outside the project.
4. Run `git status -uall`. After documentation, expect five modified files and six new files. No npm package changes are needed. If your development server is running, refresh it. Otherwise run `npm run dev` once.
5. Open In Your Space from the header. Test the checklist below. Stop the server with Ctrl+C, run `npm run build` and then `npm run preview`. Repeat a preview and cart check on the preview port. Storage is separate by port.
6. Review changes in VS Code and record your own observations and commit subject in AI-Usage.md before committing. Keep dist and node_modules excluded.

## Code map

| Path | Change |
| --- | --- |
| src/App.vue | Routes #space to Monet and #space/accession to the chosen print. Transfers the selected options and uses the existing cart. |
| src/components/SiteHeader.vue | Adds In Your Space on desktop and mobile. |
| src/components/GalleryPage.vue | Routes Wall preview to Canvas. Keeps the action button gap. |
| src/components/ProductPage.vue | Shares options, price and quantity controls between the product dialog and Canvas. Discovery stays view-only. |
| src/components/WallCanvas.vue | New component for pointer and keyboard input, moving, scaling, outlining, tinting and export. |
| src/data/preview.js | New helper for local image decoding, drawing the wall, artwork, mat and frame, and generating the PNG. |
| src/assets/space.css | New responsive Canvas and navigation styles. |
| public/walls/ivory.webp and green.webp | Local room presets. Deep Navy is drawn by Canvas. |

## Acceptance checklist

- [ ] Start from a fresh tab. Verify Monet, Warm Ivory, 11 × 14, Framed, Dark Walnut and $159 USD. Switch between all three walls.
- [ ] Drag the print with mouse or touch. Tab to the canvas and use arrow keys. Test the movement buttons, Centre, scale slider and plus/minus. Scale is visual and approximate. Only product options and quantity affect price.
- [ ] From Gallery search Green Parrot. Choose options, 11 × 14, Framed, Natural Linen, Dark Walnut, quantity 2. Open Wall preview. Verify $318 and the selected options. Reset should only restore placement and scale. Add to Cart and verify the two prints. Selecting a different print starts with fresh product defaults.
- [ ] Try a non-sensitive test photo. Use Outline wall. Mark at least three corners of one surface in order. Tap or click, or focus Canvas and use arrows and Enter. Finish outline, change colour, clear tint. The tint is a translucent overlay, not automatic wall detection. It also covers any furniture inside the outline.
- [ ] Download preview and open the PNG. Check the Stillwell wordmark. A downloaded file includes the photo and stays on your device until deleted.
- [ ] Leave the page and return to check the tab retains the photo. Remove it. Add a photo again, then refresh. The photo should disappear and the cart should remain. Use the same address and port.
- [ ] Test an invalid file. Supported formats are JPEG, PNG and WebP up to 10 MB, 32 megapixels, 10,000 pixels per side and 4:1 aspect ratio. A local copy is reduced to at most 1920 pixels on its longest side.
- [ ] Check the original room arrows, Monet crop, dot spacing, Gallery buttons, API viewing-only results, keyboard operation, mobile menu, footer and simulated checkout.

## REQ-005 demonstration

Show the native canvas and its 2D drawing context. A change to the selection redraws the background, optional tint, frame, mat and image. Mouse or touch positions are converted from screen coordinates to canvas pixels using getBoundingClientRect. The print is constrained to the canvas. The export creates a second canvas and adds the wordmark before converting it to a PNG.

The app keeps the reduced photo in module memory. A temporary blob URL lets the browser decode a local image. No photo is added to localStorage or sent to a server by the preview. Inspect Network while opening your photo and compare with the cart under Application → Local Storage.

Optional hands-on change: In WallCanvas.vue, try a 1% movement step instead of 2% in nudge for print positioning. Keep the setting you prefer and record any edits you actually made.

Stage 6 covers final integration, deployment, testing the public link and submission. Do not replace the entire project with an older cumulative ZIP.
