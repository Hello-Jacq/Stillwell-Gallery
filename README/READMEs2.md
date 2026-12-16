# Stillwell Gallery — Stage 2

PROG 5012 · Assignment 3 · Vue Options API, Vite and Tailwind CSS

The homepage now uses the approved Modern Oxblood design. Home, Gallery, About and Contact are sections of one document. Gallery currently contains three local works. The empty cart is a disabled visual placeholder. The contact address is fictional and cannot receive email.

## Update your existing Stage 1 repository

Use **Stillwell-Stage-02-Changes.zip** for this route. The complete ZIP is a separate reference copy. Choose one route.

1. In VS Code, open the existing assignment folder. Check that the Explorer shows `package.json`, `src` and your completed `AI-Usage.md` together. In the terminal run `git status` and confirm that any earlier edits are saved and accounted for.
2. In Windows File Explorer, use **Extract All** outside the repository. Open the extracted folder containing `src`. Copy that `src` folder and paste it **beside** the existing `src` in the project root. Allow Windows to merge the folders and replace `App.vue` and `assets/styles.css`. Keep the existing `main.js` and fonts. Avoid creating `src/src`.
3. Open the extracted `AI-Usage-Stage-02.md` as text. Copy its contents to the end of your existing **AI-Usage.md** and save. Keep your Stage 1 commit reference and personal evaluation. The separate entry file stays outside your repository.
4. Copy this README into the project root if yours is the original setup guide. If it contains instructor instructions or personal notes, append this text below them instead. Keep one `README.md`. In VS Code, Ctrl+Shift+V previews Markdown. A green U means Git sees a new untracked file.
5. In the existing project terminal run `npm run dev`. No dependency versions changed. If dependencies are missing, run `npm ci` first.

## Run the complete copy separately

Extract **Stillwell-Stage-02-Complete.zip** outside your repository. Open the inner **Stillwell-Gallery** folder in VS Code. This copy contains the original Stage 1 log template and the Stage 2 entry. Your personal Stage 1 answers are only in your own repository. Keep your Git history and completed log there.

Use Node.js 22.12 or newer. Open Terminal → New Terminal in the folder containing `package.json`.

```bash
node --version
npm ci
npm run dev
```

For either route, open the local URL Vite prints, usually http://localhost:5173/. Leave the terminal running. Vite compiles the Vue files, so opening index.html directly or using Live Server will not work. Stop the server with Ctrl+C.

## Trace the page in VS Code

| File | What to look for |
| --- | --- |
| `index.html` | The empty element with ID app is the mount point. |
| `src/main.js` | Imports Vue, App and the shared CSS. The mount call puts the app inside that element. |
| `src/App.vue` | Imports and registers the three components. The template arranges the skip link, header, main content and footer. |
| `src/components/SiteHeader.vue` | Holds the links, menu state, keyboard controls and disabled cart. |
| `src/components/HomePage.vue` | Contains the hero, three artwork records, the repeating figures and the About section. |
| `src/components/SiteFooter.vue` | Supplies the Contact destination, copyright and return links. |
| `src/assets/styles.css` | Loads Tailwind, local fonts and colours, then sets shared spacing, frames, room positioning and focus indicators. |
| `src/assets/images/` | Three museum JPGs and the approved room PNG. Vite resolves these paths during the build. |
| `src/assets/fonts/` | DM Serif Display, Plus Jakarta Sans and their licences. |
| `vite.config.js` | Enables the Vue and Tailwind plugins. |
| `package.json` and `package-lock.json` | Define scripts and lock the installed versions. The npm project name still identifies the Stage 1 foundation. |
| `.gitignore` | Excludes installed dependencies and build output. |
| `AI-Usage.md` | Records prompts, assistance and your evaluation for every commit. |

## Follow one click

1. In SiteHeader, `data()` returns a fresh object for the component. Its Boolean `menuOpen` starts as `false`. The links array pairs each visible label with a section ID.
2. The button's `@click="toggleMenu"` calls a function in `methods`. The expression `this.menuOpen = !this.menuOpen` reverses that Boolean. Vue updates the affected HTML.
3. The colon is shorthand for `v-bind`. The bound `:class` selects grid or hidden. The bound `:aria-expanded` tells assistive technology whether the navigation is open. The `v-if` and `v-else` paths switch between the close and hamburger icons.
4. `v-for` creates one anchor per link. `:key` identifies it across updates, `:href` sets its destination and `{{ link.label }}` prints its text. Clicking Gallery closes the menu and the browser follows `#gallery` to the matching ID. No router is needed.
5. Escape closes the menu. The button's `ref` lets the method use `this.$refs.toggle.focus()` to return keyboard focus. The skip link jumps directly to main content.

## How the layout responds

Tailwind starts with the small-screen layout. At 768px, `md:flex` displays the navigation horizontally, `md:hidden` hides the toggle and `md:grid-cols-3` places the works side by side. At 1024px, `lg:grid-cols-2` puts the introduction beside the room. Flexbox aligns items along a row. Grid defines the artwork columns.

The room is a CSS background. Its relative positioning gives the absolutely positioned Pantheon image a local reference. Percentage widths and offsets keep the frame above the console. The gallery uses the same JPG again. Its `v-for` binds each record's image, alternative text and accession number to the figure and credit.

**Try one change.** Change the Gallery label to Featured art in the header links array. Keep the destination as `#gallery`. Check both widths, explain why the destination still works (jsut chenged the label) and restore the label (did so) if you prefer.

## Sources and design

The three local CC0 images and their catalogue details come from the approved Stillwell reference package. Each visible credit links to The Cleveland Museum of Art.

- [Magnolia](https://www.clevelandart.org/art/1934.136) by Mary Altha Nims
- [Harbor Scene](https://www.clevelandart.org/art/1934.125) by Mary Altha Nims
- [Views of Rome: The Pantheon](https://www.clevelandart.org/art/1922.5) by Giovanni Battista Piranesi

The room is a previously generated background. The artwork is separate. The approved fine-line cart is inline SVG. The palette uses paper #F5F2EE, oxblood #521F2B and decorative bronze #B58C6A.

## Review before committing

- [x] Check the room, three works and visible source links on desktop and mobile. Open each credit and compare its title.
- [x   ] Press Tab and Enter to skip to main content. Test Home, Gallery, About and Contact.
- *** [x] At phone width, open the menu, Tab to a link and press Escape. Check that focus returns to the button. NOTE: Does NOT return to the button. Reopen and select Gallery.
- [x] Check for horizontal scrolling and text clipping at narrow widths and 200% browser zoom.
- [x] Stop Vite, run `npm run build`, then `npm run preview`. Open the printed preview address and repeat the key checks. Stop with Ctrl+C.
- [x] Complete your Stage 2 evaluation in `AI-Usage.md`. Add any further significant prompts, including debugging. Use the exact commit message as the reference.
- [x] Review `git status` and VS Code Source Control. Stage only the intended source, images, README and AI log. Keep ZIPs, node_modules and dist out of the commit.

Suggested message — `Build responsive homepage, header, footer and Vue navigation`

Commit and push from your assignment repository. REQ-012 requires at least six meaningful commits. REQ-013 requires an entry for **every** commit. For work completed without AI, identify the commit, describe the work and include “No generative AI was used for this commit.”

## Later stages

Stage 3 adds the museum API and search to Gallery. Stage 4 adds product choices, cart and checkout. Stage 5 adds the Canvas Wall Preview for selected artwork. Check navigation access to all required features during integration. Stage 6 covers final checks, deployment and submission.
