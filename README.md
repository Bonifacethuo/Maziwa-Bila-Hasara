# Maziwa Bila Hasara

**Every litre matters.** A smallholder dairy prototype for recording treatments, preparing for milk collection, and learning from collection results. Designed in a Kenyan context with English and Kiswahili interface text.

## The one problem

Avoidable milk rejection at collection costs farmers income and can obscure the cause of a failed delivery. This prototype helps a farmer keep a simple treatment record, review handling steps before travelling, and record the collector's actual result. It does **not** test milk, diagnose disease, prescribe treatment, or certify that milk is safe. Follow the veterinarian's instructions and the collection point's testing procedure.

## What works in v0.2

- Register animals with names or tags.
- Record a treatment, animal health provider, date, exact instructions, and an optional **vet supplied** hold-through date. Missing dates prompt a vet check; dates that have passed never automatically clear milk for sale.
- Run a three-question precollection checklist for container, cleaning water, and prompt cooling or delivery. A concern produces a follow-up warning.
- Record accepted or rejected litres and a reason supplied by the collector. A rejected result requires a reason.
- See totals and recent results. Export five separate CSV files (profile, animals, treatments, checks and deliveries), with spreadsheet formula injection protection.
- Use the interface in English or Kiswahili. Installable service worker caches the app shell for offline use after the first load.

## Design refresh

The dashboard uses a three-image gallery: an authentic Kenyan dairy photograph and two clearly labelled AI-created illustrations of young adult farmers, forest-green navigation, cream surfaces, warm gold actions, and a consistent SVG icon set. Forms, record lists, and phone navigation share the same visual system. All new interface text is available in English and Kiswahili. All three images are stored with the app for offline use. The gallery has pause/play, manual selectors, keyboard navigation, an eight-second automatic rotation, and hover/focus/hidden-tab/reduced-motion safeguards; see [photo attribution](assets/README.md) for its separate CC BY-SA 4.0 license.

## Security and recovery updates

- A restrictive Content Security Policy blocks external scripts, embedded objects, and form submissions. User text is escaped before display; CSV exports neutralize formula prefixes.
- Saved records and imported backups pass schema, length, date, unique-ID, linked-animal, and quantity checks. JSON backups have a 2 MB limit. Restore previews the record count and requires confirmation before replacement.
- Failed saves keep the form and previously committed register intact. Damaged records pause saving and offer a raw recovery download. Changes in another tab require a reload before further saves.
- Data & privacy offers a complete JSON backup, restoration, and confirmed device-record deletion. Backups and browser records are **not encrypted**. Use a device screen lock; avoid shared browser profiles. Deleting app records does not remove previously downloaded files.
- Offline caches contain only this app's known assets. Cleanup preserves unrelated app caches. Existing open tabs keep their release; close and reopen all app tabs to apply an offline update.

These are safeguards for a local prototype, not server-side authentication or authorization. See [SECURITY.md](SECURITY.md) for limitations and reporting.

## Run locally

This version has no external dependencies or account setup. Serve it over HTTP (service workers do not run from `file://`):

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Run the domain tests with:

```bash
node --test tests/*.test.mjs
```

## Data and pilot limits

All records currently live in **this browser's local storage**. Farmers and collection clerks on different devices cannot see each other's entries. Data can disappear if the browser is cleared or a device is lost. Download the complete JSON backup regularly; JSON and CSV files contain potentially sensitive farm and treatment information. There is no server, login, automatic SMS/WhatsApp, veterinarian verification, laboratory integration, or production-grade consent and access controls yet. Do not use this prototype as a collection point's official record.

The "offline ready" interface refers to the cached app shell after its first successful load. The system cannot guarantee offline availability on a browser that blocks service workers or clears its cache.

## Pilot learning plan

1. Interview farmers, collection clerks, and veterinarians about the actual rejection categories, language, phone access, and who should enter each record.
2. Obtain a willing collection point's baseline **accepted/rejected litres and reasons** before using the tool.
3. Test the workflow with consent. Compare rejection rate and rejected litres over time, while recording seasonality and changes in testing. Never claim the app caused a reduction without a credible comparison.
4. Build shared accounts, audit logs, verified test results, and privacy controls before a multi-device field deployment.

