# Stage 5 — Billing & Integrations

Date: 2026-12-16. Base: ddb5d3de224dc7cc82298c3e56a7f19f1f24a92b. Branch: feature/stage-5-billing-integrations. PR #5. Verified application/test SHA: 34a86df11b063f30e523476c1d6118c88f425bb3.

## Scope
Billing and integrations, shared routes and relevant entitlement/connector policies, domain/demo, localization, contracts, tests/docs/CI. Acceptance B01–B04 plus F01–F04/O01–O03/M01–M03/C01–C03 regressions. Non-goals: production payment ledger, tax invoices, actual provider/OAuth/webhooks, network calls, real CRM/device execution, deployment. Other repositories unchanged.

## Implementation
- Editable immutable plan versions (archive flag separately mutable), Starter/Business/Professional/Agency fixture catalog; latest selectable plan version, existing subscriptions retain agreed version. Agency EUR 799 with provisional 20 projects/20 nonterminal campaigns/120 materials. Quote uses integer EUR cents; extra project EUR 29/month, 10 materials EUR 39/month, landing EUR 149 one-time. Marketing cap separate, not included in invoice; no VAT. Stage 4 onboarding quote reads latest available plan pricing, not an actual subscription.
- Scoped subscription selection, renewal success/failure, explicit suspension/cancellation, recovery through simulated payment. Failure immediately pauses marketing; independent CRM and data access retained. Recovery requires manual campaign resume. Selection/change opens new full demo billing period without proration; material usage carries until renewal. Existing fixtures without selected subscription keep legacy access until selection.
- Entitlement policy at adapters for new projects, campaigns and content. Nonterminal campaign allocations and historical spend counted against tenant cap; individual campaign/project caps remain. Cap is cumulative authorized allocation, not automatically reset monthly. Invoice/payment/credit ledger append-only, invoice lines immutable. Refund bounded by net paid; duplicate event key returns prior result; conflicting keys and independent duplicate payments rejected. Internal projects costed separately, QA costs are not customer invoice items. CRM conversion events never cause charges.
- Nine project-scoped connector types, fixed capability permissions, local connect/disconnect/reconnect, expiry, failure/sync logs. CRM service sync uses shared fixture import and Stage 4 connector state. Expired/failed/disconnected connector blocks new sync or CRM capabilities, existing data retained. Farm connector authorized QA preview admin-only. All non-CRM services are status/capability previews. CRM paid/refunded event journal deduplicates by booking and event kind, rejects synthetic classification, no double billing.
- Admin finance, plans, subscriptions, integrations, AI/settings pages and client billing/integrations UI, seven-locale dictionaries, shared forms and mobile layout. AI/profile/default-language settings saved locally only; no inference. IndexedDB domain v5 migration from v1–v4, including existing CRM fixture connector mapping.
- OpenAPI 3.1 draft (contracts/openapi.json) contains 66 command discriminators, concrete command schemas, billing snapshots, invoice/plan/connector entities, typed error/result examples, foundation/quote/partner routes. ACTION_INVENTORY.md maps command actions, scoped reads and local-only actions. The non-billing snapshot response schemas remain intentionally partial; not a production API. No new dependencies.

## Verification
Final run: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49886773732 — completed, success.
| Command | Result |
|---|---|
| pnpm install --frozen-lockfile | Passed |
| pnpm lint | Passed (one pre-existing native local-image preview recommendation, no errors) |
| pnpm typecheck | Passed |
| pnpm test | Passed (27 unit tests) |
| pnpm build | Passed |
| pnpm exec playwright install --with-deps chromium | Passed |
| pnpm test:e2e | Passed (13 Chromium scenarios) |

Evidence: https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/49886773732/artifacts/17041108274 (browser report/screenshots).
B01: quote integer arithmetic, version persistence, entitlement/cap enforcement, plan/add-on changes tested in unit suite; quote and invoice flow in browser.
B02: renewal failure, suspension, retention of data, recovery, duplicate payments, bounded credits, conversion journal deduplication and synthetic exclusion tested in unit suite; selection, payment, failed renewal, suspension, recovery, partial refund tested in browser.
B03: connector permission scopes, expiry, retry/failure, legacy CRM consistency and import tested in unit/browser suites.
B04: all 66 command discriminators matched against actual Zod command unions in unit test; action inventory and draft OpenAPI present. Full schema equivalence and server response validation are not established. Prior 32 automated tests re-run as part of the final 40-test suite.
Browser includes 390px billing layout. Initial browser run exposed inherited "Open workspace" invoice button text; replaced with dedicated translated invoice-details label and reran successfully.

## Limitations
All monetary and integration actions fictional/local; no actual tax calculation, payment provider, recurring scheduler, production ledger, OAuth, signed events, real CRM or network execution. Three add-ons implemented; broader provisional service catalog/pricing ranges from BILLING.md deferred. No trial/grace timer or proration, no automatic monthly marketing wallet reset, no performance-based billing. Versioned add-on pricing is not implemented. Agency defaults are hypotheses. Pre-subscription legacy access is a demo compatibility decision, not a production entitlement rule. Settings are previews. No separate browser v4 migration, all-locale visual review, exhaustive no-network interception, accessibility or all-browser audit; release gates remain Stage 6. No Vercel deployment requested/performed. Report-only commit after verified source changes documentation only.

Rollback: revert merge; export local data first or reset newer state on an older build. No external service changes.
