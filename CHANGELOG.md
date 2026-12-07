# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed
- The operations guide's `aapt` fallback example names the current APK, and its phone-testing example uses a placeholder address instead of a personal LAN IP.
- Removed unused `catch` bindings in `scripts/lib/aapt.mjs`.

## [1.9.1] - 2026-12-07

Ships Dawnly app 1.9.1 (versionCode 31). The APK in `public/downloads/` is `Dawnly-v1.9.1.apk`.

### Changed

- The download button opens the GitHub release instead of linking an `.apk` from this page. LinkedIn was blocking posts that contained the homepage while it served a direct binary; the privacy page on the same domain was never affected.
- `scripts/lib/update-index.mjs` no longer rewrites the local download link, because the release URL never changes between app versions.

## [1.9.0] - 2026-11-15

Ships Dawnly app 1.9.0 (versionCode 30). The APK on the site is `Dawnly-v1.9.0.apk`, and the site's package version matches it. The app now rings its own alarms, runs several timers with a stopwatch, shows a live and world clock on Today, and works fully offline.

## [1.8.0] - 2026-11-07

Ships Dawnly app 1.8.0 (versionCode 28). The APK on the site is `Dawnly-v1.8.0.apk`, and the site's package version matches it.

## [1.7.9] - 2026-11-06

Ships Dawnly app 1.7.9 (versionCode 27). The site's package version matches it. Earlier app builds since 1.6.5 were 1.7.2, 1.7.5, 1.7.7 and 1.7.8; each one replaced the APK before it on the site.

### Added
- Smooth dark-mode GIFs of the site on desktop and phone in the README.
- README, MIT license, changelog, security policy, and architecture and operations guides.
- Privacy policy page at `/privacy`.
- `.editorconfig` and `.gitattributes`.
- Same-origin check on `POST /api/downloads`: requests from other websites are rejected with 403.
- Pinned `wrangler` dev dependency, plus `dev` and `db:migrate:*` npm scripts.

### Security
- Content-Security-Policy on every page: no inline scripts, styles or event handlers, and connections only to the same site.
- Plus Jakarta Sans is self-hosted from `public/fonts/`, so the page no longer loads anything from Google.

### Fixed
- `POST /api/downloads` now also rejects requests with no `Origin` header, so plain scripts can't bump the counter.
- `sync-apk` copies the new APK and updates `index.html` before deleting old APKs, so a failed run no longer removes the live build.
- `sync-apk` reads the version from the APK file name only, not from folders in its path.
- The count is shown only when the API returns a valid whole number.
- Security headers on all pages: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.
- Both D1 error paths log the exception to Cloudflare logs.

### Changed
- Split the 1,500-line `index.html` into per-section CSS files (`public/css/`) and ES modules (`public/js/`).
- Moved the logo into `public/images/logo.svg` instead of repeating it inline.
- Split the counter function into `functions/api/downloads.js` plus helpers in `server/`.
- Split `scripts/sync-apk.mjs` into focused modules under `scripts/lib/`.
- The footer Feedback link now opens an email instead of pointing nowhere.
- Deploys use the pinned local Wrangler instead of `wrangler@latest`.

### Removed
- Right-click on the "Made by Aryan Lanke" link no longer opens LinkedIn.
- `progress.md`, replaced by the docs above.
- Local `.wrangler/` cache and a stale `.gitignore` rule.

## [1.6.5] - 2026-11-06

### Added
- Dawnly app 1.6.5 (versionCode 16), signed with the same certificate as 1.5.4.
- The site version is read from the APK by `scripts/sync-apk.mjs`, so it is never typed by hand.

### Changed
- Crossfade between light and dark themes instead of switching instantly.
- Broadened the hero subtext beyond wake-up alarms.

## Earlier

- Cloudflare Pages deployment with a D1-backed download counter and a "Yes, download it" confirmation before the APK request.
- Responsive landing page with dark mode by default, a fixed sky background, and shooting stars.
