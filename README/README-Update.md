## Stage 2 revision — navigation and featured artwork

This update includes the earlier menu fix. It applies directly to the original Stage 2 project. These notes supersede the previous navigation checklist and Harbor Scene credit.

1. Extract the ZIP outside the repository. Copy the three Vue files from src/components into your existing src/components, replacing the files with matching names.
2. Copy water-lilies.jpg from src/assets/images into your existing src/assets/images. Leave the other images in place. Harbor Scene is unused and can be kept for later.
3. Append these notes to README.md and the contents of AI-Usage-Append.md to AI-Usage.md. Keep your completed checklists and evaluations. If you already logged the earlier fix, add only the new information.
4. Run `npm run dev` from the folder containing package.json. No new dependencies are needed.

The main menu contains Home and Gallery. The separate Cart button is disabled until Stage 4. Gallery currently links to the homepage collection. The short business introduction stays on the homepage. Contact appears only in the footer, with a fictional address.

SiteHeader.vue listens for Escape while focus is inside the header. It closes the menu and focuses the toggle. The focusout handler checks event.relatedTarget, the element receiving focus. When it is outside the header the menu closes without redirecting Tab. Returning to the wordmark also closes the menu.

HomePage.vue now features Mary Altha Nims, Claude Monet and Giovanni Battista Piranesi. [Water Lilies (Agapanthus)](https://www.clevelandart.org/art/1960.81) is an open access image from the Cleveland Museum of Art. Its panoramic proportions are preserved. Each museum credit uses target="_blank" with rel="noopener noreferrer", an arrow and a screen reader notice.

### Retest at phone width

- [ x] Open the menu. Tab to Home and press Escape. Check that the button has a focus outline. Repeat from Gallery.
- [x] Open the menu. Tab through Home and Gallery. The next Tab closes the menu and focuses Find your collection.
- [ x] Press Enter on Find your collection. The page moves to the collection in the same tab.
- [x] Check the new middle artwork and all four source links. Each should open the matching museum page in a new tab.
- [x] Check wider screens, the footer contact and the production build with `npm run build`.
