# Security policy

This is a static, device-local pilot. There are no server accounts, roles, authenticated collector results, or shared records. Farm records, optional farmer/contact details and exported backups are unencrypted. Anyone with access to the browser profile or a downloaded backup may read them. GitHub Pages hosts the public application code; never commit farmer records, credentials, or private backups.

## Implemented safeguards

- Restrictive HTML Content Security Policy and no-referrer policy; no remote scripts or analytics.
- Escaped record text, spreadsheet formula protection, bounded backup size and strict record validation.
- Commit-after-save behavior, damaged-data recovery and cross-tab change detection. Snapshot checks immediately before writes cover record saves, staged restores and device-record deletion.
- Read-only backup validation and per-table count preview before explicit replacement confirmation. New selections, cancellation, navigation and storage changes invalidate pending reads; stale previews cannot replace a newer register. Complete exports check the current snapshot before downloading.
- App-scoped offline asset caching that preserves unrelated caches.

A static HTML CSP cannot provide all HTTP response protections (for example, `frame-ancestors`). Shared-origin GitHub Pages hosting is not an isolation boundary against other code running on the same origin. Local storage and these controls are not a substitute for authentication, encryption, or operating-system device security.

## Local data-management scope

The farmer dashboard and Data & privacy page manage records in this browser. They are not an authenticated admin console. No server, roles or access tokens are present. The optional farm profile is not identity verification.

Snapshot checks detect stale data; localStorage does not provide an atomic cross-tab compare-and-swap transaction. Use one editing tab at a time. A damaged register can be reset only when its exact raw snapshot still matches the one loaded, after the existing deletion confirmation; download a recovery copy first. Recovery export does not parse or execute damaged record text.

A selected restore file is never applied just by reading it. Only its sanitized record counts and escaped filename appear in the preview. Replacement requires the dedicated button and final confirmation, and does not merge records. The 2 MB limit, schema validation, profile defaults for legacy backups and veterinary safety rules remain in effect.

## Reporting

Do not publish sensitive farmer data or exploit details in a public issue. Use GitHub's private vulnerability reporting if the repository owner has enabled it; otherwise contact the owner through a private channel already known to you. For non-sensitive bugs, open an issue with browser, app version, steps, and synthetic sample records.

## Before a shared field deployment

Design and test server authentication and authorization, least-privilege farmer/collector/vet roles, immutable audit history, verified collection results, encryption, recovery, retention and consent. Include an independent security review. This app never certifies milk safety or replaces veterinary instructions and collection-point tests.

## Home Screen installation

The install controller stores the browser's install event in page memory only; it does not request accounts, credentials, notifications or native permissions. It prompts only on an explicit user action and never rebuilds farm forms when install availability changes. Shortcut query values are allowlisted to known views. The existing strict CSP remains in place.

Browser and Home Screen app storage may be separate, especially on iPhone. Installation is not data migration or synchronisation. The bilingual guide and public privacy page explain private JSON backups/restoration before changing installation, browsers or devices. The service worker precaches only known public app files, including icons and privacy text, never local farm records.

## Source protection and current release hardening

The owner selected a private-source migration plan while preserving the live app. The current repository and delivered browser assets remain public; LICENSE is unchanged. See [PRIVATE_SOURCE_PLAN.md](docs/PRIVATE_SOURCE_PLAN.md) for the staged boundary, record migration and rollback plan. Private hosting has not been activated and no credentials, paid service or repository visibility have changed.

This release adds the following preventive controls:

- One shared, tested HTML encoder for record text, quoted attribute values and form labels. It is not a URL or script-content sanitizer. The strict CSP remains unchanged.
- A dependency-free local/CI exposure check for common token/private-key patterns and private export/environment/key filenames. Findings contain only a path, line and type, never the matched value. It does not validate credentials, inspect Git history, replace comprehensive secret scanning or prove that every possible secret is absent. Public phone/email contacts intentionally published by the owner are not credentials.
- Verified full-commit pins for the two official workflow actions, read-only workflow permissions, disabled checkout credential persistence and a ten-minute timeout. Update pins only after checking the official action repository.
- CODEOWNERS requests review by Bonifacethuo. Mandatory review, branch protection, force-push restrictions and push protection require owner-side repository settings; this file does not claim those settings are enforced.
- Managed Pages/Jekyll excludes development directories, documentation and sensitive file patterns from the website build. This reduces the deployed surface; it does not conceal files from the still-public GitHub repository. Tests/mobile-preview.html is now a local development helper only.

Run `node scripts/security-check.mjs` and the Node tests before pushing. Generated output and dependency folders are skipped by the exposure check; review them separately before distribution. If a real credential is found, do not print it or commit it. Rotate/revoke exposed credentials through the provider, and review history/access separately. Existing farm records and backups remain unencrypted; private source hosting does not change that.
