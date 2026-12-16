# Stage 1 — Foundation implementation report

Date: 2026-12-16. Base: c41abac914b3f9687d235e4001dc092f5c0e4108. Branch: feature/stage-1-foundation. PR: #1. Verified application/test SHA: 60d3d4f20d683417db3356ec3cbabae4e8af2702.

## Scope and implementation
Allowed: package/config, src/app, src/components, src/domain, src/demo, src/i18n, src/styles, tests, CI and docs. Non-goals: full feature screens, actual auth/backend, integrations, publishing, devices and payments.
Implemented shared App Router shell, nine personas, workspace/tenant/project selection, responsive navigation, seven locale dictionaries, light/dark/system, deterministic fixtures, Zod contracts, typed async scoped adapter, IndexedDB transactional state, revision validation, cross-tab invalidation, sample project rename, charts/table/forms/status/dialog, reset/export and planned route states. Demo policies are not a production security boundary. Node 22.16.0 and pnpm 10.11.0 selected; direct and transitive dependencies pinned. No external service operations.

## Verification
Final source CI: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49863201529 — completed, success.
| Command | Result |
|---|---|
| pnpm install --frozen-lockfile | Passed |
| pnpm lint | Passed |
| pnpm typecheck | Passed |
| pnpm test | Passed (7 unit tests, 2 files) |
| pnpm build | Passed |
| pnpm exec playwright install --with-deps chromium | Passed |
| pnpm test:e2e | Passed (4 Chromium scenarios) |

Final screenshots and HTML browser report: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49863201529/artifacts/17030118918.
Pre-CSS-fix run 49862936137 also passed 7 unit/4 e2e; desktop and mobile screenshots visually reviewed. Final CSS change aligns content with top of long sidebar.
F01: passed frozen install, lint, typecheck, unit, build. F02: workspace shells, locale switching, theme and preference reload exercised; desktop/mobile screenshots captured. F03: rename persistence, cross-tab invalidation, reset and stale-revision rejection tested. F04: scoped adapter, foreign tenant rejection, read-only agency and access-denied route verified. No real network operations are wired in the demo; exhaustive network interception and full locale/accessibility review are later release checks.

## Issues fixed
Local runner lacked pnpm and DNS access; CI executed checks instead. Initial runner ubuntu-latest selected Ubuntu 26.04, unsupported by Playwright 1.55; pinned Ubuntu 24.04. Fixed two config lint warnings. Generated lockfile committed by a one-time branch-only CI step at 23aec8766e074849cba00eb75e82c479d590ef47, then removed write permission and enforced frozen install. Fixed ambiguous test alert selector caused by Next.js route announcer. Added monotonic reset revision, no notification on rejected mutations, agency coverage, screenshot evidence and top alignment.

## Limitations and handover
Only minimum route shells and a representative project-rename workflow are implemented; feature modules are intentionally reserved for stages 2–6. Browser-local demo roles are not authentication or backend security. No real credentials, payment, AI, publication, device actions, or production services. No deployment requested/performed. No exhaustive accessibility or all-browser visual audit; final release gates apply later. Reset clears domain fixtures, not language/theme preferences. The report-only commit after verified source changes documentation only.

Rollback: revert the stage merge commit after merge, or close the PR if unmerged. No external service changes.
