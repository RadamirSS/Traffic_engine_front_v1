# Stage 9 — Control Center, Mobile & Release

Base: cb64ba1caa9195e4370952d53578f298005f7843 (Stage 8). Branch feature/stage-9-control-mobile-release, PR #9 stacked on #8. Verified application/test SHA 006e552357a4715262b358423cb8722bd875f272. Scope: admin, billing and integrations views; same-origin PWA, mobile presentation, localized copy, read projections, tests, CI and documentation. No new dependencies, schema migrations, mutation commands, backend, real providers/devices/payments or production promotion. Acceptance UX12–UX16 and prior regressions.

## Delivered
- Operations dashboard with authorized tenants/projects, device group availability and test status. Device inspector shows actual fixture status, battery, temperature, assignment and scoped test history. Search/status/group filters. Job report links to device and prior attempt, timeline derived from scoped audit. QA readiness mirrors target ownership, compatible profile, queue cap, ready device availability and halt state; adapter remains authority. Emergency stop described as synthetic QA only.
- Unified finance navigation, business-level summary, invoice search/status filter and invoice transaction detail. Existing subscription/plan/credit/renewal/limit rules, internal QA cost separation and ledger unchanged.
- Integration overview with connection/status filters, capability setup and last recorded sync event; existing local simulation commands and CRM conversion read model remain. Platform settings separated from browser theme/language preferences.
- PWA manifest, standalone start /demo, 180/192/512 PNG icons, maskable icon, install panel and iOS/manual guidance. Service worker is registered only in production secure context; network-only navigation, one offline notice cached, old owned offline cache versions cleaned; no working data caching. Seven-language offline notice uses browser language. Installation depends on browser.
- Mobile safe areas, scrollable menu, responsive fleet/finance panels and form/touch sizing. New UI dictionary covers seven locales. Existing four app families and 66 mutation commands preserved.
- Updated architecture, design system, acceptance and backend handover; release instructions and rollback.

## Verification
[CI 50078532829](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/50078532829) success on exact SHA above. [Evidence artifact](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/50078532829/artifacts/17127024300) contains Playwright report and 39 screenshots.
| Check | Result |
|---|---|
| Frozen install | Passed |
| ESLint | Passed |
| TypeScript | Passed |
| Unit | 46/46 |
| Production build | Passed |
| Chromium install | Passed |
| Playwright | 23/23 |
Prior 42 unit + 20 browser tests retained; added 4 unit + 3 browser tests. Added Studio canonical routes to route sweep. UX12: actual device group filter, incompatible QA profile disabled, test/report/device navigation; scoped projection tests. UX13: subscription/payment transaction, status filter, connection filter and log, scope unit test. UX14: local theme settings, manifest and PNG dimensions, worker controller and cache inspection, deterministic failed navigation/offline notice and online retry. UX15: all four app route sweep, seven-language device mobile tests and prior responsive/theme checks. UX16: automated evidence and preview HTTP smoke; owner and independent user acceptance pending. Initial lint syntax and Chromium offline emulation issues corrected; final full run passed. Screenshot review representative only; sticky elements can appear at scroll offsets in full-page captures.

## Vercel preview
Git-linked preview deployment dpl_3TNouqbKB3ETiSfuyLNQHpj2HdDd READY, exact SHA 006e552357a4715262b358423cb8722bd875f272.
https://traffic-engine-front-v1-ih00a8dws-radamirs-projects-fe4c51cc.vercel.app/demo
Authenticated Vercel HTTP checks returned 200 for /demo, /admin/devices, /manifest.webmanifest (standalone start URL) and /sw.js (te-offline-v2, network-only navigation). This is not a remote browser workflow test or anonymous-access confirmation. Preview may be protected by Vercel. No production alias change, manual deployment or merge. Later report-only commit has identical application/test code.

## Limits
No native iOS/Android install test, real hardware, production auth, live services, independent usability participant study, all-browser/full linguistic/accessibility certification. PWA requires network for fresh working pages, browser local data is origin-specific. Some legacy dense tables/forms remain; owner review required. Stage 9 technical candidate is ready for review, not production readiness. See [release guide](../RELEASE_CANDIDATE_V2.md) for merge, promotion, verification and rollback.
