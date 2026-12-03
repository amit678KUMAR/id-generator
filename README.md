# Amit ID Studio — ID Card Generator

A responsive, browser-based student and employee ID card generator built with HTML, CSS and vanilla JavaScript.

## Features
- Student ID and Employee ID templates
- Live preview while editing form fields
- Front and back card views
- Profile photo upload (JPG, PNG, WebP; maximum 5 MB)
- QR code generated from the card's entered details
- Download the currently selected side as a high-resolution PNG
- Print layout that includes both sides at CR80 proportions
- Reset form and preview
- Responsive layout for desktop, tablet and mobile
- User-entered details and uploaded photos are processed locally in the browser; no application backend or database is used

## Project files
- `index.html` — page structure and form
- `style.css` — layout, card design and responsive/print styles
- `script.js` — live preview, photo handling, QR generation and export/print actions

## Run locally
1. Download or extract this project.
2. Open `index.html` in a modern browser.
3. Enter the details, upload a photo, and switch between Front and Back.
4. Select **Download PNG** to export the currently visible side, or **Print card** to print both sides.

The QR Code and PNG export libraries are loaded from CDN links, so an internet connection is required for those two features. The rest of the interface runs locally.

## Deploy on GitHub Pages
1. Create a new GitHub repository, for example `ansh-id-card-generator`.
2. Upload all four project files (`index.html`, `style.css`, `script.js`, `README.md`) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Customize
Change the theme variables at the top of `style.css` to adjust the colours. Update the form defaults in `index.html` if you want a different sample card.

## Note
This is a design/demo ID card generator, not an official identity verification system. QR codes contain the details entered into the form; avoid adding sensitive personal information to cards you intend to share publicly.


## Project credit
Designed and maintained by **Amit Kumar Gupta**.
