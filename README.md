# Seun Oriji: portfolio

A single-page static site: `index.html`, `styles.css`, `script.js` and `theme-init.js` (applies the saved light/dark theme before the page paints). It needs no build step and no external services except Google Fonts.

## Sections

The hero is light (or dark, with the theme switch). Every section after it sits on a dark "stage" (the `.stage` class in `styles.css`), whatever the theme.

- **Hero:** "Hi, I'm Seun. I am a" with a card that flips between job titles, a short intro, CV and profile links, and a black-and-white portrait that turns to colour on hover.
- **What I do:** three doors (Frontend, Backend, UI Design) drawn in CSS. They work as tabs: click a door, or use the arrow keys, and it swings open to show that skill set.
- **Selected work:** large cards for ArtSpace and ROTEX, then the noise canceller (with a working switch), the landing page study and the music academy sign-up.
- **Journey:** a timeline from 2020 to now. On wide screens a large glowing year follows the chapter in view.
- **Playground:** live components: a card tuner, a save button with loading and done states, a like button, and the site's colour tokens (click to copy).
- **Contact:** a two-tone heading, email (with a copy button), phone and location. The form checks the fields, then opens the visitor's email app with the message filled in (`mailto:`). No form service or account is needed.
- **Light and dark themes:** the toggle in the header; the choice is remembered.

## Analytics

`analytics.js` sends visits to PostHog (EU region, project key in the file; it's a public key). It runs only on the live domain, uses no cookies or browser storage (`persistence: "memory"`), and goes through `/ingest`, a rewrite in `vercel.json`, so the Content-Security-Policy stays `'self'`. Named events: `door_opened`, `cv_downloaded`, `project_link_clicked`, `email_link_clicked`.

## Run it locally

From this folder:

```powershell
python -m http.server 5510
```

Then open http://localhost:5510. Opening `index.html` directly also works, apart from the clipboard copy in some browsers.

## Updating it

- **Images:** the page uses the web-sized copies in `pic/` (`seun-portrait.jpg`, `artspace.jpg`, `tesla-replica.jpg`, `music-academy.jpg`). The originals are kept beside them. Keep new images under about 1200 px wide.
- **CV:** replace `assets/Seun-Oriji-CV.pdf` and keep the same file name, or change both links in `index.html`.
- **New project:** copy one `<article class="tile">` block in the work section.
- **Contact email:** it appears in `index.html` (twice) and in `CONTACT_EMAIL` at the top of `script.js`.
- **Colours and type:** the CSS variables at the top of `styles.css` (`[data-theme="dark"]` holds the dark theme, `.stage` the dark sections). The palette follows a 60 / 30 / 10 rule: a green-black base (`#0A1316`), cream in the middle (`#E2D5BF`) and one teal pop (`#0B6F7A` on cream, `#2BB3BF` on the dark). The font is Schibsted Grotesk from Google Fonts.

## Publishing

Live at https://seun-oriji-portfolio.vercel.app (Vercel project `seunorijis-projects/seun-oriji-portfolio`).

The project is connected to this GitHub repo: every push to `main` deploys to production, and pushes to other branches get a preview URL. `.vercelignore` keeps the unused original images and this README out of the upload.
