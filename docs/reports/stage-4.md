# Stage 4 — Client & Partner Workspace

Date: 2026-12-16. Base: bacf0f09a7d4afeed2923d7c8142e79773008b0c. Branch: feature/stage-4-client-partner. PR #4. Verified application/test SHA: 80237cbe4f85e34106b79aecbdcc03a109b73e81.

## Scope
Client, partner, shared routes, relevant marketing policy integration, domain/demo, localization, tests/docs/CI. Acceptance C01–C03 and regressions F01–F04/O01–O03/M01–M03. Non-goals: actual CRM connections, production auth, payment, real marketing execution, deployment. Beauty CRM and other repositories unchanged.

## Implementation
- Shared client profile, three-step onboarding, fictional .invalid site registry with explicit demo verification, business type, city, goal, locale, brand color, project budget, discount preference, automation and notification preferences, provisional Starter/Business/Professional quote in integer cents. No tax calculation or charges.
- Manual service create/edit, duration, priority, availability. CRM fixture connect/disconnect and import with stable IDs, read-only imported prices, editable marketing priority and simulated availability changes. Reimport preserves priority and fixture availability. Marketing Engine reads the same catalog; project goal and language update on profile save; brand changes synchronize with the existing brand kit.
- Project spending policy limits campaign budget allocations and historical terminal spend; project pause blocks placement scheduling/delivery and resume, preserves data and disables rules. Releasing pause does not automatically restart campaigns. Automation permission blocks rule activation/evaluation. Discount maximum is stored for future policy; there is no automated discount issuance.
- Client overview with approval and calendar shortcuts; existing Stage 3 campaign/content/media tools reused. Owner can request a new placement date; operator/admin can accept or reject a pending request, with scheduled-state and date checks.
- Fictional CRM booking tied to delivered campaign; explicit booking, cancellation, completion, payment and refund transitions, revision checks. Paid visit/new-client/revenue summary is separate from Stage 3 simulated placement estimates and synthetic QA. First-time/returning customer designation is a fixture choice, not real identity validation or verified attribution. No billing integration.
- Agency portfolio and explicit invitations via fixed demo codes. Invitation alone grants no access. Owner/admin approval adds a scoped grant, revoke removes it; agency may relinquish its grant. Reports aggregate only granted, active projects; CSV revalidates the agency snapshot before export. Team manager/editor/viewer seats are local configuration fixtures, not independently authenticated accounts. Single agency fixture.
- Typed ClientApi and discriminated client command contracts; browser-local IndexedDB schema v4 with v1–v3 migration; no remote side effects. Seven locale dictionaries and mobile-responsive shared styling. Admin projects include scoped client profile/catalog panel.
- Corrected Stage 3 redundant image lint suppression; one native local-image preview recommendation remains. No dependencies added.

## Verification
Final run: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49881963815 — completed, success.
| Command | Result |
|---|---|
| pnpm install --frozen-lockfile | Passed |
| pnpm lint | Passed (one native image preview recommendation, no errors) |
| pnpm typecheck | Passed |
| pnpm test | Passed (21 unit tests) |
| pnpm build | Passed |
| pnpm exec playwright install --with-deps chromium | Passed |
| pnpm test:e2e | Passed (11 Chromium scenarios) |

Evidence: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49881963815/artifacts/17038199540 (browser report/screenshots).
C01: master onboarding, catalog priorities and admin visibility tested in browser; master/salon profiles, policy and shared catalog tested in unit suite. Existing cross-role content approval regression passed.
C02: invitation, approval, revocation, team creation and CSV download tested in browser. Adapter tests verify access denied across unrelated tenants and after revocation in Client, Marketing and Foundation APIs.
C03: salon import, priority and availability tested in browser; CRM fixture booking/payment/refund, calendar request, budget cap, pause and availability blocking tested in unit suite. No independent browser payment/refund journey, cross-tab revocation-specific test or migration-specific browser test performed.
F01–F04/O01–O03/M01–M03 existing regression suite passed. Master onboarding and catalog layout checked at 390px. Earlier iterations had ambiguous selectors in existing regression tests and prefer-const lint errors in new tests; fixed and reran all checks.

## Limitations
Demo only. No actual verification of external sites, real CRM sync, authentication, user seats with separate logins, email invitation, notifications delivery, billing, provider/device execution, or traffic generation. The quote is illustrative; Stage 5 will implement subscriptions, entitlements, invoices, richer connector scenarios and API contracts. Discount preference is not an implemented pricing rule. Automated permission guards and project budget are local demonstration policies, not production security. Full multi-browser, accessibility, all-language visual, migration and exhaustive no-network checks remain release gates. No Vercel deployment requested/performed. Report-only commit after verified source changes documentation only.

Rollback: revert stage merge or close PR; older builds require reset of newer browser-local state or prior exported demo data. No external service changes.
