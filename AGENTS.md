# OKKO Digital — repository instructions

This is an existing Next.js website with backend features. Inspect actual repository and deployment configuration before edits. Preserve working integrations, indexed URLs and user data. The redesign branch is refonte/okko-brand-2026. Preserve main and production until explicit approval.

## Installed project skills

The following are checked into .agents/skills/ and must be read when relevant:
- okko-brand-identity: approved brand, palette, typography and French commercial positioning. The approved brand overrides generic visual suggestions.
- okko-premium-web-design: distinctive design workflow and browser review.
- okko-web-quality: SEO, accessibility, security, performance and safe preview deployment.
- frontend-design: distinctive visual direction and aesthetics, upstream Anthropic.
- frontend-app-builder: official OpenAI concept design, faithful implementation and browser verification.
- imagegen: official OpenAI visual asset generation. Use built-in image generation where available; do not activate API fallback or incur separate charges without explicit user authorization. If a bundled copy is also available, use one copy.
- playwright: official browser testing adapted for repository-scoped wrapper paths. Prefer the connected browser if available; check Node/npm, package and browser availability before running.
- web-design-guidelines: Vercel interface and accessibility review.
- seo-audit: upstream technical and content SEO audit, including bundled references. Related optional skills/services may not be installed; do not invent findings or authorize paid services.
- performance: OKKO Lighthouse and Core Web Vitals workflow.
- vercel-deploy: adapted Vercel preview deployment workflow. Only the authenticated existing project; no unauthenticated claimable deployment service.

- okko-backend-engineering: architecture, server-side validation, APIs, integrations, failure handling and regression tests.
- okko-app-security: risk-based OWASP ASVS security review, authorization, sessions, dependencies, secrets and defensive testing.
- okko-data-reliability: Prisma/database and storage integrity, isolation, migration safety, backups and recovery.
- okko-privacy-cookies: CNIL/RGPD privacy-by-design, tracker inventory, consent behavior, legal information and data lifecycle.

## Required delivery workflow

1. Inspect existing repository, routes, brand assets, integrations and Vercel project. Identify actual baseline and risks. Read all four backend/security/data/privacy skills up front; inventory real data flows, tracking, auth, database and third parties before design or implementation.
2. Read OKKO brand identity, frontend-design and frontend-app-builder. Create a coherent design concept; use imagegen if relevant and available. Preserve the approved logo.
3. Build the redesign in this branch, with concrete French copy about customer problems and four expertises. Preserve backend features, existing content that is still useful, and URLs or deliberate redirects.
4. Use playwright or available authenticated browser to inspect actual screenshots at mobile/tablet/desktop widths. Use web-design-guidelines to find and fix UX/accessibility issues. Review against the approved design.
5. Apply seo-audit and performance; run project lint, build, type and functional checks. Record actual measured results. Never claim checks ran if they could not run.
6. Complete backend, security, data reliability and privacy verification: server/API authorization and validation, form and failure-path tests, dependency and secret review, security headers, isolation of test and production data, and cookie consent network/storage checks where applicable. Record actual tests, prioritized risks, confirmed vs unverified controls, retention and legal details needing owner confirmation. Never claim security certification or full legal compliance based on a code review alone. Critical unresolved defects block a release recommendation.
7. Use vercel-deploy for an authenticated preview only after verifying preview data isolation and lack of destructive build side effects. Provide preview URL, test results, screenshots and known blockers. No production promotion until explicit user approval.

Do not expose or commit secrets, change billing, silently remove working integrations, or execute untrusted remote scripts. Skills are guidance and supporting files, not proof that host tools or dependencies are installed. Check runtime availability; report blockers, use safe alternatives where possible.
