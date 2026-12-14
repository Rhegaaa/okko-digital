---
name: okko-privacy-cookies
description: Audit privacy, personal data handling, cookie consent, analytics, tracking scripts and legal information for French/EU websites using current CNIL guidance and actual observed behavior.
---
# Privacy and cookies by design (France/EU)
Reference current official guidance at https://www.cnil.fr/fr/technologies/guide-rgpd-du-developpeur, https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ, https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/comment-mettre-mon-site-web-en-conformite and https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles. Verify current rules at implementation time; do not assert legal certification.
## Inventory actual behavior first
- Inspect code, tag managers, network requests, cookies, local/session storage, pixels, embeds, third-party SDKs and server-side tracking in a fresh browser session. List purpose, provider, data, lifetime, recipients and whether consent is required or exemption justified.
- Map personal data including contact requests, logs, account/customer records if present; determine purpose, proposed legal basis, minimization, recipients/processors, transfers, retention and rights handling. Confirm factual legal/contract details with the owner when unavailable; never invent identity, address, registration, processor agreement, location or retention periods.
## Consent implementation
- If only exempt/strictly necessary trackers exist, do not add a pointless opt-in banner; provide appropriate information. Verify exemption conditions for audience measurement, not merely the vendor's marketing.
- When non-exempt trackers exist, block storage/access and associated tracking requests until valid affirmative consent for the corresponding purpose. Avoid preloading third-party embeds or tag managers that violate this rule. Consent Mode alone is not evidence of compliance; inspect actual requests and settings.
- Present accept and refuse with equivalent ease and prominence; allow granular preferences, no preselected optional purposes or coercion. No consent by scrolling or inactivity. Provide accessible permanent cookie settings link; withdrawal must be as easy as acceptance and prevent subsequent optional tracking. Record choice/version and retention proportionately; re-request when materially changed or required.
- Do not use a paid CMP unless separately approved. Use an appropriately maintained implementation with documented limitations; preserve existing legitimate analytics when consent permits.
## Notices and rights
- Review actual legal notices, privacy and cookie policy, form-level information, contact/right exercise routes and any commercial terms applicable to the real business. Explain purposes, legal basis, recipients, retention, rights and CNIL complaint option as relevant. Do not make consent mandatory for a contact request when another appropriate basis applies; separate optional marketing consent.
- Preserve evidence of choices without excessive personal tracking. Provide owner checklist for processor agreements, international transfers, retention, rights requests and incident process. Check cross-border requirements separately if relevant.
## Browser acceptance tests
Use fresh isolated browser contexts to verify first load/no choice, reject all, accept all, granular consent, reload persistence, withdrawal, mobile and keyboard operation. Compare observed requests/storage per state and check essential login/contact functions still work after refusal. Use synthetic data; don't submit real customer information or trigger real transactions.
Deliver a tracker inventory, data map, pages/forms reviewed, test evidence, residual legal questions and owner actions. Do not label site fully RGPD compliant on the basis of code alone.
