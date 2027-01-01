## 2027-01-01

## 2027-01-01
- Switched all Disciplined AI Alarm v1.0.3 APK download links and release-details links to the dedicated public downloads repository. Updated click analytics matching to track the public APK URL; source attribution remains home, downloads or product. Counts download-link activations, not completed downloads or installs.

- Documented Cloudflare Pages Preview-only D1 binding and admin-secret configuration for download analytics; clarified that Preview changes take effect on the next preview deployment and Production remains unchanged until explicit approval.

- Fixed semantic-version validation in the download analytics event endpoint so valid `MAJOR.MINOR.PATCH` versions are accepted.
## 2026-12-31\n- Added privacy-conscious Disciplined AI Alarm download-link analytics: same-origin event endpoint, Cloudflare D1 schema, token-protected private dashboard, source/version breakdown and setup guide. Counts link requests rather than claiming completed transfers. Existing APK destination is preserved; Cloudflare D1 binding and admin secret setup plus preview testing are required before analytics is operational.\n\n## 2026-12-31
- Updated the Disciplined AI Alarm product-catalogue card to reflect its broader everyday-routine purpose, with clear wellbeing and study-support positioning plus a direct official v1.0.3 APK download action and separate product-details link.
- Replaced the homepage's generic download-centre panel with a full Disciplined AI Alarm featured-product section: everyday-routine messaging, direct official v1.0.3 APK download button, clickable daily-routine illustration, product-details link, Android/version metadata and responsive styling. Preserved the existing PocketDental Pro homepage segment and all other sections.
- Made the original Disciplined AI Alarm hero illustration clickable; clicking the image now opens the official v1.0.3 APK download directly, with keyboard focus support and hover feedback.
- Connected the original user-uploaded daily-routine PNG to the Disciplined AI Alarm hero, replacing the temporary SVG artwork; retained responsive image styling and added a cache-busting asset version.
- Refreshed the daily-routine hero illustration with a colourful wake-up, meditation, exercise, focused-work and study scene; added cache-busted loading and stronger headline contrast, wrapping and responsive visibility.
- Fixed vertical page scrolling on the Disciplined AI Alarm and Downloads pages: replaced body-level `overflow:hidden` rules with horizontal-only clipping while preserving normal vertical document scrolling.
- Rebuilt the Disciplined AI Alarm hero and opening journey around a relatable everyday-routine story, with a six-moment sample day (wake-up, meditation, exercise, work, Study Guardian and evening reset), clear feature-to-reminder mapping, prominent download calls to action and responsive timeline styling. Clearly labels the daily schedule as an example users configure themselves.
- Repositioned Disciplined AI Alarm as an everyday routine companion, not only a student study app; added broader life-routine messaging for meditation, exercise planning, work and learning.
- Highlighted the currently available meditation reminder preset and clarified that dedicated exercise voice/music alarms remain a planned enhancement; exercise time can be scheduled using routine alarms.
- Replaced the student-only hero artwork with a daily-rhythm illustration spanning meditation, exercise, focused work and study.
- Improved product-page reading accessibility with larger typography, more generous spacing and stronger contrast across the product catalogue, Disciplined AI Alarm and ClinicQueue pages.
- Introduced distinct product visual identities: warm plum/amber for Disciplined AI Alarm, calm clinic blue/white for ClinicQueue, and a neutral catalogue that distinguishes each product card.
- Added a custom illustrated study-scene graphic to the Disciplined AI Alarm product page.
- Expanded current-capability presentation without claiming universal app blocking, guaranteed focus or medical posture assessment.

## 2026-12-31
- Reorganised website navigation around a Products catalogue with dedicated Disciplined AI Alarm and ClinicQueue product pages.
- Expanded the Disciplined AI Alarm page with parent-guided study routine and serious exam-preparation guidance, including clear limits around distraction blocking and monitoring claims.
- Removed the standalone Disciplined AI Alarm navigation link and the body-level overflow restriction from its product page to preserve normal scrolling.

## 2026-12-31
- Expanded the Disciplined AI Alarm product page with a practical feature guide, Study Guardian setup details, on-device AI and privacy explanation, Android/camera/activation requirements, FAQs and direct support information.
- Published the official v1.0.3 signed APK download button on the download catalogue and product page. Linked directly to the published GitHub release; confirmed the uploaded asset is 80.6 MB and its SHA-256 matches the local APK.
- Updated release status, installation guidance and FAQs to reflect the published, checksum-verified APK. Production deployment remains unchanged.

## 2026-12-31
- Added a dedicated Disciplined AI Alarm promotional landing page explaining its intended audiences, practical benefits, simple four-step use flow, on-device AI behaviour and current posture-guidance limitations. Linked the page from the homepage and official download catalogue.
- Added a dedicated official app-download centre at `/downloads.html`, initially featuring Disciplined AI Alarm v1.0.3 with app purpose, platform/version metadata, privacy/connectivity notes, installation steps and FAQs.
- Added prominent Downloads navigation and a homepage download-centre feature panel. The customer download control remains safely inactive until the signed APK is published to a public download host.
- Added a publishing guide describing the recommended Cloudflare R2 delivery path for APK files that exceed the 25 MiB Cloudflare Pages asset limit. No production deployment or APK hosting configuration was changed.

# Changelog

## 2026-12-27
- Redesigned the mobile comparison matrix as a compact, colourful eight-column table matching the desktop visual language; all seven brands remain visible without horizontal scrolling, with smaller typography, compact status marks and distinct brand headers. Comparison data unchanged.

## 2026-12-27
- Fixed the comparison PDF button no-response issue by registering its click handler before other page scripts and adding guarded error feedback and cache-busting.
- Updated the static-site validator to ignore URL query strings when resolving local asset paths.

## 2026-12-27
- Corrected comparison PDF export with an explicit print-only mode that isolates the comparison table and excludes the rest of the landing page.

## 2026-12-27
- Fixed PocketDental Pro comparison Print / Save as PDF so it exports only the comparison matrix, using a landscape print layout with all seven brand columns; the rest of the landing page is excluded.

# Changelog

## 2026-12-27
- Reworked the PocketDental Pro comparison matrix for mobile: each feature becomes a readable card with all seven brand statuses labelled, while the full-width desktop table and comparison data remain unchanged.

## 2026-12-27
- Expanded the PocketDental Pro comparison matrix to the full available page width, giving all seven brand columns more room while keeping the table free of horizontal scrolling.

## 2026-12-27
- Updated comparison table to fit all eight columns within desktop and mobile viewports without horizontal side-scrolling; tightened responsive typography and cell spacing while preserving comparison data.

## 2026-12-27
- Refined the PocketDental Pro comparison matrix presentation with improved visual hierarchy, readable table spacing, a stronger highlighted PocketDental Pro column, responsive horizontal scrolling, and print layout. Comparison data unchanged.

## 2026-12-27
- Added a responsive seven-brand dental software comparison matrix to the PocketDental Pro product page, including print/save-to-PDF styling and a free-trial call to action.

## 2026-12-27
- Moved the seven-brand PocketDental Pro comparison table to sit immediately below the hero section on the product landing page, making the comparison visible earlier in the page journey.
