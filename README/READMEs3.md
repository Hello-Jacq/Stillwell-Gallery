# Stillwell Gallery • Stage 3 of 6

## Install in Codespaces

1. Keep your existing Git history. Confirm the current branch and a clean Source Control panel first. Extract this ZIP outside your repository. The folder containing package.json is the project root.
2. In your existing project, merge src and public, and copy package.json, package-lock.json, vite.config.js and README/READMEs3.md. Replace the matching Stage 2 application files. Keep the Classroom README, .git directory, .gitignore, index.html and earlier notes. Append the new Stage 3 section from AI-Usage.md to your existing log once. Keep any newer personal notes. A fresh standalone extraction also runs as supplied.
3. Use Node 22.12+ or Node 24. From the project root run npm ci and then npm run dev. Open the forwarded Vite port. No API key or server installation is required. The old src/assets/images folder is no longer imported and is omitted from this ZIP. In a merged repository those old files can stay without affecting the build.
4. After the checks below, stop the dev server with Ctrl+C and run npm run build. Run npm run preview to test the production build. Do not open index.html directly.
5. Record your own observations in AI-Usage.md in the same commit. Use VS Code Source Control to review, stage, commit and push. Check that neither dist nor node_modules appears. Suggested commit message — Add interactive room tour, searchable print gallery and Cleveland CC0 search

## Quick acceptance test ***NOTE: at the end of stage 5, I realized this section I was testing, but not filling out the README.md - filling out now as all tests were passing before moving onward.

- [ x] Home opens the Drawing Room. Side arrows switch rooms, dots switch walls. Check the ten views. Focus and activate a frame or its matching thumbnail. Close with Escape.
- [ x] Shop this room shows all six Drawing Room works, even from the single Monet wall. Explore the gallery shows 20. Search Piranesi for one result. Try a room filter and artist sorting. Clear a search with no matches.
- [ x] Choose options opens details and sheet sizes. Wall preview returns to the matching room and wall. Prices start at USD 35. The popup does not calculate size prices yet.
- [ x] In Museum search try Monet. Check Network for /museum-search, the CC0 results and a working museum link. Test a nonsense term, then DevTools Offline and retry. Restore Online. Search requires internet, but the curated works are served from this project.
- [ x] Check 390px and desktop widths, menu Escape and focus return, skip link, browser Back, touch and keyboard controls.
- [ ] Confirm the production build. On Netlify use npm run build and publish dist at the site root. Keep public/_redirects. Confirm live search on the public URL before recording. Other hosts need an equivalent proxy rule.

## Explain the code

- App.vue switches sections with URL hashes, listens for artwork selection from child components and opens one native dialog. It also handles deep links to particular walls.
- data/catalogue.js groups works by room and view. The flat list is derived from the same records. Each box uses percentage coordinates so the frame target scales with the image.
- HomePage.vue uses v-for and events. The thumbnails provide a second way to open small frames. The ten WebP scenes are AI illustrations. Product images are separate Cleveland Museum of Art CC0 reproductions for web display. Follow each source link for the museum record. The local images are not print masters.
- GalleryPage.vue uses v-model for search and sort. Its computed list updates without modifying the original list. Tailwind grids change from one to three columns.
- MuseumSearch.vue meets REQ-006 and REQ-007. An async method uses await fetch, checks HTTP status and JSON shape, and filters records before rendering. It keeps at most 12 CC0 works per request. Text uses Vue interpolation. Image URLs are limited to the Cleveland HTTPS image host and source links are built from validated accession numbers. There is no v-html or external HTML insertion. DOMPurify would be needed before introducing API HTML.
- vite.config.js and public/_redirects forward /museum-search to the Cleveland API locally and on Netlify. This avoids depending on cross-origin response headers. A 22-second timeout, error message and empty state keep the search recoverable.

## Remaining stages

Stage 4 covers product pricing, cart controls including Clear Cart and localStorage. Stage 5 adds an interactive HTML canvas under In Your Space. Stage 6 covers integration, deployment and submission checks. The disabled cart, room-only preview and fictional contact address are intentional at this checkpoint.

Five-hour working budget excluding video: 30 minutes for Classroom history and setup, 50 for Stage 3, 75 for Stage 4, 70 for Stage 5, 55 for deployment and public testing, 20 for fixes. Preserve meaningful commits and update AI-Usage.md in every one.
