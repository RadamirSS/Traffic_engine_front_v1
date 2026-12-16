# Stage 3 — Marketing Engine report

Date: 2026-12-16. Base: c2cf94a3026401b40101bf1269b79378ba07b7a2. Branch: feature/stage-3-marketing-engine. PR #3. Verified application/test SHA: bc6d03ca682e75f4c1f8dacbf5ebc88a0ff4db78.

## Scope
Marketing features and related routes/styles/i18n, domain/demo, tests, docs and CI. Acceptance M01–M03 plus F01–F04/O01–O03 regressions. Non-goals: real AI, public traffic, live publishing, actual social or ad accounts, payment or production backend. Beauty CRM and other repositories unchanged.

## Implementation
- Shared admin/client marketing pages, active tenant/project scoping, three-step campaign wizard with six goals, fixture offer, verified .invalid destination, audience, locale, five authorized fixture channels, dates, integer budget and approval mode.
- Role-separated draft creation, editorial generation/revision, owner approval/rejection/feedback, operator scheduling and controlled simulated delivery/failure. Pause/resume, complete/cancel, reschedule/cancel placements, pending cost reservation and spent balance. Material revisions and revoked rights invalidate approvals and cancel pending placements. Additional creative review does not interrupt an approved placement. Unavailable offer and exhausted budget prevent delivery; repeat advancement cannot duplicate outcome.
- Local image/video previews, per-file 2 MiB limit, rights and archive flags; basic brand name/color. Four content formats, three deterministic text templates, seven locale dictionaries. No AI inference or editing/translation service. The mode field is stored; all modes still require explicit approval.
- Channel registry, partner placement view, fixed fictional landing preview and inert campaign link. Rule create/toggle/preview/manual evaluate for unavailable offer or budget limit; offer availability guard pauses affected campaigns immediately. No background scheduling or public execution.
- Campaign-attributed fixture outcomes by date, campaign and channel; reconciled totals, CSV with explicit fictional classification, shared overview aggregates (legacy fixture events plus campaign outcomes). QA synthetic events remain excluded. One successful placement generates fixed illustrative 80 visits and 3 conversions at the fixture offer price, with 500 minor units fictional cost; not a forecast or actual billable action.
- Typed MarketingApi and discriminated command contracts in src/domain/marketing.ts, scoped adapter in src/demo/marketing-adapter.ts, frontend in src/features/campaigns/marketing-center.tsx. Schema v3 migrates v1/v2 stored states. Preview data URLs stored within namespaced IndexedDB state; no production asset service. Stages 4–5 will extend real onboarding, service catalog, CRM events and billing.

## Verification
Final run: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49874989808 — completed, success.
| Command | Result |
|---|---|
| pnpm install --frozen-lockfile | Passed |
| pnpm lint | Passed with two warnings at local native image preview (misplaced suppression and next/image recommendation); no errors |
| pnpm typecheck | Passed |
| pnpm test | Passed (17 unit tests) |
| pnpm build | Passed |
| pnpm exec playwright install --with-deps chromium | Passed |
| pnpm test:e2e | Passed (9 Chromium scenarios) |

Evidence: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49874989808/artifacts/17035208224 (HTML report and screenshots).
M01: cross-role draft/review/approval/scheduled delivery and attributed outcomes tested in browser and unit tests. M02: pause, budget reservation, unavailable offer, revision invalidation, retry/duplicate prevention, rule pause and additional content review tested in unit suite. M03: source sums reconcile and browser shows matching fictional outcome; CSV implementation present, dedicated browser download assertion not executed. F01–F04/O01–O03 existing regression suite passed. New local-media browser test verifies upload preview, reload persistence and tenant isolation. Browser checks include 390px analytics overflow.
Earlier failed browser runs found mobile report overflow and ambiguous file input/upload accessible labels; fixed both, and waited for chart reflow in browser assertion. Earlier iterations retained in Git history.

## Limitations
All data and delivery outcomes fictional; no real media publication, network tracking, artificial public engagement, AI service, device commands, charges or auth. Basic brand kit and fixture catalog only; no full creative editor or automatic translation. No distinct automated approval behavior or background rule execution. Full seven-language visual audit, multi-browser/accessibility audit, migration-specific browser test and exhaustive no-network interception remain release checks. No Vercel deployment requested/performed. Report-only commit after verified source changes documentation only.

Rollback: revert stage merge or close PR; older builds require reset of newer browser-local state or prior exported demo data. No external service changes.
