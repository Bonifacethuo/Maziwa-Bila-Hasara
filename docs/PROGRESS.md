# Product improvement progress

## 30 October 2026 — Youth farming gallery

Completed the planned photo-carousel work early at the user's explicit request, ahead of the scheduled daily improvements. Added two commissioned AI-created youth-farming illustrations alongside the existing licensed Kenyan farm photograph. All three assets are locally hosted and available offline.

The gallery advances every eight seconds, with previous/next controls, image selectors and pause/play. It pauses on mouse hover, keyboard focus and hidden tabs; reduced-motion preferences disable autoplay. Manual selection pauses until play is explicitly selected. Navigation disposes timers and listeners. New captions and controls are bilingual, and the AI-created scenes have visible source labels. Full-image framing keeps the milking action and farmers visible.

Validation: 15 Node tests and JavaScript syntax checks. The final delivery report records the deployed browser verification.

## Next improvements

The scheduled updates should build on this completed gallery rather than duplicate it. Continue with the existing plan's collection workflow and real-record summaries, then mobile/accessibility/performance refinement. On the remaining scheduled run, choose a useful outstanding item from the current app (for example clearer rejection-reason filtering or a better treatment-reminder overview), preserving safety and farm records. Make a meaningful tested change on every successful run and record the result here.


## 31 October 2026 — Daily collection overview

Completed step 2: a bilingual home-page overview now shows today's latest preparation-check status, the number of animals with current hold/missing-date reminders, and how many collection results were recorded today. The next-action button points to herd setup, treatment review, preparation follow-up or actual collection results as appropriate. A check never clears milk for sale.

A separate seven-day card uses saved delivery dates to show accepted/rejected litres and up to three leading collector-entered rejection reasons by rejected volume. Case and spacing variants group together without inventing diagnostic categories. The inclusive date window excludes future and older results, and empty periods have explicit guidance. Source wording makes clear that results and reasons are farmer-entered. Existing lifetime totals remain unchanged.

No storage schema, backup, privacy or image changes. The approved youth carousel is preserved. App-shell versions were incremented together for offline upgrades.

Validation: 21 Node tests passed, including six new collection-summary tests; all JavaScript syntax checks passed. A rendering smoke check covered all six views in both languages and verified that unsafe-looking reason text is escaped. Live layout and deployment status are reported with the delivery.

Next: step 3, mobile usability/accessibility/performance refinement; then one useful outstanding improvement on the final requested update.


## 1 November 2026 — Mobile navigation and accessible forms

Completed step 3's focused usability work. Phone navigation now uses readable short labels in English/Kiswahili while preserving the full accessible names; controls have larger touch targets. Form labels are explicitly linked to their controls, and veterinary help text is separately linked as a description. Deliberate view navigation focuses the new page heading without scrolling it away. Save/language rerenders do not steal focus.

Added a dependency-free two-frame layout inspection helper at `tests/mobile-preview.html` for actual 320px/390px CSS viewports when browser emulation is unavailable. It reads existing browser records and does not generate or submit sample records.

Validation: all 26 Node tests passed, including five new label/focus regression tests; JavaScript syntax checks passed. Live phone-layout and deployment checks are recorded in the delivery report. Production CSP, storage schema, backup behavior, treatment safety wording and the approved image gallery are preserved. App-shell release versions were updated together.

Next: choose one useful outstanding improvement for the final update, such as delivery filtering or a clearer treatment-reminder overview. Preserve the completed gallery and collection overview.


## 4 November 2026 — Delivery date and result filters

Added bilingual delivery-history filters for inclusive start/end dates and accepted/rejected results. Optional boundaries work independently, and results sort newest delivery dates first, then newest entry times. The selected-record count and accepted/rejected litre totals update together. Invalid/reversed dates retain the previous selection and show an inline error. Empty registers and unmatched selections have separate guidance.

Applying or clearing filters updates only the history area: an unsaved delivery-entry form is not rebuilt. Filters are temporary view state, not saved farm data. Full CSV exports and backups remain complete. Existing storage validation, safety reminders, daily summaries and image gallery are preserved. App-shell release versions were incremented together.

Validation: 32 Node tests passed (six new filter tests), all JavaScript syntax checks passed, and a six-view bilingual rendering smoke check verified unique control IDs and linked labels. Deployed mobile/UI checks and deployment status are recorded in the final delivery report.

This completes the delivery-filtering work that could not be executed on 2 November because the development environment was unavailable.

## 19 November 2026 — Continue unfinished farm entries

Fixed a concrete everyday usability problem: switching sections or changing language previously rebuilt forms and erased unfinished work. Animal, treatment, preparation-check and delivery entries now restore text, dates, selections and radio answers from page memory. Pristine defaults do not count as unfinished work. A successful save clears only its own entry; failed saves preserve it. Confirmed discard clears the current entry, while successful backup replacement or device reset clears all entries. Missing animal selections cannot silently switch to another animal after records change.

