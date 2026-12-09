# Seun Oriji: portfolio

A single-page static site: `index.html`, `styles.css`, `script.js` and `theme-init.js` (applies the saved light/dark theme before the page paints). It needs no build step and no external services except Google Fonts.

## Sections

- **Hero:** headline, short intro, CV and profile links, and a portrait.
- **Selected work:** a bento grid. ArtSpace leads; the Banking tile has a phone mock-up drawn in CSS, and the noise-canceller tile has a working noise-reduction switch.
- **Playground:** live components: a card tuner (corner radius and accent colour), a save button with loading and done states, a like button, and the site's colour tokens (click to copy).
- **About:** skills, experience and certifications, taken from the CV in `assets/Seun-Oriji-CV.pdf`.
- **Light and dark themes:** the toggle in the header; the choice is remembered.
- **Contact:** email (with a copy button), phone and location. The form checks the fields, then opens the visitor's email app with the message filled in (`mailto:`). No form service or account is needed.

## Run it locally

From this folder:

```powershell
python -m http.server 5510
```

Then open http://localhost:5510. Opening `index.html` directly also works, apart from the clipboard copy in some browsers.

## Updating it

- **Images:** the page uses the web-sized copies in `pic/` (`seun-portrait.jpg`, `artspace.jpg`, `tesla-replica.jpg`, `music-academy.jpg`). The originals are kept beside them. Keep new images under about 1200 px wide.
- **CV:** replace `assets/Seun-Oriji-CV.pdf` and keep the same file name, or change both links in `index.html`.
- **New project:** copy one `<li class="project">` block in the "More projects" list.
- **Contact email:** it appears in `index.html` (twice) and in `CONTACT_EMAIL` at the top of `script.js`.
- **Colours and type:** the CSS variables at the top of `styles.css` (`[data-theme="dark"]` holds the dark theme). The palette is mist, white, midnight and slate with one deep-teal accent and amber for small highlights. The font is Schibsted Grotesk from Google Fonts.

## Publishing

Live at https://seun-oriji-portfolio.vercel.app (Vercel project `seunorijis-projects/seun-oriji-portfolio`).

The project is connected to this GitHub repo: every push to `main` deploys to production, and pushes to other branches get a preview URL. `.vercelignore` keeps the unused original images and this README out of the upload.
