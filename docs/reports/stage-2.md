# Stage 2 — Control Center implementation report

Date: 2026-12-16. Base: 620612fad5451641119e426f3804f7432ca39479. Branch: feature/stage-2-control-center. PR #2. Verified application/test SHA: a2aa281cc161e11b58db4726f3805ea76412a192.

## Scope
Allowed: src/features/admin, relevant shared route/UI/styles/i18n, domain/demo, tests, CI and docs. Non-goals: actual device connections, remote network tests, executable scripts, marketing publication, production security, billing or backend. Acceptance: O01–O03 and F01–F04 regressions.

## Implementation
- Customer create/read/edit/soft archive, owner grant reassignment and archive cascade. Internal root tenant protected.
- Project create/read/edit/archive, vertical, goal, locale, explicit authorization record and fixed sandbox registry. Displayed fixture domains use .invalid; no arbitrary URLs or external target execution.
- Twelve fictional devices, two fixed groups, health and maintenance; global occupancy without foreign job disclosure.
- Six authorized QA profile types with compatibility checks. Deterministic queued/running/succeeded/failed/cancelled transitions, manual outcomes, retry lineage, group capacity and tenant queue limit, cancellation and global emergency stop/resume.
- Job result detail, fictional internal costs (not charges), resource and failure summaries, permission matrix, role-scoped audit and search.
- Seven-language UI, responsive shared shell, typed asynchronous ControlApi, optimistic revision validation. IndexedDB domain v1-to-v2 migration adds control model; no real backend. Existing commercial events unchanged; synthetic jobs isolated.
- New operations use a typed discriminated command union in src/domain/control.ts. ControlApi.view(personaId) returns scoped snapshot; execute(personaId, command) returns typed result. Future backend must replace demo identity, enforce server authorization and implement real audited storage. Do not expose an arbitrary target/command interface.

## Verification
Final run: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49870841365 — completed, success.
| Command | Result |
|---|---|
| pnpm install --frozen-lockfile | Passed |
| pnpm lint | Passed |
| pnpm typecheck | Passed |
| pnpm test | Passed (12 unit tests) |
| pnpm build | Passed |
| pnpm exec playwright install --with-deps chromium | Passed |
| pnpm test:e2e | Passed (7 Chromium scenarios) |

Evidence: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49870841365/artifacts/17032494032 (HTML report and screenshots). Prior code run 49870763311 also passed 12 unit/7 browser tests. 
O01: tenant and project create/edit/archive, owner reassignment, stale revision, audit passed.
O02: approved target, queue/start/fail/retry/cancel/stop/resume, report and maintenance passed.
O03: unapproved/incompatible target rejected, unauthorized client route and foreign tenant access denied, synthetic cost/events isolated from commercial aggregates passed.
F01–F04 regression suite passed. Browser evidence includes mobile navigation, persisted state and cross-tab reset, agency scope and admin device layout.

## Defects fixed during verification
Updated Stage 1 selectors to distinguish sidebar/dashboard links and headings; localized Details action; explicit accessible form labels; moved edit form above tables; accurate occupancy across device scopes. Browser failure identified non-project audit events rejected by old project ID validation; allowed empty project reference for non-project events and made MemoryStorage validate with same schema as IndexedDB. Final rerun passed. Earlier CI runs with failed tests retained for traceability.

## Limits and handover
Only local deterministic simulation: device models, temperatures, costs and QA reports are fictional; no real device connection, traffic, external test, payments or production auth. Fixed groups and fixtures are intentional. Full content/marketing, customer workspace, billing and integrations remain future stages. No Vercel deployment requested/performed. Full accessibility/all-browser audit and exhaustive no-network interception remain release checks. Migration implemented, no independent seeded-v1 browser migration scenario executed in this increment. Report-only commit after verified source changes documentation only.

Rollback: revert the stage merge commit after merge or close PR if unmerged. Browser-local domain v2 is forward-only; reset the namespaced demo database before using an older build or preserve exported demo data. No external service changes.
