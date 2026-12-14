---
name: okko-data-reliability
description: Audit and improve Prisma schemas, database access, storage, backups, migrations, data isolation, retention, integrity and operational recoverability without risking production data.
---
# Data engineering and reliability
- Inventory actual databases, Prisma schema, migrations, storage providers, access roles, environments, personal data and data flows. Distinguish dependencies from services in use. Document table/field purposes, source, destination and ownership without exposing real records.
- Enforce least privilege for application and administrative accounts; use parameterized ORM access, ownership filters, constraints, transactions and idempotency for critical operations. If multi-tenant, verify isolation on reads, writes, exports and background jobs.
- Prefer minimum needed data and retention. Keep credentials and sensitive fields out of logs, URLs, analytics and client responses. Confirm provider encryption in transit/at rest and region/access controls based on evidence; do not claim guarantees not verified.
- Keep production and preview databases/storage isolated; use fixtures or sanitized datasets. Before any preview build, inspect scripts for migrations, seed jobs or side effects. Never connect destructive tests to production.
- Review migration history, indexes, query performance and connection pooling for the actual serverless/database setup. For schema changes, plan compatible rollout, backfill, verification and rollback; test against a disposable environment. Do not reset databases or execute production migrations without separate explicit approval.
- Document backup ownership, actual frequency, retention, restore procedure, recovery objectives and provider limitations. Test restoration only in isolated environment with approved data; distinguish configured backup from verified restore. No new paid infrastructure without approval.
- Review data deletion/export rights support, lifecycle, backups and legal hold exceptions with privacy skill. Do not delete real customer data without authorization. Verify that retention enforcement covers copies, provider storage and logs where applicable.
- Deliver a data flow map, evidence of integrity/access tests, migration and recovery recommendations, open risks and operational runbook. Do not claim backups, encryption or recovery tests exist if not verified.
