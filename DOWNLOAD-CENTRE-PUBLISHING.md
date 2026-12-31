# SVANAMSOFTS Download Centre — Publishing Guide

## Current state (31 December 2026)

- Website page: `downloads.html`.
- Homepage entry point: header Downloads button and homepage download-centre feature.
- First app: **Disciplined AI Alarm**, Android APK, version **1.0.3**, minimum Android **7.0 (API 24)** verified from the app's Gradle configuration.
- The signed v1.0.3 release passed the Android release build/signature verification workflow, but the public APK file is not yet hosted.
- The customer-facing Download APK control must remain disabled until the hosted file has been uploaded and verified.
- Production website deployment has not been performed by this change.

## Recommended public file hosting

The website is a Cloudflare Pages static site. Cloudflare Pages currently limits an individual static asset to 25 MiB. Android APKs can exceed that size, so do not commit large APKs into this Pages site or assume a Pages asset will accept them. Use Cloudflare R2 for the binaries and connect a custom domain such as `downloads.svanamsofts.com` to the public bucket.

Suggested bucket name: `svanamsofts-app-downloads`

Suggested object key for this release:

`disciplined-ai-alarm/1.0.3/Disciplined-AI-Alarm-v1.0.3.apk`

The proposed custom domain is a setup target only; it is not configured or guaranteed to resolve until it is created in the Cloudflare dashboard. Keep the download button disabled until the custom domain is active and a test download succeeds.

## Publish checklist for Disciplined AI Alarm

1. Obtain the signed release APK from the successful v1.0.3 release workflow. Do not use a debug or unsigned APK.
2. Verify the signature and version locally; confirm the app installs as an update over the already activated app without uninstalling it.
3. Calculate the file size and SHA-256 hash.
4. Upload the APK to the R2 bucket using the object key above.
5. Connect and activate the public custom domain in R2. Test the exact URL in a private/incognito browser window and from a mobile network.
6. Change the disabled button in `downloads.html` to an anchor pointing to the verified file URL, with a meaningful download filename.
7. Replace the “public file pending” metadata with the actual file size, SHA-256 checksum, and verified hosting URL. Keep the app version as 1.0.3 unless a newer signed build is approved.
8. Test the file download, checksum, Android installation, app launch and existing licence activation.
9. Update `CHANGELOG.md` and commit the verified website change. Deploy only after explicit production approval.

## Adding future apps

For each new app, add one release card to `downloads.html` with:
- App name and a plain-language explanation of what it does.
- Intended users and supported platform(s).
- Current version, installer type, file size and SHA-256.
- Required permissions and whether an internet connection is needed.
- A real, tested public download URL.
- Step-by-step installation guidance and app-specific support contact.

Do not invent device requirements, capabilities, versions or file details. Keep unreleased, unverified or withdrawn installers unavailable to customers.
