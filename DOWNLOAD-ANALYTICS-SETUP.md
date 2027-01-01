# SvanamSOFTS download analytics

This feature records **download-link requests** made from the website. It does not claim that the APK transfer completed or that the APK was installed. The counter is privacy-conscious: it stores app, version, source and UTC timestamp only; it does not store IP addresses, names, email addresses or device identifiers.

## Cloudflare Pages setup required

The code is committed to the website branch, but analytics will not work until the Cloudflare Pages project has a D1 database binding and an admin secret.

1. In Cloudflare, create a D1 database named `svanamsofts-download-analytics`.
2. In the Pages project's settings, add a D1 binding with variable name `DOWNLOAD_ANALYTICS_DB` and select that database.
3. Apply `migrations/0001_download_analytics.sql` to that D1 database using the Cloudflare D1 console or Wrangler.
4. Add a Pages secret named `DOWNLOAD_ANALYTICS_ADMIN_TOKEN`. Use a long, random secret and keep it private. Do not commit the secret to Git.
5. Deploy the branch to a Cloudflare Pages preview environment and test the download links and the private dashboard at `/download-analytics.html`.
6. Only after preview verification and owner approval should the production website be deployed.

## What is counted

The homepage, Downloads page and Disciplined AI Alarm product page send a small same-origin event when a visitor activates an official APK link. The event is recorded before the browser follows the existing GitHub Release URL. Each event is a download-link request, not proof of a completed transfer. Browser/network interruption or a blocked GitHub download can still mean the APK was not received.

The private dashboard provides all-time requests, daily activity for the last 30 days, version totals and source totals. Sources are `home`, `downloads` and `product`.

## Important existing release-hosting caveat

This analytics change does not alter the APK host or release URL. The current website points to the GitHub Release asset in `svanamsofts-369/Disciplined-AI-Alarm-`. Verify that the release asset is publicly downloadable by a logged-out visitor before promoting the website download button. Analytics counts requests; it cannot make a private GitHub repository's release asset public.

## Cloudflare Pages environment-specific configuration

Cloudflare Pages keeps Preview and Production variables and bindings separate. For safe testing, configure these values under the **Preview** environment before deploying this feature branch:

- Secret: `DOWNLOAD_ANALYTICS_ADMIN_TOKEN` (type `secret_text`; use the same private token entered in the Preview dashboard).
- D1 binding: variable name `DOWNLOAD_ANALYTICS_DB`, linked to `svanamsofts-download-analytics`.

The Preview branch setting should include non-production branches. Do not change the Production branch or Production variables/bindings as part of preview setup. A settings change takes effect on the next Preview deployment. Verify both API endpoints and the private dashboard on the Preview URL before considering production; production requires separate explicit owner approval.
