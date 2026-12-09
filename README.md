# Seun Oriji: portfolio

A single-page static site: `index.html`, `styles.css` and `script.js`. It needs no build step and no external services except Google Fonts.

## Sections

- **Intro:** name, a short summary, links to the CV, GitHub, LinkedIn and email.
- **Selected work:** ArtSpace, with a screenshot, what was built and links to the live site and code.
- **More projects:** Banking/KYC API, noise canceller, a landing page study, and a music academy sign-up page. Each links to its GitHub repo.
- **Skills, Experience, Certifications:** taken from the CV in `assets/Seun-Oriji-CV.pdf`.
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
- **Colours and type:** the CSS variables at the top of `styles.css`.

## Publishing

Live at https://seun-oriji-portfolio.vercel.app (Vercel project `seunorijis-projects/seun-oriji-portfolio`).

The project is connected to this GitHub repo: every push to `main` deploys to production, and pushes to other branches get a preview URL. `.vercelignore` keeps the unused original images and this README out of the upload.
