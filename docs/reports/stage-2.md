# Stage 2 — Control Center implementation report

Base: 620612fad5451641119e426f3804f7432ca39479. Branch: feature/stage-2-control-center. Allowed: src/features/admin, relevant shared route/UI/styles/i18n, domain/demo, tests, CI and docs. Non-goals: actual device connections, remote network tests, executable scripts, marketing publication, production security, billing or backend. Acceptance: O01–O03, F01–F04 regressions.

Implemented: customer/project CRUD and soft archive, explicit fixture owner assignment, fixed sandbox registry with authorization and revision, device inventory with status and health, fixed QA profile catalog, queue with manual deterministic transitions and report, fail/retry/cancel, global stop/resume, internal QA cost summary, scoped audit/permissions. No external actions, no arbitrary URLs or scripts. Synthetic jobs separate from marketing dataset and charges. IndexedDB v1 domain migration preserves existing records and adds v2 control model.

Testing: CI pending. No claim of pass until actual evidence. No deployment. Future stages retain planned shells. Rollback: revert merge commit or close PR; browser-local v2 state migration is forward-only (export demo data before rollback or reset browser-local demo database).
