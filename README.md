# Job Clipboard Helper

Job Clipboard Helper is a lightweight Chrome extension popup for copying common job application links and text snippets in one click.

## Features

- Categorized popup UI for links, personal details, and common job application answers
- One-click copy buttons with temporary `Copied!` feedback
- Default snippet values stored in `chrome.storage.local`
- React + TypeScript + Vite setup for a small, maintainable MV3 extension

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start development mode:

   ```bash
   npm run dev
   ```

   This runs Vite in watch mode and rebuilds the extension into `dist/` whenever files change.

3. Create a production build:

   ```bash
   npm run build
   ```

## Load the Extension in Chrome

1. Run `npm run build` at least once so the `dist/` folder exists.
2. Open `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked**.
5. Select the project's `dist/` folder.
6. Pin the extension if you want quick access from the toolbar.

When running `npm run dev`, click the reload button on the extension card in `chrome://extensions` after rebuilds.

## Updating the Default Snippets

Edit the values in [src/shared/defaults.ts](/d:/Important/Programming/JobApplicationHelper/src/shared/defaults.ts:1) to match your real links and contact details.

