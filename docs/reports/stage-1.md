# Stage 1 — Foundation implementation report

Base: c41abac914b3f9687d235e4001dc092f5c0e4108. Branch: feature/stage-1-foundation. Scope: package/config, src/app, src/components, src/domain, src/demo, src/i18n, src/styles, tests, CI and docs. Non-goals: full feature screens, actual auth/backend, integrations, publishing, devices and payments.

Implemented: shared App Router shell, nine personas, workspace/tenant/project selection, responsive navigation, seven locale dictionaries, light/dark/system, deterministic fixtures, Zod contracts, async scoped adapter, IndexedDB transactional state, revision validation, cross-tab invalidation, sample project rename, charts/table/forms/status/dialog, reset/export and planned route states. Unit/browser test sources and CI recipe provided. Demo policies are not a production security boundary.

## Evidence
Local Node v22.16.0 and npm 10.9.2 available; pnpm unavailable; registry and git DNS failed. GitHub Actions run 49862118192, code SHA 06cb909251acd042859c94b76e66d24f327f6163: dependency install passed (bootstrap), lint passed with two anonymous default export warnings, typecheck passed, 6/6 unit tests passed, production build passed. Playwright browser installation failed: ubuntu-latest resolved to Ubuntu 26.04, unsupported by Playwright 1.55. Browser tests skipped. Artifact 17029103573 contains generated lockfile. CI corrected to Ubuntu 24.04; config lint warnings corrected. A temporary branch-only push step commits only the generated lockfile, without force; remove write permission after lockfile exists. New checks pending. F01 partially verified; F02–F04 browser evidence pending. No screenshots yet.

Do not merge until gates pass. No deployment requested or performed. Planned route shells are intentionally nonfunctional. Future domain/asset operations belong to later stages. Rollback: leave main unchanged and close PR, or revert stage commit(s) after merge. No external service changes.


Lockfile committed by the restricted one-time CI step at 23aec8766e074849cba00eb75e82c479d590ef47; bootstrap write permission removed and frozen install made mandatory. Added stale-reset revision protection, a typed adapter interface, agency scope browser coverage and screenshot attachments. Final verification pending.
