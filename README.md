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
- `downloads.html` — official app download catalogue, release details and installation guidance
- `solutions.html` — mobile, web, business and automation capabilities
- `about.html` — company positioning and working approach
- `404.html` — custom not-found page for Cloudflare Pages
- `styles.css` — responsive visual system and layouts
- `script.js` — mobile navigation and footer year
- `assets/brand/official-wordmark.png` — owner-approved full wordmark
- `assets/brand/official-app-icon.png` — owner-approved app icon and browser icon

The industry sections describe solution areas SVANAM SOFTS can develop for; they are not claims that every listed product is already released.


## Brand identity

The approved master artwork is defined in [`BRAND-ASSETS-LOCK.md`](BRAND-ASSETS-LOCK.md). The two original PNG images supplied by the owner are authoritative: the full wordmark and the blue app icon. Do not use, publish, or substitute the earlier approximate SVG logo files as approved brand artwork. The official tagline is **Technology that moves business forward.** Both master PNGs are committed unchanged at their official paths.


## Website pages added

- Home: `/`
- Official app downloads: `/downloads.html`
- Solutions: `/solutions.html`
- About: `/about.html`
- Not found: `/404.html`

The Solutions and About pages intentionally describe capabilities and approach without presenting unbuilt concepts as released products. Before launch, replace the temporary logo references only after the owner's two original master PNG files have been uploaded unchanged and visually checked.


## Current logo display

Until the two approved master PNG files are physically uploaded, site headers use a neutral plain-text company name and pages do not load the earlier approximate SVG logo or favicon. This is intentional: the unapproved SVG interpretations must not be presented as the final identity. After the exact master PNGs are added unchanged, update the header and app/browser icon references to those files and verify them visually before launch.


## Official brand artwork (design locked)

The owner-approved original PNG masters are the only approved logo artwork:

- `assets/brand/official-wordmark.png` — exact full wordmark, including the blue A-sweep and tagline.
- `assets/brand/official-app-icon.png` — exact blue app tile and white S artwork.

Website header/footer and browser icon code now references these paths. The binary PNG files are committed at these exact paths. Do not substitute earlier SVG approximations.


## Brand integration status

The exact owner-approved master PNGs are committed at:
- `assets/brand/official-wordmark.png`
- `assets/brand/official-app-icon.png`

The header and footer on all main pages use the original wordmark PNG directly in HTML. The favicon and Apple touch icon reference the original app icon PNG. The logo artwork itself is not recreated or modified.


## PocketDental Pro product experience

- Product landing page: `/pocketdental-pro/`.
- Free-trial request page: `/pocketdental-pro/free-trial.html`.
- Product-specific cinematic layout and scroll interactions: `pocketdental-pro/pocketdental.css` and `pocketdental-pro/pocketdental.js`.
- Product imagery and future screenshot slots: `assets/pocketdental-pro/README.md`.
- The current trial form prepares an email to `svanamsofts@gmail.com`; the dentist sends it from the active email address they want verified. This is a request workflow, not automated email verification or account provisioning. The SvanamSOFTS team must verify the request and issue the secure PocketDental Pro invitation. No passwords are collected or emailed by this form.
- All new content is on `feature/pocketdental-pro-launch`; production `main` remains unchanged until approved.


## Official app download centre

- Public catalogue page: `/downloads.html`.
- The homepage now features a dedicated Downloads entry point.
- The first catalogue entry is Disciplined AI Alarm v1.0.3. The direct customer download control stays disabled until the signed APK is published to the public file host and its file size and SHA-256 are recorded.
- Use `DOWNLOAD-CENTRE-PUBLISHING.md` for the release-publishing checklist and file-hosting setup.
- Large APK files should be delivered from a public Cloudflare R2 bucket on a dedicated downloads subdomain, not as Cloudflare Pages static assets. Do not use expiring/private GitHub Actions artifacts as customer download URLs.


## Download analytics

- Private dashboard: `/download-analytics.html`.
- The website records Disciplined AI Alarm v1.0.3 download-link activations from the homepage, download catalogue and product page.
- Cloudflare Pages Functions and a D1 database store timestamp, app, version and source only; no IP address or personal identifier is stored.
- Follow `DOWNLOAD-ANALYTICS-SETUP.md` to configure the `DOWNLOAD_ANALYTICS_DB` D1 binding and `DOWNLOAD_ANALYTICS_ADMIN_TOKEN` secret.
- Metrics are download-link requests, not confirmed completed APK transfers or installations.
