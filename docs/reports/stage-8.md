# Stage 8 — Business & Marketing Workspace Redesign

Base: ce6f1f0e97430b349f880bd882bab9cc7cfe7a0d (verified Stage 7 branch). Branch: feature/stage-8-business-marketing. PR #8 is stacked onto PR #7 rather than main, to preserve production Stage 6. Verified application/test SHA: 3816129189a66277736c2668507a26277b591a6a. Scope: client, marketing, partner views; read-only adapter projections; shared presentation, session draft/reset, localization, tests, docs and CI. Non-goals: Stage 9 administrative/finance/infrastructure redesign, PWA, backend/schema or mutation changes, real integrations, deployment.

## Implemented
- Role-specific business/studio workbench, scoped campaign counts and links, setup checklist, resumable per-persona/project/revision onboarding session draft, business detail sections and service editor.
- Campaign collection cards/table, readiness checklist, next-step navigation and seven linked detail tabs. Campaign-sliced content, calendar, channels, budget, results and audit; original lifecycle/approval rules unchanged.
- Visual material cards, search/status/campaign/format/language filters, editable generic publication preview with local asset, prior approval and generation actions. Brand and local media controls retained.
- Real date-grid day/week/month/list calendar, filters, date/placement selection, create and existing reschedule/cancel/advance operations, explicit date constraint. Date-only fixture; no real delivery.
- Agency client cards and read-only project/campaign drilldown under explicit grants; filtered report and fresh authorized export, no new agency mutation grant.
- Beauty CRM guided fixture path: connect, import, promote, results; existing booking/visit/payment simulation and separate reporting.
- Responsive object-workspace CSS and all new UI copy in seven locales. Existing routes and 66 mutation command discriminators retained. No dependency or database schema change.

## Verification
[GitHub Actions 50044073407](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/50044073407) succeeded on exact application/test SHA. [32 browser screenshot attachments and report](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/50044073407/artifacts/17110601965).
| Check | Result |
|---|---|
| Frozen install | Passed |
| ESLint | Passed |
| TypeScript | Passed |
| Unit | 42/42 |
| Production build | Passed |
| Chromium installation | Passed |
| Playwright | 20/20 |

UX07: browser resumes wizard after reload, verifies site, adds service and changes business tabs. UX08–09: campaign desk, live edit preview, submit/approve, schedule and four calendar modes, simulate delivery, audit and analytics; date/scoping unit checks. UX10: authorized agency detail and revocation tests, previous filtered export coverage. UX11: seven-locale key coverage, prior locale/theme/mobile and route/network checks, prior 36 unit + 18 browser cases retained; added 6 unit and 2 browser cases. Previous lint and ambiguous locator errors corrected. Representative screenshot review performed; no independent user sign-off or comprehensive manual/all-browser acceptance. Full-page screenshots may show sticky header/sidebar at scroll offset. Final report commit is documentation-only.

## Known limitations and rollback
Stage 8 is not a final usability or production release. The service catalog still uses an editable table; certain business tabs link to working sections rather than duplicating their forms. Generic creative preview, no drag/drop, time-of-day, external generation or live publication. Onboarding draft is session-local (not cross-device); owner role may review but not author editorial drafts. Agency details are read-only; no new roles, grants or impersonation. Control Center/finance/integration redesign and PWA remain Stage 9. Owner and independent task testing still required. No manual deployment/production merge; any automatic branch preview is not a production release. Revert/discard PR #8 independently of #7; schema unchanged, existing local domain data compatible.
