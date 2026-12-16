# Stage 1 — Foundation implementation report

Base: c41abac914b3f9687d235e4001dc092f5c0e4108. Branch: feature/stage-1-foundation. Scope: package/config, src/app, src/components, src/domain, src/demo, src/i18n, src/styles, tests, CI and docs. Non-goals: full feature screens, actual auth/backend, integrations, publishing, devices and payments.

Implemented: shared App Router shell, nine personas, workspace/tenant/project selection, responsive navigation, seven locale dictionaries, light/dark/system, deterministic fixtures, Zod contracts, async scoped adapter, IndexedDB transactional state, revision validation, cross-tab invalidation, sample project rename, charts/table/forms/status/dialog, reset/export and planned route states. Unit/browser test sources and CI recipe provided. Demo policies are not a production security boundary.

Evidence at authoring: local Node v22.16.0 and npm 10.9.2 available; pnpm unavailable; curl -I https://registry.npmjs.org/next and git ls-remote both failed DNS resolution. No dependency installation, lint, typecheck, unit, build or browser tests executed locally. Direct dependencies pinned; transitive lockfile not yet generated. CI bootstrap uses non-frozen installation only when lockfile missing; archive lockfile and commit before F01 completion. F01–F04 pending execution; screenshots not captured. Do not merge until gates pass. No deployment requested or performed.

Known gaps: stage-1 validation and visual review pending; planned route shells are intentionally nonfunctional. Future domain/asset operations belong to later stages. Rollback: leave main unchanged and close PR, or revert stage commit(s) after merge. No external service changes.
