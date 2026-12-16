# Stage 7 — Product Architecture & Design System

Base: de3ea4cbcc405e16a24ec3908e53d1164f650e42. Branch: feature/stage-7-product-architecture. PR #7. Verified application/test SHA: 033e598867f6051fb15175b3c253346b2fadef0f. Scope: shared shell/navigation, public showroom, scoped module read/view composition, localization, styles, tests, documentation and CI. Non-goals: new provider calls, backend, schema/financial mutations, real auth, deep campaign/editor/calendar redesign, PWA, production deployment. Acceptance UX01–UX06 plus previous F/O/M/C/B/R gates.

## Delivered
- Public home copy and four-app launcher; independent professional and salon entry options. Advanced personas and all five guided journeys preserved. No new contact destination or fake lead submission.
- Business App (/client), Studio (/studio), Agency (/partner), Control (/admin). Nine canonical Studio URLs added; nine public + 37 legacy workspace URLs retained. Internal marketing routes display Studio navigation. Job/role-specific grouped navigation and direct route guards; adapters retain authorization.
- Single tenant/project selection persisted in preferences. Scope resolves only within authorized active projects and passed to client, marketing, integration and control target/QA views. Context change invalidates stale forms; refresh retains same-context state. Client project counters corrected. Platform inventory, business billing and agency portfolio remain explicitly different scopes. Role change resets context except same-persona navigation; existing global data controls remain.
- Shared design tokens, navy sidebar, icon/text grouping, consistent panels, form sizing, contextual page intro and next-step links, responsive bottom nav and mobile More. Seven-language new dictionary, existing two themes/system. Existing deep editors and forms retained for Stage 8/9.
- AttentionAdapter derives six categories from existing authorized state (profile setup, review, calendar requests, connection failure/expiry, subscription issue, QA failure); no push notifications/scheduler. Searchable help opens allowed real screens. Native dialogs and focus restoration.
- Architecture matrix, design system, acceptance gates, updated master plan and handover. No additional mutation command, provider, dependency, DB schema or other repository changes.

## Verified
[CI run 49919529837](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49919529837) completed success on exact SHA above. [Browser evidence](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49919529837/artifacts/17055657594).
| Check | Result |
|---|---|
| pnpm install --frozen-lockfile | Passed |
| pnpm lint | Passed |
| pnpm typecheck | Passed |
| pnpm test | 36/36 |
| pnpm build | Passed |
| pnpm exec playwright install --with-deps chromium | Passed |
| pnpm test:e2e | 18/18 |
UX01: registry maps legacy routes and Studio; role unit checks, launcher and role navigation/browser denial. UX02: two-project browser scenario across old/new routes, tenant switch; project-specific read counters unit test. UX03: help search/route navigation, setup attention link, scoped attention unit tests. UX04: mobile bottom navigation and viewport checks, prior seven-locale and theme tests, new key coverage. UX05: prior 30 unit + 16 browser tests rerun; command inventory and network sweep remain passing. UX06: report and screenshots archived; reviewed representative screenshots from preceding successful run; human owner approval remains open. Initial candidate errors (missing localized dialog prop, stale navigation imports) corrected. Final docs-only commit does not change application/test code.

## Limits and next step
Stage 7 is shared architecture, not full Stage 8/9 screen redesign. Existing detailed forms, data tables, guided step behavior, campaign editor, calendar list, technical connectors and finance/infrastructure remain functional but require deeper UX work. No new write grants for agency, true authentication, real integrations, actual traffic/charges or PWA installation. No independent usability participant study, full manual control review, real Safari/device or all-screen linguistic/accessibility certification. No owner visual acceptance claimed. PR kept separate because main is connected to published Vercel site; any automatic branch preview is not a production release. No explicit deployment performed. Rollback: discard PR or revert commit series; schema unchanged, local data unchanged.
