# Stillwell Gallery

PROG 5012 · Assignment 3 · Stage 1

This first checkpoint displays a gallery introduction using Vue, Vite and Tailwind CSS. The goal is to run the project locally, understand how the files connect and verify the production build.

## Open the project in VS Code

1. If you already have the clean Stage 1 project open, keep your files. Place this README beside `package.json`. If the course repository already has a README, append these instructions below the assignment brief.
2. If starting from the ZIP, keep any existing work separate. In Windows, right-click the ZIP and choose **Extract All** once. In VS Code, choose **File → Open Folder** and select the extracted **Stillwell-Gallery** folder containing `package.json`.
3. Choose **Terminal → New Terminal**. Check your installed versions.

```bash
node --version      v26.13.0
npm --version       11.20.0
```

The project specifies Node.js 22.12 or newer. Node 24 was used for testing. If either command is missing, install [Node.js](https://nodejs.org/en/download) with npm and reopen VS Code.

## Run the site

The Vite project is already set up. Run these commands from the folder containing `package.json`.

```bash
npm ci
npm run dev
```

- `npm ci` installs the versions recorded in `package-lock.json`. Run it on first setup or when the lockfile changes.
- `npm run dev` starts Vite. Use this command each time you return to the project. Live Server cannot compile Vue components.

Open the local address printed in the terminal, usually `http://localhost:5173/`. Leave the terminal running during development. Press **Ctrl+C** to stop it.

## Check the result

- [x] The heading reads **Stillwell Gallery** in DM Serif Display.
- [x] The introduction reads “Explore fine art prints and see how they fit your space.” in Plus Jakarta Sans.
- [x] The page has a warm off-white background, oxblood text and a bronze line beside the introduction.
- [x] The text fits at both mobile and desktop widths without horizontal scrolling.

Stop the development server, then run the production check.

```bash
npm run build
npm run preview
```

The build creates `dist/`. Open the preview address printed by Vite and check the same page. Press **Ctrl+C** to stop the preview. Public deployment comes later.

## How the files connect

Vite loads `index.html`, which starts `src/main.js`. Vue mounts `App.vue` inside the element with the ID `app`. The shared stylesheet supplies the colours and fonts.

| File | Purpose |
| --- | --- |
| `index.html` | Provides the page title, Vue mounting point and script entry. |
| `src/main.js` | Imports Vue, the root component and styles, then mounts the app. |
| `src/App.vue` | Contains the introduction and responsive Tailwind classes. Edit the visible text here. |
| `src/assets/styles.css` | Imports Tailwind and defines the colours and font families. |
| `src/assets/fonts/DMSerifDisplay.ttf` and `PlusJakartaSans.ttf` | Supply the heading and body fonts locally. |
| `src/assets/fonts/DMSerifDisplay-OFL.txt` and `PlusJakartaSans-OFL.txt` | Keep the licence text with each font. |
| `vite.config.js` | Enables the Vue and Tailwind plugins. |
| `package.json` | Lists dependencies, Node requirements and npm commands. |
| `package-lock.json` | Records exact dependency versions for reproducible installs. |
| `.gitignore` | Keeps generated folders such as `node_modules/` and `dist/` out of Git. |
| `AI-Usage.md` | Records AI assistance and your evaluation for each commit. |
| `README.md` | Contains these setup and verification instructions. |

## Before the first commit

1. Work in your cloned assignment repository. If you tested in a separate folder, copy the project contents into the repository root, including `.gitignore`. Preserve the instructor's README and any existing AI log entries. Skip `node_modules/` and `dist/`.
2. Complete the commit reference and personal evaluation in `AI-Usage.md`. Record what you actually tested, kept or changed. Include significant prompts, including the README request if you added it separately.
3. Review the changes in VS Code Source Control. Commit the project and AI log together, then push to the assignment repository. A possible message is `Set up Stillwell Gallery with Vue, Vite and Tailwind CSS`.

The assignment requires at least six meaningful commits (REQ-012). Update the AI log with **every** commit (REQ-013). For a commit without AI assistance, include the commit reference, work summary and “No generative AI was used for this commit.”

Navigation, contact details, Canvas, API integration and sanitization, shopping cart persistence and deployment belong to later stages.