Research and context: [ILRI on smallholder milk quality practices](https://www.ilri.org/knowledge/publications/milk-quality-and-hygiene-knowledge-attitudes-and-practices-smallholder-dairy), [ILRI MaziwaPlus](https://www.ilri.org/research/projects/maziwaplus-reducing-mastitis-incidence-and-improving-antibiotic-stewardship), and [World Bank on Kenyan dairy traceability](https://blogs.worldbank.org/en/impactevaluations/let-the-cream-rise-to-the-top--digital-traceability-and-quality-). The concept is independently implemented; these sources are context, not an endorsement or partnership.

## Extend it every day

See [PRODUCT.md](PRODUCT.md) for scope, data fields, and the next decisions. Add field observations as a dated note under `research/`, then open a small issue or pull request with the exact change and how to verify it. Keep farmer language simple, protect personal and treatment data, and maintain the distinction between reminders and laboratory tests.

## License

MIT, see [LICENSE](LICENSE). This license covers the code and design in this repository. It does not grant permission to use third-party names or marks.



## Daily collection guidance

The home page now highlights the next useful farm action, today's preparation status and collection-result count. A seven-day summary shows accepted/rejected litres and the leading entered rejection reasons, with honest empty states and direct access to delivery records. These are read-only views over existing local data; no account or migration is needed.


## Keyboard and phone access

Navigation moves keyboard focus to the new page heading. Form labels are explicitly linked, with help text exposed separately. Phone navigation uses concise bilingual labels while retaining full screen-reader names; main navigation and carousel controls have larger touch targets. Contributors can inspect 320px and 390px layouts using `tests/mobile-preview.html` on the same server.


## Find collection results

On Milk deliveries, filter history by optional inclusive date boundaries and accepted/rejected result. The selected-record count and litre totals update with the list. Clear filters to restore all records. Applying filters keeps an unfinished delivery-entry form intact; CSV exports and JSON backups still include all records.

## Continue unfinished entries

Animal, treatment, preparation-check and delivery entries stay in page memory when you change sections or switch English/Kiswahili. Home shows a bilingual resume panel, using the existing credited Kenyan photograph, with a button for each unfinished entry. An entry is cleared only after a successful save or confirmed discard; failed saves retain it. Successful backup restoration and device-record reset clear all unfinished entries to avoid mixing them with replaced records.

Unfinished entries are not saved farm records and are not included in exports or backups. They last only while this page stays open. Save before closing or reloading; supported browsers warn when leaving with unfinished work. No additional browser storage or external service is used.

## Farmer dashboard and profile

Open **My farm** in the top bar, or **Set up my farm** on Home, to record the farmer name, farm name, optional phone number, county, town/village and usual collection point. All fields are optional. Save to update the dashboard and the saved-details panel; unsaved edits remain separate and survive section/language changes while the page is open. Home shows the saved farm name and location, keeping the phone number in the profile view.

Details are stored in the same validated local register as farm records, not published to GitHub or sent to collectors. JSON backups include the profile; CSV export adds a separate profile file with the existing formula-injection protection. Existing v1 records load without a migration write. Restoring an older backup without a profile leaves profile details blank, as explained before confirmation. Device-record deletion includes the profile.

Personal details and backups are not encrypted. Anyone using this browser can read them. Use a device screen lock and keep backups private. There is no login, account verification or shared farmer directory.

## Review and protect device records

Data & privacy now shows actual saved profile/record counts. Choose a JSON backup to validate it and compare its counts with this device before choosing **Replace records with this backup** and confirming. Selecting a file or canceling the preview does not replace records. Navigating away cancels a pending restore. Older v1 backups remain supported, including empty farm-profile defaults.

Stale-tab snapshot checks now protect device deletion and staged restores as well as ordinary saves. If another tab changes records, review the latest register after reloading; a stale preview cannot overwrite it. Failed writes keep the previous records. Recovery export/reset remains available for a matching damaged snapshot. Backups and CSV exports also check for stale state.

This is a device-local farmer dashboard and data-management page. It has no server-side admin accounts or role-based access control. Keep backups private and use one editing tab at a time.
