# Traffic Engine v1 — backend handover

## Release boundary

The frontend is a commercial showroom for review. Do not connect real services to the local demo adapter, expose persona switching in a production login, trust client-generated balances or treat mock metrics as genuine. Beauty CRM and hardware repositories are unchanged. Stage 6 does not include deployment unless separately authorized.

## Architecture and ownership

| Area | Frontend today | Production owner |
|---|---|---|
| Identity / access | Persona fixtures, explicit scoped adapter context | Identity service; session-derived membership and permissions |
| Tenant / project | IndexedDB domain v5; Zod contracts | Relational DB with tenant isolation and revision checks |
| Content | Bounded local previews and deterministic templates | Object storage, asset rights and malware validation; approved generation workers |
| Campaigns / distribution | Explicit local transitions and mock costs | Campaign service, transactional outbox, approved provider adapters |
| QA | Fixed authorized test fixtures, simulated devices and queue | Isolated authorized QA adapter with allowlisted targets and audited jobs |
| Attribution | Separate marketing, CRM and synthetic classifications | Event ingestion and reconciliation with verified source identifiers |
| Billing | Local immutable invoice lines, credits, quotes and limits | Authoritative ledger, payment provider, tax/accounting review |
| Integrations | Capability and failure previews, shared Beauty CRM fixtures | Credential vault, authorization, signed events, retry and revocation |
| Observability | Local status and audit records | Durable audit, metrics, tracing, incident process |

Recommended backend design is a modular API plus workers (TypeScript/Node, PostgreSQL, Redis-backed jobs, object storage), subject to engineering review; no stack or provider has been provisioned. Separate adapter interfaces from implementation; maintain identical typed error codes where appropriate. Do not expose arbitrary device scripts, unapproved destinations or artificial public engagement as services.

## Where to start in the code

- src/domain/model.ts: state schema, role types, scoped context, error/result conventions.
- src/domain/control.ts: QA and control contracts.
- src/domain/marketing.ts: campaigns, content, assets, placement and rule contracts.
- src/domain/client.ts: business, service, CRM and agency contracts.
- src/domain/billing.ts: plans, subscriptions, invoice and connector models.
- src/demo/*-adapter.ts and adapter.ts: actual local validation, transitions, revisions, roles and capability checks.
- src/demo/storage.ts: transaction semantics and v1–v4 migration to v5.
- src/features/*: UI modules; src/components/workspace.tsx: route shell; src/features/public/showroom.tsx: public and guided routes.

Read [action inventory](ACTION_INVENTORY.md) for all 66 command discriminators, local-only actions and read mappings. [OpenAPI draft](../contracts/openapi.json) documents proposed routes, request models, billing snapshot and error examples. The Zod command schemas and adapters are authoritative for current demo behavior. Non-billing snapshot response schemas, complete validation equivalence, production auth and event contracts still need implementation.

## Permission matrix (production requirements)

| Role | Scope | Allowed responsibilities |
|---|---|---|
| Admin | Platform with audited access | Tenant/project administration, plans, QA, campaign operations and configuration |
| Operator | Assigned tenants | Approved campaign placements and permitted QA jobs |
| Editor | Assigned projects | Create/revise content, submit for approval |
| Finance | Assigned tenants | Subscription operations, reconciliation, refunds |
| Client owner | Own business | Profile, catalog, campaign approval, budget and plan choice, integration permissions |
| Client staff | Delegated own projects | Read / permitted business tasks; not payment or unrestricted access |
| Agency owner | Explicit grant only | Granted portfolio and reports, demo team administration |
| Analyst | Assigned scope | Read-only reporting |

Exact per-command authority must be verified against adapter rules and expanded into server-enforced tests. Agency seats are presently configuration records, not real authenticated identities. Grant revocation must apply immediately to reads, exports, jobs and cached results.

## Event and financial requirements

Use versioned, signed envelopes: eventId, source, tenantId, projectId, occurredAt, schemaVersion, type, payload. Authoritative Beauty CRM events: service.updated, availability.changed, appointment.created/cancelled, visit.completed, payment.completed/refunded. Validate tenant ownership and capability; deduplicate source + eventId, then booking/payment identity and event kind. Support out-of-order events, refunds and reconciliation. Record unmatched attribution explicitly; never infer billable events from synthetic QA or simulated outcomes. No customer contacts in marketing distribution.

Money in integer EUR cents, immutable plan versions, invoice snapshots, append-only payment/credit entries. Enforce caps and quotas transactionally; release unused reservation on cancellation. Idempotency must be durable and scoped; conflict on changed payload. Production payment recovery must not restart paused campaigns without authorization. Resolve tax, invoice sequence, trial/grace policy, proration, billing period budget reset, refund policy and all pricing before live charges. Current cap is cumulative, not a monthly wallet. See BILLING.md and Stage 5 report.

## Delivery sequence

See [prioritized backlog](BACKEND_BACKLOG.md). Build in isolated staging with fictional fixtures first. Contract tests must prove existing UI actions remain coherent. Do not enable actual publication, payment or customer onboarding before permission, privacy, accounting, provider review, and owner acceptance. No guaranteed traffic or conversion claims.

## Release evidence and owner sign-off

Use the stage reports and exact GitHub Actions run to reproduce the current showroom. Owner review remains separate from automated verification; confirm brand, contact channel, prices, feature priorities and target pilot. Only after owner approval should the backend team finalize API and migration plans. Public contact is not configured; local brief copy is not a lead submission.

## Stage 7 update
The new product structure is documented in UX_ARCHITECTURE.md and DESIGN_SYSTEM_V2.md. Four app shells, not four backend services. Preserve authorized tenant/project scope and add server-derived attention and project counters when replacing demo reads. No new mutation contract or database schema. Owner UX approval and Stage 8–9 refinement remain before final handover.

## Stage 8 update
Implement server-authorized campaign audit projections and granted agency client/project summaries alongside existing read models. Campaign query IDs are selection only; backend must validate scope. Keep marketing estimates and actual verified CRM outcomes distinct. Browser-session onboarding draft is local UI state, not a server-side draft contract. Stage 9 and independent owner acceptance remain pending before final commercial handover.

## Stage 9 handover
Operations readiness, group availability and device/job activity are scoped read projections. Authoritative production capacity must use actual queue/device adapter, tenant checks, durable reservation/locking, timeouts and auditable actions. Finance and connection summaries reuse existing invoice/ledger and connector contracts. Keep provider execution, secrets, payment reconciliation and production authorization server-side. PWA never caches working records and is not an offline database. See RELEASE_CANDIDATE_V2.md for exact candidate and release sequence. No live backend implementation, independent user approval or production promotion claimed.
