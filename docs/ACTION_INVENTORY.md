# UI action inventory and backend handoff (Stage 5)

All commands below are browser-local validated mutations today. The OpenAPI 3.1 draft is not a running service; use server-derived identity and enforce tenant/project/role and capability policies before any mutation or idempotency lookup. Do not copy fixture actor IDs into production identity. No external API or payment provider is called.

## Adapter mapping

| Action discriminator | Adapter | Proposed POST route | Request union |
|---|---|---|---|
| `tenant.create` | Control | `/v1/control/commands` | `ControlCommand` |
| `tenant.edit` | Control | `/v1/control/commands` | `ControlCommand` |
| `tenant.archive` | Control | `/v1/control/commands` | `ControlCommand` |
| `project.create` | Control | `/v1/control/commands` | `ControlCommand` |
| `project.edit` | Control | `/v1/control/commands` | `ControlCommand` |
| `project.archive` | Control | `/v1/control/commands` | `ControlCommand` |
| `target.assign` | Control | `/v1/control/commands` | `ControlCommand` |
| `target.revoke` | Control | `/v1/control/commands` | `ControlCommand` |
| `device.status` | Control | `/v1/control/commands` | `ControlCommand` |
| `job.create` | Control | `/v1/control/commands` | `ControlCommand` |
| `job.start` | Control | `/v1/control/commands` | `ControlCommand` |
| `job.finish` | Control | `/v1/control/commands` | `ControlCommand` |
| `job.cancel` | Control | `/v1/control/commands` | `ControlCommand` |
| `job.retry` | Control | `/v1/control/commands` | `ControlCommand` |
| `emergency.stop` | Control | `/v1/control/commands` | `ControlCommand` |
| `emergency.resume` | Control | `/v1/control/commands` | `ControlCommand` |
| `project.setup` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `brand.save` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `offer.update` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `destination.verify` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `channel.authorize` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `campaign.create` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `campaign.edit` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `campaign.state` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `asset.add` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `asset.update` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `content.create` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `content.edit` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `content.review` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `placement.schedule` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `placement.reschedule` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `placement.cancel` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `placement.advance` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `rule.create` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `rule.toggle` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `rule.evaluate` | Marketing | `/v1/tenants/{tenantId}/marketing/commands` | `MarketingCommand` |
| `profile.save` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `marketing.pause` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `service.create` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `service.edit` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `service.priority` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `crm.availability` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `agency.request` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `agency.decide` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `crm.connect` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `crm.import` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `booking.create` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `booking.advance` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `agency.grant` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `seat.create` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `seat.edit` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `calendar.request` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `calendar.resolve` | Client | `/v1/tenants/{tenantId}/client/commands` | `ClientCommand` |
| `plan.version` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `plan.archive` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `subscription.select` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `subscription.renew` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `subscription.state` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `budget.set` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `invoice.pay` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `invoice.credit` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `connector.connect` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `connector.state` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `connector.sync` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `conversion.record` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |
| `settings.save` | Billing | `/v1/tenants/{tenantId}/billing/commands` | `BillingCommand` |

All command successes return {ok:true,data:"entity-id"}; expected failures return {ok:false,code:"CONFLICT"} or another typed code. The actual Zod schemas and revision checks in src/domain and src/demo are authoritative for the local demo. The OpenAPI command schemas describe intended inputs and examples; the non-billing snapshot response schemas are intentionally partial and must be expanded by backend engineers before production.

## Read and local-only actions

| UI action | Current implementation / future mapping |
|---|---|
| Persona entry/switch | Demo-only, local preference; future auth/session, no client-controlled persona |
| Business/project switch | Local scope selection plus authorized list/read; GET /v1/tenants and scoped workspace |
| Overview, dashboard, catalog, detail, history, reports | Scoped adapter snapshot, GET corresponding view; control snapshot is role-scoped |
| Rename project | FoundationAdapter.rename; PATCH /v1/tenants/{tenantId}/projects/{projectId}/name |
| Agency portfolio, team, reports | ClientAdapter.partner; GET /v1/partner/portfolio, explicit grants only |
| Quote calculator and onboarding estimate | Local pure quote; proposed server-side POST /v1/tenants/{tenantId}/billing/quote |
| Filters, tabs, wizard navigation, selects, sorting, view/close, confirmation dialogs, validation | Local UI state; no server mutation |
| Theme/language | Local preferences; platform defaults separately saved via settings.save |
| Local upload preview | FileReader and bounded data URL; asset.add stores fixture; future signed storage upload with rights and content validation |
| Landing, campaign link, AI profile, mock provider capabilities | Preview only; no external navigation/AI calls |
| CSV/JSON export | Local scoped snapshot; revalidate grant before partner export; production server export with audit |
| Reset demo | Admin-only local namespaced state reset; never a production endpoint |
| Public route navigation | Local navigation; final public pages Stage 6 |
| Any unimplemented provider-specific capability | Preview/sync status only; no remote side effects, tokens, device commands or OAuth |

