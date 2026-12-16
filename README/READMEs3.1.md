# Stillwell Gallery • Stage 3.1

## Apply this update on Windows

Start with Stage 3 already installed in Stillwell-Gallery. Keep your current local work. This patch contains seven replacement files and two new notes. It does not include the whole site.

1. Extract the ZIP outside your repository. In the existing VS Code Command Prompt, run `git rev-parse --show-toplevel` to confirm the project root, then `explorer .` from that root. The destination should show src, public and package.json together.
2. Copy the extracted **src folder** into that root. Merge and replace the seven matching files. Avoid opening the destination src folder before pasting. If you edited any of the seven files yourself, compare those first.
3. Copy READMEs3.1.md into README. Append the contents of AI-Usage-Append.md to your own AI-Usage.md. Keep all previous notes. Do not copy this separate append file into the repository.
4. No dependencies changed. If Vite is running, refresh the browser. Otherwise run `npm run dev`. After testing, stop Vite with Ctrl+C, run `npm run build`, then `npm run preview`.
5. Use `git status` and VS Code Source Control to check the changes. A combined Stage 3 and 3.1 commit will also show your original Stage 3 files. Keep node_modules and dist out. Update the existing Stage 3 evaluation and commit reference if combining them. Record your testing before committing.

## Review against the selected design

| File under src | Stage 3 discrepancy | Stage 3.1 correction |
| --- | --- | --- |
| assets/styles.css | Side margins, heavy heading, underlined titles, narrow dialog | Full-width uncropped scenes, finer heading, balanced spacing, two-column details, stacked mobile view |
| components/HomePage.vue | Title and artist joined by a dot, duplicate browser tooltip, museum introduction | Separate title and artist, matching clickable thumbnails, no museum promotion |
| components/SiteHeader.vue | Museum search competed with shopping navigation | Home and Gallery with active indicator, centred wordmark and cart placeholder |
| components/SiteFooter.vue | Large repeated navigation and separate introduction | Compact About Stillwell & Contact disclosure with fictional assignment email |
| components/GalleryPage.vue | Repeated external credits on 20 cards, overly long search row | Centred collection, integrated discovery link, short descriptions, starting prices and paired actions |
| components/MuseumSearch.vue | Results sent visitors off-site | Discover more artwork opens on-site, view-only results with reactive loading, empty and error states |
| App.vue | Small stacked product dialog, external link, static starting price | Larger product view, print sizes and matching prices, contextual return, optional internal artwork details |

The room photo keeps its full aspect ratio so the percentage-based frame targets stay aligned. On wide displays the controls may require scrolling. The curated Gallery remains distinct from live discovery. REQ-002 and REQ-006 are addressed through Gallery → Discover more artwork. REQ-007 uses filtered CC0 data, validated image URLs and plain Vue text binding. REQ-008 is why cards retain descriptions and a starting price. The three print-only prices come from Stage 4. The original artwork files, titles, accession numbers and source URLs remain in the catalogue. This update does not revalidate individual rights or provide production print files.

## Personal checks

- [ ] Visit five rooms using the side arrows. The dots switch walls. Check both perspectives and the frame targets. Focus a frame with Tab. Check the two-line caption and Escape. Try a thumbnail on your phone.
- [ ] From the Monet wall, Shop this room should list six Drawing Room works. Explore the gallery should show 20. Search Piranesi, then clear the search. Test room filtering and sorting.
- [ ] Choose options. Change sizes and verify USD 35, 49 and 69. Open Artwork details. Escape or Back to Gallery should return focus to the selection. Wall preview should show the corresponding wall.
- [ ] From Gallery, use Discover more artwork. Search Monet **online**. Check that the Network request to /museum-search succeeds, images load and results open inside Stillwell. Try an unlikely query, then Offline and retry. Restore Online and repeat in production preview and after deployment.
- [ ] Check mobile menu Escape, keyboard focus, contact disclosure and browser Back. Record any problems in your own words.

## Verification and handoff

ChatGPT ran a Vite production build and Chromium checks at 320, 390, 768, 1024, 1440 and 1885 CSS pixels. Desktop checks included all ten walls and 20 frame buttons. The API returned a real Monet response directly. The browser test replayed that JSON and simulated empty and invalid results. This environment could not resolve the upstream hostname through Vite. Live end-to-end search, real touch devices, deployment and a full accessibility audit remain unverified.

Stage 3.1 still uses a disabled cart and room-based Wall preview. Do not overwrite this patch with the earlier Stage 4 or 5 ZIPs wholesale. Merge cart, framing, matting, quantity and persistent storage in Stage 4, then In Your Space and Canvas in Stage 5. Preserve these seven files' design changes and use the shared shop price table in Stage 4. Remove the temporary price array when merging.

### Mobile revision
If you installed the previous Stage 3.1 correction, only replace src/assets/styles.css and append the additional prompt to your AI notes. Otherwise follow the full instructions above. Verify that the room arrows stay level at mid-height and the compact footer is oxblood. The first Sage Dining Room and Coastal Retreat walls use edge chevrons on narrow screens to avoid covering the prints.
