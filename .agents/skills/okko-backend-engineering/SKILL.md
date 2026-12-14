---
name: okko-backend-engineering
description: Design, audit and implement reliable Next.js backends, APIs, forms, authentication integrations, email and webhooks with validation, failure handling and regression tests.
---
# Backend engineering
Apply to existing Next.js/React/Prisma application. Inspect actual code and versions before changing anything.
## Inventory and architecture
- Map public pages, route handlers, server actions, middleware/proxy, authentication, admin features, database, storage, email and payment integrations actually used. Do not infer use from dependencies alone.
- Trace each flow from UI to server to storage/provider; document authorization, validation, side effects, failure paths and dependencies. Keep server-only modules and secrets out of client bundles.
- Preserve API contracts, existing URLs, users and business workflows. Do not introduce a database, account system, payment or external service merely because a redesign is requested.
## Implementation
- Validate and normalize all external inputs on server, using existing compatible schema validation; bound lengths, payloads and pagination. Return safe, consistent errors and appropriate HTTP statuses.
- Enforce authorization on every protected server operation; do not rely on hidden buttons or middleware alone. Use existing established auth libraries, never custom cryptography.
- For contact forms: verify delivery destination and configuration without exposing credentials. Provide accessible validation, pending, success and error states. Apply anti-spam and rate limiting on the server. Never claim success if delivery/persistence failed. Avoid silently creating a marketing opt-in.
- For email, storage, payment and webhook integrations that actually exist: use documented provider APIs; verify signatures on raw request body where required, use idempotency/replay protection and bounded retry for transient failures. Use sandbox or mocks, not real customer transactions. No new paid service without approval.
- Set sensible timeouts, handle provider and database errors, avoid logging form content, tokens or secrets. Use structured redacted logs and correlation IDs where appropriate. Avoid leaking stack traces in public errors.
- Test happy path, invalid input, unauthorized access, duplicate submissions, timeouts and provider failures with test data. Use existing test framework or minimal compatible test harness.
## Deliver
Record endpoints, data flow, configuration variable names (never values), verification commands, failures and remaining operational requirements. Coordinate with okko-app-security, okko-data-reliability and okko-privacy-cookies before release.
