---
name: okko-web-quality
description: Audit SEO, accessibility, performance, security and deployment readiness for business websites; verify with browser and project tooling before launch.
---
# Website quality and release
- Inventory URLs, sitemap, robots, canonicals, titles, descriptions, structured data and existing search visibility. Preserve indexed pages or implement 301 redirects; avoid indexable duplicate preview environments.
- Give each service a useful landing page with unique text and clear intent, semantic H1/H2, internal links, accurate Organization/LocalBusiness structured data when applicable, genuine local coverage and no invented reviews. No guarantees of Google or AI rankings.
- Check keyboard navigation, focus, contrast, zoom, accessible names, error messages, reduced motion and responsive layout. Use automated tools where available and supplement with manual checks.
- Measure Lighthouse/Core Web Vitals where available; optimize images, fonts, bundles and third-party scripts. Report measured results, not estimates as measurements.
- Preserve authentication, admin features, APIs, database and email/payment integrations. Never disclose or commit secrets. Validate inputs and protect contact forms from abuse; keep secrets server-side. Do not run destructive migrations or real payment/email tests.
- Run lint, typecheck, build and appropriate tests; use browser screenshot and flow testing. Record actual commands and outcomes. Separate preexisting failures from new regressions.
- Deploy to the existing Vercel project as preview only, checking repository, environment and branch association. Do not alter production domain, environment variables, billing or promote to production without explicit approval. Avoid uploading source to unverified external deployment services.