## Finance and connectors

- Prices use integer EUR cents. Quote = recurring plan + recurring add-ons + one-time services + separately authorized marketing cap. Invoices exclude budget and VAT. No real money movement; production tax, invoicing and accounting require separate review.
- Plans are immutable versions apart from archive flag. Existing subscription/invoice retains selected version. New selection uses latest unarchived version, creates a new full demo billing period without proration. Material usage is carried across plan changes until a renewal resets it.
- Explicit subscription selection starts past_due until invoice payment. Failure of renewal stops delivery and new entitled actions; simulated suspension is an explicit next step. Payment recovers entitlement, never auto-restarts campaigns. Existing pre-subscription fixtures retain legacy access until selecting a plan. Internal projects record cost only.
- Campaign allocation cap includes nonterminal allocations and historical spent; cancellations release unspent allocation. Subscription cap is a cumulative approved project-portfolio cap, not a calendar-month cash wallet. Per-campaign and per-project caps still apply.
- Invoices immutable; receipts and credits append only. Idempotency key scoped by tenant; same request returns prior result, conflicting reuse fails. Independent duplicate invoice payment fails; credit amount cannot exceed net paid.
- CRM conversion journal accepts only actual local paid/refunded booking fixtures with explicit kind and unique booking/kind. No billing from conversions or synthetic QA. A refund requires a recorded paid event. No performance pricing.
- Connector configuration is project-scoped fixed catalog and selected allowed capabilities. Failed/expired/disconnected connections reject sync. Reconnect is explicit. Beauty CRM legacy buttons share connector state and capabilities. Only the services sync performs fixture import; other connector sync capabilities update simulation log, not external content or data. No OAuth, credentials, actual provider connection or remote execution.
- Future production: auth, signed provider/webhook events, secure secrets, durable idempotency/transaction isolation, audit, reconciliation, time-based renewal, accurate tax/accounting, consent and data minimization, real API schema coverage and contract validation, monitoring, data export/erasure. Preserve CRM data when marketing entitlement is stopped.

See [OpenAPI draft](../contracts/openapi.json), [Master Development Plan](MASTER_DEVELOPMENT_PLAN.md), [billing model](BILLING.md), [domain contracts](CONTRACTS.md).

## Stage 7 UI-only operations and read projections
Application selection, role-filtered navigation, help search, context selection, mobile menu and next-step links are local UI actions. Scoped attention is a read-only projection of existing authorized state; production implementation needs a server-derived scoped task read model. ClientView.projectCounts is a scoped read projection; no new mutation or OpenAPI command discriminator. See UX_ARCHITECTURE.md. Existing 66 commands unchanged.

## Stage 8 UI operations and read projections
Campaign card/table toggle, detail tabs, status/format/language filters, local publication preview, calendar mode/date/placement selection, setup progress, session-local onboarding draft and agency detail/report filter are local UI operations. MarketingView.audit is an authorized active-project read projection; PartnerView.clients[].projectDetails contains scoped campaign summaries and derived counts/outcomes. No new mutation discriminator or storage schema; all existing commands retain revision/permission validation. See WORKSPACE_UX_V2.md.

## Stage 9 UI-only actions
Device group/status/search filtering, device and job detail links, project/all-authorized job filters, readiness projection, finance section navigation, invoice status/search filtering, transaction read projections, connector filtering and browser preferences are local UI actions. Installation invokes browser install capability only; SW registers same-origin and caches offline notice only. Existing 66 mutation discriminators unchanged. Backend must enforce actual authorization; demo persona is not authentication.
