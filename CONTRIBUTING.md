# Contributing

This is an early field prototype. Small changes with a clear farmer benefit are welcome.

1. Write down the farmer or collection point problem and the exact words people use. Remove names and phone numbers from public issues and screenshots.
2. Keep each change focused. For a new field, update `PRODUCT.md`, the English and Kiswahili labels, CSV export, and relevant validation.
3. Run `node scripts/security-check.mjs`, then `node --test tests/*.test.mjs`, serve the app locally, and check the workflow at phone width.
4. Include what changed, how you tested it, and what still needs field validation in the pull request.

Treat any suggestion about medicine or withdrawal as a veterinary decision. The software may record and remind; it must not generate a universal clearance date.


For a browser without device emulation, open `tests/mobile-preview.html` on the local server to inspect the app in 320px and 390px frames. Verify both English and Kiswahili navigation, form labels, touch controls and horizontal overflow. The frames use the browser's existing app records; use a separate test browser for any submissions. This helper is a layout preview, not a device or assistive-technology certification.



## Source and release safety

Keep API tokens, private keys, environment files and actual farm backups/CSV exports outside version control. The exposure check reports only locations and types; never paste secret values into logs or issues. A passed check is not proof that no secret exists. Review new runtime dependencies, browser imports and workflow actions; keep action references pinned to verified full commits. Preserve copyright and separate photo-licence notices.

The production Pages build excludes tests, scripts and documentation. Run the phone-preview helper locally; do not add test records to a farmer's production browser. The private-source migration is a plan only, and this public repository must never receive confidential future server code or credentials.
