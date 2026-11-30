# SVANAM SOFTS — Company Website

A responsive, static company website for SVANAM SOFTS. Built with semantic HTML, custom CSS and lightweight vanilla JavaScript. No build step or framework is required.

## Preview locally

Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy with Cloudflare Pages

1. In Cloudflare, open **Workers & Pages** and choose **Create application → Pages → Connect to Git**.
2. Select the GitHub repository `svanamsofts-369/svanamsofts-website`.
3. Use branch `main`.
4. Framework preset: **None**.
5. Build command: leave empty.
6. Build output directory: `/` (the repository root).
7. Save and deploy.

After the first deployment, add `svanamsofts.com` and optionally `www.svanamsofts.com` under the Pages project's **Custom domains**. Follow the DNS instructions Cloudflare provides; do not delete existing DNS records without checking what they serve.

## Before public launch

- Confirm the preferred public contact email and replace `hello@svanamsofts.com` if needed.
- Confirm the legal business name, address and any registration details before publishing them.
- Add approved product screenshots, store links and verified social profiles when available.
- Publish privacy and terms pages if the site later collects personal information or offers account-based services.

## Project structure

- `index.html` — homepage content and metadata
- `solutions.html` — mobile, web, business and automation capabilities
- `about.html` — company positioning and working approach
- `svanam-2w-dealer.html` — product overview with development status clearly identified
- `404.html` — custom not-found page for Cloudflare Pages
- `styles.css` — responsive visual system and layouts
- `script.js` — mobile navigation and footer year
- `favicon.svg` — current temporary favicon (replace only after exact approved artwork is stored)

The industry sections describe solution areas SVANAM SOFTS can develop for; they are not claims that every listed product is already released.


## Brand identity

The approved master artwork is defined in [`BRAND-ASSETS-LOCK.md`](BRAND-ASSETS-LOCK.md). The two original PNG images supplied by the owner are authoritative: the full wordmark and the blue app icon. Do not use, publish, or substitute the earlier approximate SVG logo files as approved brand artwork. The official tagline is **Technology that moves business forward.** The master PNGs still need to be uploaded unchanged to `assets/brand/approved-wordmark.png` and `assets/brand/approved-app-icon.png`.


## Website pages added

- Home: `/`
- Solutions: `/solutions.html`
- About: `/about.html`
- Product overview: `/svanam-2w-dealer.html`
- Not found: `/404.html`

The Solutions and About pages intentionally describe capabilities and approach without presenting unbuilt concepts as released products. Before launch, replace the temporary logo references only after the owner's two original master PNG files have been uploaded unchanged and visually checked.


## Current logo display

Until the two approved master PNG files are physically uploaded, site headers use a neutral plain-text company name and pages do not load the earlier approximate SVG logo or favicon. This is intentional: the unapproved SVG interpretations must not be presented as the final identity. After the exact master PNGs are added unchanged, update the header and app/browser icon references to those files and verify them visually before launch.


## Official brand artwork (design locked)

The owner-approved original PNG masters are the only approved logo artwork:

- `assets/brand/approved-wordmark.png` — exact full wordmark, including the blue A-sweep and tagline.
- `assets/brand/approved-app-icon.png` — exact blue app tile and white S artwork.

Website header/footer and browser icon code now references these paths. The binary PNG files must be committed at these exact paths for the artwork to display. Do not substitute earlier SVG approximations.
