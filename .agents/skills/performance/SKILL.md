---
name: performance
description: Measure, diagnose and optimize website loading speed, responsiveness and visual stability using Lighthouse, Core Web Vitals, browser traces and framework-specific techniques.
---
# Web Performance — OKKO
Use this skill before releasing any public-facing website or when a user asks about loading speed, slow UI, bundle size, PageSpeed or Core Web Vitals.
## Measure first
1. Establish a baseline on representative public routes, on mobile and desktop. Prefer a production-mode local build or an authenticated Vercel preview, not a development server. Test a cold cache and record browser, viewport, connection/throttling, URL and build identifier.
2. Use Chrome DevTools Lighthouse or the official Lighthouse CLI (https://github.com/GoogleChrome/lighthouse). Check existing project dependencies and tooling first. If Lighthouse is unavailable, install only an inspected, compatible version in the development environment or use available browser tooling. Never install globally or create a paid service unnecessarily.
3. Example with an existing compatible local CLI: `npx --no-install lighthouse http://localhost:3000 --only-categories=performance --output=json --output-path=./output/lighthouse/home-mobile.json`. Create output directory first. Repeat 3 times when practical and compare medians. Keep reports free of confidential data. Use the same settings for before/after comparison.
4. Distinguish lab metrics (Lighthouse LCP, CLS, TBT) from field metrics (CrUX/real-user INP and others). Never equate TBT to measured INP. Use field data when actually available. Target field p75 LCP <=2.5s, INP <=200ms and CLS <=0.1. A Lighthouse score is not a guarantee of field performance.
## Diagnose and improve
- Identify LCP element and its resource waterfall; optimize server response, responsive image sizing, modern formats and priority of genuine above-the-fold assets. Lazy load below-the-fold imagery; reserve dimensions.
- Reduce JavaScript shipped and main-thread work; use server components where appropriate, split interactive widgets, audit heavy dependencies and unnecessary hydration. Preserve existing authentication and integrations.
- Reduce layout shifts by reserving dimensions for images, embeds and dynamic content. Use carefully loaded fonts and compatible fallback metrics.
- For Next.js, inspect route build output, rendering and caching strategy, next/image and next/font where appropriate. Avoid changing cache semantics for authenticated or personalized data. Keep client/server boundaries intentional.
- Review third-party scripts, consent behavior, network requests and cache headers. Do not remove essential functionality or tracking without authorization.
- Keep animations inexpensive and respect reduced motion; avoid continuous animation or expensive filters unless justified by measurable results.
## Verify
Re-run identical audits and compare baseline and final values. Inspect visual quality at mobile and desktop; performance must not compromise accessibility or approved branding. Run build, lint and functional checks. Report measured results, remaining bottlenecks and any tooling blockers; do not invent scores. Record prioritized findings and recommend budgets from actual baseline. Use a Vercel preview for final verification, never production promotion without approval.
Sources: https://github.com/GoogleChrome/lighthouse ; https://web.dev/articles/vitals ; https://nextjs.org/docs/app/guides/production-checklist