Home now offers a responsive cream-and-gold resume panel with the existing credited Kenyan dairy photograph and consistent navigation icons. Each form explains the page-session limit in English/Kiswahili. Supported browsers warn before leaving with unsaved work. No additional persistent storage, farm-data schema, backup contents, security policy, withdrawal guidance or external service changed. App-shell versions and offline asset caching were updated together.

Validation before push: all 39 Node tests passed, including seven new draft-behavior regression tests; all six JavaScript syntax checks passed. A rendering/lifecycle smoke check covered all six views in both languages, unique control IDs, language/navigation restoration, rejected-result constraints, failed-write retention, successful-save isolation, unload protection and reset. Live deployment and phone-layout verification are recorded in the delivery report.

Next: use farmer feedback to choose a further practical improvement; unfinished entries intentionally do not survive reloads or page closure.

## 20 November 2026 — Farmer dashboard and profile

Added an optional bilingual My farm profile for farmer name, farm name, phone, county, town/village and usual collection point. A forest-green, cream and warm-gold dashboard card opens setup/edit actions; the profile view pairs a labelled form with actual saved details and a device-privacy explanation. A separate 44px top-bar control keeps the existing six-section phone navigation intact. No account/login or identity-verification claims were added.

Profile data uses the existing validated local register. Legacy v1 records/backups load with empty profile defaults without writing or changing their four record tables. Profile save is transactional, respects cross-tab/storage safeguards and retains failed/unfinished edits. Complete backups and a fifth, formula-protected profile CSV include these fields. Restore explicitly explains replacement of profile details, including empty defaults from older backups; confirmed device reset clears them. Optional phone validation accepts common Kenyan/international formatting with 7–15 digits. Existing treatment safeguards, gallery, CSP and offline behavior are preserved, with release versions incremented together.

Validation before push: all 49 Node tests passed, including profile compatibility, record preservation, validation, backup round trips, failed-write/recovery protection, CSV safety and telephone draft restoration; all six JavaScript syntax checks passed. A 14-view bilingual rendering/lifecycle smoke check also passed: unique IDs/labels, no migration writes, invalid-phone feedback, unsaved language restoration, failed-save retention, successful save/reload, existing herd preservation, escaped text, private phone visibility and five CSV exports. Deployed phone checks are recorded in the delivery report.

## 8 December 2026 — Protected record management and backup review

Reviewed the actual dashboard, profile and data controls. The repository remains a device-local app with no authenticated admin area; no fake login or role claims were added. Fixed a concrete safeguard gap: device-record deletion previously bypassed the snapshot comparison used by ordinary saves. All app writes now check the loaded snapshot immediately before writing, including reset/recovery and staged restore. Conflicts pause saves and preserve newer records. Exports also check for stale state.

Added an English/Kiswahili record-management overview with real counts and a read-only backup comparison. File selection validates and stages a backup; only the separate replacement action and confirmation can apply it. Canceling, newer file selection, navigation or storage changes invalidate pending reads. Malformed/oversized files and failed writes keep existing records. Escaped filenames and sanitized counts prevent imported text from becoming page markup. Existing profile/legacy-backup compatibility, CSP, veterinary safety wording, gallery and device data are preserved. Release versions and cached assets were incremented together.

Validation before push: all 58 Node tests passed, including nine new snapshot/restore tests; all seven JavaScript syntax checks passed. A separate 14-view bilingual render/lifecycle smoke check passed linked labels, preview without writes, filename escaping, canceled confirmation, stale restore/reset rejection, out-of-order/canceled file reads, navigation cancellation, oversize-before-read rejection, failed-write retention, confirmed fixture restore, five CSV/full-backup export and damaged-data recovery/reset. Deployment and live phone/browser checks are recorded in the delivery report.

## 27 December 2026 — Android/iPhone website installation and project documentation

Implemented the owner's selected website-installation route as a PWA. Added a consistent bilingual install guide, Home card and labelled sidebar control, Android capability-based user-initiated install handling, explicit iPhone Safari steps, installed-mode detection and a backup reminder for potentially separate app/browser storage. Install events update controls without rebuilding unfinished forms. Relative allowlisted shortcut routes open collection check, milk results, farm profile and install help.

Added 192px/512px PNG icons, a safely padded Android maskable icon and Apple touch icon derived from the existing monogram; manifest identity/scope, Apple metadata, viewport/safe-area handling and a public privacy page. All new public assets are self-hosted and included in the coordinated offline release. Existing record storage, restore/security safeguards, veterinary safety rules and gallery remain intact.

Rewrote README around the real farmer problem, live demo, Android/iPhone instructions, implemented workflows, client-facing technical evidence, local setup, architecture and clear limits. Added a publishing/physical-device acceptance guide and accurate GitHub About suggestions; no search ranking, app-store approval or unperformed repository-setting change is claimed. The repository is already public.

