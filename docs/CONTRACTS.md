# Domain and future API contract — design baseline

All IDs opaque strings; tenantId mandatory for tenant entities; createdAt/updatedAt UTC ISO, revision integer. Money integer minor units with currency. Demo adapter asynchronous with explicit context and typed results. Actual API is future work.

## Entities
Tenant (type internal/client/agency, status); Membership (user, role, explicit grants); Project (tenant, vertical, verified target, timezone, status); ServiceOffer (price, duration, availability, revision); Asset (type, rights, owner, preview); ContentItem (format, locale, revision, approval); Campaign (objective, project, offerIds, channels, dates, budget, state); Placement (approved revision, channel, schedule, state); TrackingLink (campaign, destination); Conversion (source, eventId, bookingId, status, amount, newCustomer flag, classification); PlanVersion (quotas, price); Subscription (plan version, status, period); Budget (cap, reserved, spent); LedgerEntry (type, amount, reference); Integration (capabilities, status); Device (fixture health/group); QAJob (authorized fixture, profile, state, report); AuditEvent (actor, scope, action, result); Rule (trigger, allowed action, constraints, enabled).

## State transitions
Campaign draft -> preparing -> review -> approved -> scheduled -> active -> completed; active -> paused -> active; cancellation is terminal; revisions invalidate approval when material change occurs. Content draft -> review -> approved/rejected; revision returns to draft. QA queued -> running -> succeeded/failed/cancelled; retry makes a new attempt linked to prior job. Subscription trial/active -> past_due -> suspended -> active or cancelled. No transition may bypass tenant or entitlement policy.

## Draft operations (not live endpoints)
| Operation | Input | Result |
|---|---|---|
| list/get entities | context, filter, cursor/id | scoped records, pagination |
| create/update project | fields, expectedRevision | project or validation/conflict |
| create/update campaign | validated configuration, revision | campaign |
| submit/approve content | contentId, revision, decision | updated status |
| schedule/pause/resume campaign | id, revision, requestId | state and audit |
| create QA job | fixtureId, approved profile, requestId | queued simulation |
| cancel/retry QA job | jobId, requestId | state/attempt |
| quote/change plan | planVersionId, add-ons | quote or simulated subscription |
| record demo event | eventId, typed fixture payload | accepted/duplicate/rejected |
| connect/disconnect integration | connectorId, fixture config | simulated capability status |
| report/export | scope, period, metric classification | rows and aggregates |

Future HTTP convention: /v1/tenants/{tenantId}/... with server-derived identity and permissions; JSON validation, cursor pagination, idempotency keys for mutations, optimistic revision conflict. Errors: VALIDATION, FORBIDDEN, NOT_FOUND, CONFLICT, LIMIT_EXCEEDED, BUDGET_EXHAUSTED, UNAPPROVED, UNAVAILABLE, INVALID_TARGET. Stage 5 expands into OpenAPI with concrete schemas and action inventory.

## Beauty CRM integration
Beauty CRM remains authoritative for services, prices, availability, appointments, visit and payment status. Traffic Engine owns campaigns, content, channel reports, attribution and marketing billing. Initial demo uses fixture import only. Future signed events: service.updated, promotion.published, availability.changed, appointment.created/cancelled, visit.completed, payment.completed/refunded. Envelope: eventId, version, tenantId, occurredAt, type, payload. Deduplicate by source/eventId; unknown outcome never silently billed. Do not send customer contact data to marketing channels. Use minimal pseudonymous conversion reference. Actual authorization, privacy, consent, signature and reconciliation design belong to backend team.

## Metric rules
Marketing traffic, conversions and QA synthetic events use distinct classifications and datasets. No synthetic event contributes to commercial counts or charges. Unknown attribution remains unknown. New client is unique per business, verified completed and paid first visit; cancellations/refunds excluded or reversed. Attribution window is an open product decision. No guarantee of incremental sales from attributed revenue.
