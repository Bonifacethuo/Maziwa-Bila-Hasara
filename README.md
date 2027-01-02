# Maziwa Bila Hasara | Offline Dairy Farm Management PWA

## Milk collection tracking and herd records for Kenyan dairy farmers

**Every litre matters.** Maziwa Bila Hasara is an offline-first dairy farm management app for smallholder farmers in Kenya. This JavaScript Progressive Web App (PWA) brings together livestock record keeping, treatment reminders and milk collection tracking in English and Kiswahili. Install it from the website on Android or iPhone, or use it on desktop to record your herd, veterinarian-supplied instructions, preparation checks and actual collection results.

[Open the live app](https://bonifacethuo.github.io/Maziwa-Bila-Hasara/) · [Install on your phone](https://bonifacethuo.github.io/Maziwa-Bila-Hasara/?view=install) · [Publishing guide](docs/PUBLISHING.md) · [Privacy](https://bonifacethuo.github.io/Maziwa-Bila-Hasara/privacy.html) · [Contact Boniface Thuo](#contact-boniface-thuo)

| Project | Current delivery |
| --- | --- |
| Product | Dairy farm records, milk collection tracking and treatment reminders |
| Platform | Progressive Web App (PWA), installed directly from the website |
| Languages | English and Kiswahili |
| Hosting | Public GitHub repository and GitHub Pages |
| Data | Validated local records; private JSON/CSV exports; no cloud account |
| Stage | Working field prototype; real-device acceptance checks documented below |

## The farmer problem

Avoidable milk rejection can cost a farmer income without leaving a useful record of the collector's reason. Maziwa Bila Hasara brings the daily routine together: know the animal, record the vet's instructions, prepare for collection and record what the collector actually decided.

The app does not test milk, prescribe treatment, calculate withdrawal periods or certify safety. An elapsed vet-supplied hold date still requires review with the collector. No reduction in rejection rates or increase in income is claimed without field evidence.

## Dairy herd management and milk collection features

| Workflow | Implemented behavior |
| --- | --- |
| Farm dashboard | Save optional farmer/farm details and see actual herd and collection summaries |
| Herd register | Add animal names/tags and notes; linked treatment records prevent accidental deletion |
| Treatment log | Record provider, medicine, exact instructions and optional vet-supplied hold-through date |
| Before collection | Complete a three-question preparation check with follow-up reminders |
| Milk deliveries | Record accepted/rejected litres and the collector's reason; filter history by dates/result |
| Daily overview | See today's next action, seven-day rejected-litre reasons and recent deliveries ordered by actual collection date, derived only from saved records |
| Unfinished work | Resume entries after changing views or language while the page remains open |
| Data management | Review saved counts; validate, preview and confirm a JSON restore; export five CSV files |
| Phone installation | Android browser installation, iPhone Safari guidance, mobile icons and offline app files |

## Install on Android or iPhone

Open the [installation guide](https://bonifacethuo.github.io/Maziwa-Bila-Hasara/?view=install) online first.

- **Android, Chrome:** tap Install Maziwa when offered, or use the browser menu → Install app / Add to Home screen.
- **iPhone, Safari:** open Share → Add to Home Screen. Enable Open as Web App if shown, then tap Add.
- Launch Maziwa from the Home Screen. Offline use is available after the app files have been cached successfully.

**Back up first:** browser and installed-app storage can be separate. Download a complete JSON backup before installing, changing browsers or moving phones, and restore it in Data & privacy if records do not appear. Records do not sync automatically. Save unfinished forms before closing or reloading.

Website installation does not require an App Store or Google Play account. This repository does not contain signed APK/IPA packages or claim store approval. See the [release and device-check guide](docs/PUBLISHING.md).

## Design and accessibility

Forest-green navigation, cream surfaces, warm-gold actions and consistent line icons carry across the dashboard, forms and installation screens. Phone layouts preserve zoom, use comfortable touch controls and allow space for screen edges and the home indicator.

The three-slide farming gallery uses real, licensed Kenyan dairy photographs, with photographer and licence links on every slide. It advances gently every eight seconds and offers manual controls and pause/play. Hover, focus, hidden tabs and reduced-motion preferences suspend rotation. Responsive WebP sizes are self-hosted and cached for offline use; [image credits and licences](assets/README.md) are separate from the MIT code licence. A bilingual “Happy and blessed 2027” welcome and small decorative Christmas tree appear from 24 December 2026 through January 2027, using Kenya’s date; the usual welcome returns automatically on 1 February.

## Run and verify locally

The browser app has no runtime dependencies or build step. Use Node.js 24 for tests and Python 3 for a local server:

```bash
git clone https://github.com/Bonifacethuo/Maziwa-Bila-Hasara.git
cd Maziwa-Bila-Hasara
python3 -m http.server 8000
```

Open `http://localhost:8000/`. In another terminal:

```bash
node scripts/security-check.mjs
node --test tests/*.test.mjs
node --check app.js
node --check domain.js
node --check backup.js
node --check carousel.js
node --check gallery.js
node --check accessibility.js
node --check drafts.js
node --check install.js
node --check sw.js
node --check scripts/security-check.mjs
```

Open `tests/mobile-preview.html` on that server for 320px/390px layout frames. Use synthetic records in an isolated test browser for write/restore/delete tests. Viewport checks do not replace Android/iPhone Home Screen testing. Optional icon regeneration uses `python3 scripts/generate-icons.py` with Pillow installed.

## Architecture

| Files | Responsibility |
| --- | --- |
| `app.js`, `index.html`, `styles.css` | Bilingual views, forms and responsive interface |
| `domain.js` | Record validation, summaries, CSV safety and guarded storage writes |
| `backup.js`, `drafts.js` | Reviewed restore and temporary form preservation |
| `install.js`, `manifest.webmanifest` | Capability-based install controls and safe app shortcuts |
| `carousel.js`, `accessibility.js` | Gallery lifecycle, labels and navigation focus |
| `sw.js`, `assets/` | Project-scoped offline shell, images and mobile icons |
| `tests/` | Dependency-free Node regression tests and phone layout helper |

## Security, privacy and limits

Records remain in browser/app local storage and are **not encrypted**. Anyone using the same browser profile may read them. Keep a device screen lock and private backups. The app has no server-side login, admin roles, collector verification, automatic messaging, laboratory integration or analytics.

Implemented safeguards include a restrictive Content Security Policy, escaped text, spreadsheet formula protection, bounded 2 MB backups, schema/reference validation, failed-write retention, stale-tab checks and confirmed deletion/restoration. Snapshot checks are optimistic; use one editing tab at a time. Older v1 backups remain compatible. See [SECURITY.md](SECURITY.md), [privacy](privacy.html) and [product scope](PRODUCT.md).

The owner has selected a [private-source migration plan](docs/PRIVATE_SOURCE_PLAN.md) that preserves the current live app. The repository remains public and MIT-licensed today. Public browser code can be copied; source privacy requires a separate hosting/development boundary, and future confidential logic belongs on a server.

A local/CI exposure guard checks common credential and private-export patterns without printing matched values. Workflow actions use verified commit pins and do not retain checkout credentials. Development tools, tests and documentation are excluded from the Pages website build, while remaining visible in this public repository. CODEOWNERS requests reviews; repository rules must enforce them.

GitHub Actions may be blocked by the owner's account billing even when Pages deployment succeeds. Run checks locally and distinguish an infrastructure block from a test failure. An existing app tab keeps its cached release until all app tabs are closed and reopened after saving work.

## Agritech, farm software and PWA development

This public agritech project demonstrates offline-first agricultural software, responsive Progressive Web App development, bilingual user experience, local data validation, accessible forms and tested backup workflows. Clients and collaborators can explore the live dairy farming app, review the JavaScript source or discuss custom farm management software and cooperative record systems. Shared accounts and verified collection integrations remain future work.

[Boniface Thuo on GitHub](https://github.com/Bonifacethuo) · [Report a non-sensitive issue](https://github.com/Bonifacethuo/Maziwa-Bila-Hasara/issues) · [Contributing](CONTRIBUTING.md) · [Progress log](docs/PROGRESS.md) · [Private-source hosting plan](docs/PRIVATE_SOURCE_PLAN.md)

Never include farmer contact details, treatment records or private backups in public issues.

## Contact Boniface Thuo

For project enquiries, agritech collaboration, dairy farm software or custom offline-first web app development:

- **Email:** [bonithuo@gmail.com](mailto:bonithuo@gmail.com)
- **Phone:** [+254705719068](tel:+254705719068)
- **GitHub:** [Bonifacethuo](https://github.com/Bonifacethuo)

Please contact me directly to discuss your requirements. Use the public issue tracker for non-sensitive bugs and feature suggestions.

## Licence

Application code: [MIT](LICENSE). Photography has its [own attribution and licence](assets/README.md). No affiliation with or endorsement by the people, photographer or organisations depicted is implied.

