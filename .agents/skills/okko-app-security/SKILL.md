---
name: okko-app-security
description: Perform defensive security review, threat modeling, dependency and secret checks, authorization and session hardening, and safe application security verification before preview or production release.
---
# Application security — defensive verification
Use OWASP ASVS 5.0 as a risk-based reference, not a certification claim: https://owasp.org/projects/ASVS and https://asvs.owasp.org/.
## Scope and threat model
- Inventory real attack surfaces and trust boundaries, public APIs, admin paths, authentication, forms, file uploads, external services and dependencies. Classify data and privileges.
- Inspect existing Next.js, Auth.js, Prisma and other actual versions/configuration. Follow official docs applicable to installed versions. Separate inherited risks from redesign regressions.
## Required controls
- Validate untrusted input at the server boundary; prevent injection through parameterized queries, safe rendering and output encoding. Review raw HTML, raw SQL, redirects, file paths and URLs supplied by users. Prevent SSRF and unsafe file uploads where relevant.
- Enforce least privilege and server-side object-level authorization; test anonymous, low-privilege and appropriate admin access. Verify session expiration/revocation, login throttling, password storage and reset flows if present. Use established auth libraries; secure session cookies with appropriate HttpOnly, Secure and SameSite settings; account for legitimate OAuth and cross-site flows.
- Review CSRF protection for state-changing endpoints, CORS allowlists, origin checks, rate limits and abuse prevention. Do not use wildcard origins with credentials. Choose durable rate limits appropriate for serverless deployments, not only process-local counters.
- Review HTTPS, security headers (CSP, frame-ancestors, nosniff, Referrer-Policy, appropriate Permissions-Policy and HSTS after HTTPS readiness). Test compatibility, especially auth, embeds, analytics and payments. Prefer CSP report-only during iteration rather than breaking existing features; never weaken policies indiscriminately.
- Check secrets and accidental client exposure, environment separation, repository history if authorized and feasible, logs, source maps and error responses. Report suspected secrets without printing their values. Coordinate rotation with owner; do not change production credentials unilaterally.
- Audit dependencies and lockfile using available ecosystem tools and advisories. Triage reachable issues, test compatible patches; no blind force upgrades. Document severity, evidence, fixes and residual risk.
## Verification boundaries
Run static analysis, tests and safe negative tests against local/test/authorized preview environments using synthetic data. No destructive tests, uncontrolled load, credential guessing, external target probing, production scans or real transaction tests. Do not bypass preview authentication. Record actually executed tests; do not claim penetration testing, certification or absolute security. Critical unresolved defects block a release recommendation; provide prioritized remediation and clear limitations.
