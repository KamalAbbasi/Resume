# Kamal Uddin R. Abbasi — Resume & Portfolio

Personal resume and portfolio site. Static, no build step, no dependencies to install.

**Live:** add your GitHub Pages or custom domain URL here.

## Contents

| Path | What it is |
|---|---|
| `index.html` | The whole site, one page, six sections |
| `styles.css` | Design tokens, layout, animation |
| `main.js` | Career data, timeline rendering, hero WebGL scene, contact form |
| `assets/brand/` | KA monogram, used in the header, footer and browser tab |
| `assets/profile/` | Hero portrait, background removed |
| `assets/companies/` | Company logos, transparent PNG |
| `assets/education/` | Institution logos, transparent PNG |
| `assets/projects/` | Lead Generation Tracker screenshots |
| `assets/resume/` | Resume PDF served by the download button |

## Running it locally

No build step. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080

## Publishing on GitHub Pages

1. Settings, then Pages.
2. Source: Deploy from a branch.
3. Branch: `main`, folder: `/ (root)`. Save.

The `.nojekyll` file is already in place so the `assets` folder is served as is.

## Updating content

All career content lives in `main.js`, at the top:

- `ROLES` — the career timeline. Each entry holds role, company, dates, logo path, bullet points and the channels and tools shown in the detail panel.
- `EDU` — education timeline, same shape.
- `SKILLS` — the six skill groups and their tags.

To add a job, copy an existing `ROLES` entry, put the new logo in `assets/companies/`, and point `logo` at it. Newest role goes first.

Everything else (hero text, about copy, certifications, contact details) is plain HTML in `index.html`.

To swap the resume PDF, replace `assets/resume/Kamal-Uddin-R-Abbasi-Resume.pdf` and keep the filename, or update the two links in `index.html`.

## Third-party code

Three.js r128, loaded from CDN, drives the hero particle field. Fonts are Bricolage Grotesque and DM Sans from Google Fonts.