Validation: 77 Node tests passed, including 19 new install/routing/manifest/icon/offline-contract and worker-lifecycle tests; eight JavaScript syntax checks passed. A separate 16-view bilingual rendering smoke check passed unique IDs/linked labels, install deep linking, explicit prompt/dismissal controls, unchanged unfinished form identity and zero farm-storage writes. Maskable foreground was checked inside the safe circle. The live install route, privacy, manifest, scripts/styles and all PNG icons passed HTTPS/content-type checks, and Pages deployment succeeded. Browser automation timed out; no new live visual or physical-phone installation check is claimed. The publishing guide records this limit and the hosted Actions billing blocker. Physical Android/iPhone Home Screen acceptance remains a separate documented check, not implied by desktop-frame testing.

## 27 December 2026 — Source exposure controls and private-hosting plan

The owner chose to plan private source hosting while preserving the current live app. Kept repository visibility and the existing MIT licence unchanged, preserved public contact details and documented a staged private development/server boundary, origin/data migration, cutover checks and rollback in PRIVATE_SOURCE_PLAN.md. No private repository, new account, paid service, domain change or history rewrite is claimed. Browser-delivered JavaScript and previously published source remain copyable.

Consolidated record/label HTML escaping into one tested helper, with a coordinated offline release. Added a dependency-free, redacted-output credential/export exposure check, private-file ignore rules, CODEOWNERS review requests and Pages/Jekyll publication exclusions for internal tools/tests/docs and sensitive file patterns. Pinned official checkout/setup-node actions to full commits verified from their official v4 refs, retained read-only permissions, disabled persisted checkout credentials and bounded job runtime. Mandatory reviews/push protection remain owner-side settings, not implied by CODEOWNERS. The exposure guard is best-effort current-tree checking, not a full audit or history scan.

Validation: 87 Node tests passed (ten new source/security regressions), all eight runtime syntax checks and the exposure-script syntax check passed, and the local exposure guard reported no configured findings. Existing data validation, failed-write/recovery and offline/install tests are included. Live runtime availability, intended internal-route exclusions, deployment and infrastructure limitations are reported with the delivery.

## 31 December 2026 — Real Kenyan dairy photographs and a 2027 welcome

Replaced the displayed AI youth illustrations with licensed documentary photographs of Bomet pasture and hand-milking in Murang’a, alongside the existing Kenyan smallholder portrait. Each slide has bilingual alt text/captions and visible photographer/source/licence links; complete archive dates, modifications and CC BY-SA notices are recorded in assets/README.md and footer credits. Archived illustrations remain in the repository but are no longer displayed or precached. No people or scenery were generated or composited.

Added a restrained cream/gold “Happy and blessed 2027” welcome in English/Kiswahili and a small decorative Christmas-tree SVG within the forest-green hero. It appears from 24 December 2026 through 31 January 2027 using Africa/Nairobi dates, then automatically returns to the regular welcome. Existing eight-second rotation, pause/play, manual controls, hover/focus/hidden-tab pauses and reduced-motion behavior remain intact. Responsive 480px alternatives reduce phone image downloads; all six active photo files and the new gallery module are included in the coordinated offline release. Record storage, backup/restore, CSP and veterinary safeguards are unchanged.

Validation before push: all 91 Node tests passed, including four new seasonal/date, image-budget/offline and bilingual homepage-render regression tests. Nine runtime syntax checks, exposure-script syntax and the current-tree exposure guard passed. Existing carousel lifecycle and storage/backup tests also passed. Actual source photographs were visually inspected. Local browser rendering was unavailable because the Chromium launcher has no browser binary; live browser/deployment verification follows the push and is reported with delivery. Physical-phone and farmer field validation remain separate.

## 2 January 2027 — Reliable dashboard chronology

Fixed two dashboard inconsistencies affecting backfilled receipts and restored records. Recent deliveries now reuse the delivery-history sorter: collection date first, then the actual entry timestamp for same-day results, limited to four entries. An older receipt entered later no longer displaces a newer collection result. Added a short English/Kiswahili explanation using the existing layout and text styles.

The daily next-action summary now selects the latest preparation check by parsed timestamp rather than comparing ISO text. Valid restored timestamps with different UTC offsets previously could hide a newer follow-up check behind an older unflagged one. Equivalent instants retain the established last-record tie rule. Existing preparation/veterinary advice is unchanged; the dashboard still cannot certify milk safety.

No farm records are rewritten or migrated. Storage validation, conflict protection, backup format, CSP, photo credits, festive greeting and carousel behavior remain intact. Updated the app/import/offline release versions together without interrupting open forms.

Validation before push: all 97 Node tests passed. Six new regressions cover a validated backup with late-entered older receipts in both languages, honest empty states, positive/negative timezone offsets and same-instant check ties. Four of the new cases reproduced failures against the previous release; all pass with these fixes. Frozen saved arrays verify read-only dashboard rendering. Nine runtime syntax checks, exposure-script syntax and the configured current-tree exposure check passed. Live deployment/UI verification and the account billing status of hosted Actions are reported with delivery; physical phone validation remains separate.
