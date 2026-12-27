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
