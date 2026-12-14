---
name: vercel-deploy
description: Deploy OKKO and client websites to the correct authenticated Vercel project as preview, inspect deployment status and build logs, and verify readiness for an approved release.
---
# Vercel Deploy — OKKO repository adaptation
Adapted from openai/skills, skills/.curated/vercel-deploy. Original license is included. This project forbids the upstream claimable unauthenticated deployment fallback to avoid sending source outside the existing authenticated project.
1. Read AGENTS.md. Verify Git branch, project ID, team and existing domains using the authenticated Vercel connector or CLI. Do not expose environment variables, change production settings, billing, or domains.
2. Run the existing project build/lint/typechecks. Ensure no secrets or untracked confidential files are included. Use the existing Git-linked preview flow if present; otherwise, use authenticated Vercel CLI (`vercel deploy`, never `--prod`) only after checking correct project link and branch.
3. If missing authentication, use the authorized connector or report the blocker. Do not upload archives to unauthenticated claimable endpoints or create a new project silently.
4. Check deployment status and inspect build/runtime logs. Give the preview URL and evidence of readiness. Coordinate browser review with playwright and performance. If preview protection applies, use the authenticated browser. Never bypass access controls.
5. Promote only after explicit user approval of the preview and a rollback plan. Record which previous production deployment can be restored.
Source: https://github.com/openai/skills/tree/main/skills/.curated/vercel-deploy
