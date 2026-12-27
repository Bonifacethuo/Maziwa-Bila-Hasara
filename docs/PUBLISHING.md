# Website installation and publishing

Release route selected by the owner: **install directly from the website on Android/iPhone**. Distribution uses the existing GitHub Pages deployment, not mobile app stores.

Live URL: https://bonifacethuo.github.io/Maziwa-Bila-Hasara/

Installation help: https://bonifacethuo.github.io/Maziwa-Bila-Hasara/?view=install

Privacy: https://bonifacethuo.github.io/Maziwa-Bila-Hasara/privacy.html

## What is included

- Stable manifest identity, relative project scope, standalone launch and shortcuts to collection check, milk results and farm profile.
- 192px/512px PNG icons, a separately padded Android maskable icon and a 180px Apple touch icon derived from the existing monogram.
- Android install controls shown only when the browser supplies a usable prompt. They never launch automatically or rebuild an unfinished farm form.
- Explicit iPhone Safari installation instructions and a visible backup reminder for potentially separate browser/app storage.
- Responsive bilingual installation screens, touch targets, zoom support and safe-area spacing.
- Offline caching for the app shell, guide, privacy page and mobile icons. No farm records are put in the asset cache.

## Release checks

Run the Node tests and all syntax checks in README. Regression coverage includes install offers, cancellation, failures, duplicate taps, standalone/Apple mode, allowlisted shortcut routing, manifest identity, actual PNG sizes and offline asset completeness. Preserve the existing storage key and do not migrate or clear farm records for installation.

Check both English and Kiswahili across all eight views, especially at 320px and 390px. Inspect installation, farm profile, preparation radios, date controls, backup restore, gallery controls and footer links. Verify no sideways scrolling and preserve zoom. The static phone-frame helper is a layout tool, not an operating-system emulator.

The delivery report records the pushed commit, local tests, live UI check and Pages outcome. A hosted Actions billing failure must not be presented as a failed local test or a successful hosted check.

## Verification recorded for 27 December 2026

- 87 Node tests passed after the source-security follow-up, covering farm/security behavior, install/routing/manifest/cache contracts, shared HTML encoding and repository exposure controls.
- Eight runtime JavaScript syntax checks and the exposure-check script syntax check passed.
- A 16-view English/Kiswahili render smoke check passed linked labels, unique IDs, install deep linking and preservation of an unfinished form when a browser install offer arrives.
- PNG dimensions, opaque backgrounds and Android maskable safe-circle padding were checked.
- The live entry/installation route, privacy page, app/controller/service worker/styles, manifest and all four PNG icons returned HTTPS 200 with appropriate content types. Pages deployment succeeded.
- Browser automation timed out in this session. A separate local test-browser download was blocked by its distribution host. No new live visual, Android/iPhone Home Screen, or actual flight-mode installation test is claimed.
- Hosted App checks could not start because of account billing; local tests are the validation evidence for this release.

## Real-device acceptance before a broad farmer rollout

These require access to physical devices and are not implied by Node or desktop-frame tests:

- [ ] Android Chrome: install from the browser, verify the Home Screen icon and standalone launch.
- [ ] iPhone Safari: Share → Add to Home Screen; enable Open as Web App if offered; verify the icon and standalone launch.
- [ ] On each installed app, add synthetic animal/profile/results; close and reopen to check persistence.
- [ ] Back up the synthetic data. Test installing/changing browser and restoring the private backup if storage is separate.
- [ ] After the online cache reports ready, reopen with connectivity off and verify the guide, images, checklist and saved records.
- [ ] Check portrait/landscape, text enlargement, notches/home indicators, keyboard opening, date input, file picking and backup download.
- [ ] Save work, close all app tabs, deploy an update, then reopen and verify a coherent new release without changing records.

Do not test destructive restore/delete against live farm data. Keep a complete backup before device changes. Offline storage can be cleared by the browser or operating system; it is not a substitute for backups.

## Production files and source protection

The managed Pages/Jekyll build now excludes tests, scripts, documentation and sensitive file patterns through `_config.yml`. Run the phone helper locally; its former public `/tests/mobile-preview.html` route is not part of the production app. All precached runtime files, mobile icons, privacy and installation routes remain published.

Before pushing, run `node scripts/security-check.mjs` and the full test suite. The local/CI check covers configured credential/export patterns, not every possible secret or old Git history. The workflow's official actions are commit-pinned and checkout credentials are not persisted.

The owner chose a [private-source migration plan](PRIVATE_SOURCE_PLAN.md) with the existing site preserved. No visibility, hosting account, domain or paid service has changed. The public README/contact details remain available on GitHub; current browser-delivered source is inspectable and existing MIT terms remain.

## GitHub discoverability

The repository is public. The README leads with dairy farm management, milk collection tracking, offline-first PWA, Android/iPhone installation, English/Kiswahili and a live demo, using descriptions of actual features.

Suggested About settings for the owner, if not already configured:

- Website: `https://bonifacethuo.github.io/Maziwa-Bila-Hasara/`
- Description: `Offline-first dairy farm records and milk collection tracking for Kenya. Installable Android/iPhone PWA in English and Kiswahili.`
- Topics: `pwa`, `agritech`, `dairy-farming`, `farm-management`, `offline-first`, `javascript`, `kenya`, `kiswahili`.

README/code commits do not change repository About settings. Do not claim these settings were applied without verifying them. Public indexing and rankings are controlled by GitHub and search providers.

## Scope and sources

No signed APK/IPA, App Store submission, Play Console listing, developer account or store approval is included in this website-installation release. No native plugins, paid service or new account system is required.

Platform references checked on 27 December 2026:

- [Google web.dev: PWA installation](https://web.dev/learn/pwa/installation)
- [Google web.dev: web app manifests and icons](https://web.dev/articles/add-manifest)
- [Apple: turn a website into an iPhone app](https://support.apple.com/en-my/guide/iphone/iphea86e5236/ios)

