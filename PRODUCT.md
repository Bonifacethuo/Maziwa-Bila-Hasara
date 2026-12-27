# Product notes

## North star

Reduce **avoidable rejected litres per 100 litres presented** at a cooperating milk collection point while preserving animal welfare and food safety. Report both farmer income effects and safety outcomes; lower rejection counts alone can be misleading if testing weakens.

## Initial users and workflow

| Person | Need | Prototype action | Later system requirement |
| --- | --- | --- | --- |
| Farmer | Remember treatment instructions | Record provider, medicine, date, hold-through date, notes | Verified instructions, reminders and shared access |
| Farmer | Catch handling concerns before travel | Three-question checklist | Locally validated guidance and accessible voice/USSD |
| Collection clerk | Give a clear result and reason | Farmer records clerk's result | Clerk login, testing evidence, receipt and audit trail |
| Veterinarian | Keep treatment instructions accurate | Named provider field | Provider verification and an editable treatment protocol |

## Data dictionary, v1 (backward-compatible profile extension)

- `profile`: optional in older v1 backups; new state supplies empty defaults. String fields: `farmerName` (60 characters), `farmName` (80), `phone` (32), `county` (60), `locality` (100), `collectionPoint` (100). All are optional. A nonblank phone accepts 7–15 digits with an optional leading +, spaces, parentheses or hyphens. Profile fields are trimmed, length checked and control characters rejected. Unknown metadata is discarded.
- `animals`: `id`, `name` (or tag), optional `note`, `createdAt`.
- `treatments`: `id`, `animalId`, `name`, `vet`, `date`, optional `holdUntil`, optional `instructions`, `createdAt`. `holdUntil` is the last day **through which milk is held** as supplied by a veterinarian. Blank means ask; an elapsed date means review, never an automatic safe status.
- `checks`: `id`, `date`, `container`, `water`, `promptly` (`yes`, `no`, `unsure`), `flagged`, `createdAt`. A flag means follow up, not a test result.
- `deliveries`: `id`, `date`, `litres`, `status` (`accepted`, `rejected`), optional `reason` (required on rejection), optional `collector`, `createdAt`.

## Decisions to validate with farmers

- Which rejection reasons appear on actual collection receipts? Do clerks distinguish spoilage, adulteration, contamination, antibiotic test, and other results?
- Are farmers able to enter treatment details accurately, or should a veterinarian or cooperative enter them?
- Is Kiswahili text sufficient, and which local languages or voice prompts are useful?
- What device and connectivity conditions are typical at the farm and collection point?
- How should a cow-level hold warning relate to milk from a shared container? Never imply a mixed container is cleared by an unrelated animal's record.

## Backlog, in order

1. Observe a collection workflow and refine categories using actual receipts.
2. Design informed consent, farmer and clerk roles, secure shared records, and retention rules.
3. Add verified collection test evidence and a correction history.
4. Pilot reminders over a channel farmers prefer, with an explicit opt-in and delivery cost model.
5. Evaluate impact against a baseline and comparison group, including false reassurance and unintended harm.

## Claims we will not make

The app cannot certify milk safety, replace a laboratory test, set a withdrawal period, diagnose mastitis, or establish a causal effect from simple before-and-after counts.


## Daily collection overview

The home screen derives daily actions from the local herd, treatment, preparation-check and delivery records. The latest same-day check is selected by recorded creation time. Current treatment holds and missing dates take priority over recording another delivery. These reminders are not milk-safety clearance.

The seven-day summary includes today and the six preceding calendar dates, using delivery dates rather than entry order. It excludes future results. Reasons are grouped only by case and whitespace, ranked by rejected litres, and shown as the top three with a link to all deliveries. All results remain user-entered, not independently verified collector or laboratory records. No currency losses, causal claims or diagnostic categories are inferred.


## Delivery history filtering

Start/end date boundaries are optional and inclusive. Result filtering supports all, accepted or rejected deliveries. History sorts by descending delivery date, then entry timestamp. The record count and litre totals refer to selected rows; lifetime dashboard totals and the seven-day overview retain their original scope. Clearing filters restores the complete history.

Applying/clearing filters does not reconstruct the delivery-entry form, overwrite stored records, or narrow CSV exports/backups. Filters last only in the current app session. A reversed range is rejected with a translated inline error and leaves the existing selection intact.

## Farmer dashboard

A My farm action in the top bar and a Home setup/edit card open the optional profile. The form and saved-details panel distinguish unsaved edits from committed details. All interface labels, help, privacy notes and errors are available in English/Kiswahili. The existing six-section phone navigation is preserved; My farm has a separate 44px touch control. Farm name and location personalize the dashboard; phone details appear only in the profile and private exports/backups.

Saving a profile preserves all four farm-record tables. Failed writes retain both previous records and the unfinished form. Profile edits use the existing page-memory draft behavior, including confirmed discard and before-unload protection. Full JSON backups include the profile; five CSV files include a separate profile file. A legacy backup without a profile replaces it with empty defaults after explicit confirmation; reset removes it with all farm records. None of these fields represent verified identity or an authenticated account.

## Device record management and reviewed restore

Data & privacy displays actual saved counts for animals, treatments, preparation checks and deliveries, plus whether farm details are present. Counts are withheld when storage is unreadable or stale. The farmer dashboard/profile and this management page remain device-local, with no admin login or verified roles.

Backup selection is read-only: the existing 2 MB/schema checks run before staging. The comparison shows current/incoming counts and profile presence without displaying personal or treatment text. A separate replacement button and confirmation are required. Replacement keeps only the incoming register, clears unfinished entries and does not merge. Canceling, choosing another file, leaving the management view or detecting storage changes invalidates pending reads/previews. Language changes preserve a valid preview.

All app writes use the loaded raw snapshot as a precondition immediately before storage writes. Device reset uses the same check even for damaged-data recovery, and a staged restore retains its original precondition. Snapshot conflicts pause saves without overwriting newer records. Complete export checks guard against exporting an unnoticed stale snapshot. These are optimistic checks, not an atomic cross-tab storage lock.

## Android/iPhone website installation

The owner selected website installation rather than app-store submission on 27 December 2026. The application remains one responsive PWA with eight views, adding a bilingual installation guide. A Home card and desktop/sidebar control open the guide. Android's optional prompt is offered only after the browser supplies an install event and the user explicitly taps; unsupported browsers receive manual instructions, while Home Screen mode reports that the app is already open as an app. Prompt acceptance is not treated as proof of completed installation until the browser reports it.

A stable relative manifest identity/scope, standalone launch, 192px/512px PNG fallbacks, padded maskable icon and Apple touch icon support phone installation. Allowlisted query routes launch the guide and collection/profile shortcuts. The offline shell includes these assets and the privacy page. Safe-area spacing preserves zoom and existing form targets; narrow/tablet navigation keeps accessible names. Installation events update only installation controls and never reconstruct an unfinished farm form.

No storage key/schema, farm record, backup safeguards, veterinary wording or cloud services changed. The guide explicitly asks farmers to back up before installing/changing browsers because installed and browser storage may be separate. See docs/PUBLISHING.md for platform references, current distribution scope and physical-device acceptance checks.
