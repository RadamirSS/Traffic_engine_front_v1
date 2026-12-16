# Backend implementation backlog — proposed, not executed

| ID | Priority | Deliverable | Acceptance / dependency |
|---|---|---|---|
| BE-01 | P0 | Real identity, session, role/membership and tenant isolation | Server-derived identity; cross-tenant read/write/export tests; no persona switching in production |
| BE-02 | P0 | DB migrations and repositories | Tenant/project/catalog/version models, indexes, optimistic revisions; deterministic fixtures only in staging; BE-01 |
| BE-03 | P0 | Final API contract and typed frontend client | Complete all response schemas, 66 command mappings, pagination and contract validation; BE-01/02 |
| BE-04 | P0 | Asset storage, rights and editorial approvals | Bounded upload, validation, ownership, revision invalidation, no publication without approved content |
| BE-05 | P0 | Campaign engine and job queue | Transactional state machine, reservation, pause, cancel, retry and audit; BE-02/03/04 |
| BE-06 | P0 | Website and Beauty CRM integration | Scoped service/availability import, signed booking/payment/refund events; fail closed and deduplicate |
| BE-07 | P0 | Attribution and reporting | Separate genuine marketing, CRM, unknown and synthetic datasets; reconciliation and scoped export |
| BE-08 | P0 | Billing and finance | Immutable versions, authoritative cents ledger, entitlements, tax/accounting review, payment-provider test mode |
| BE-09 | P0 | Credential vault and connector permissions | No credentials in browser; capability, expiry, disconnect and revocation checks; retry/dead-letter handling |
| BE-10 | P0 | Security, privacy and operational readiness | Audit, consent, data retention/export/erasure, incident response, backup/restore and monitoring |
| BE-11 | P1 | Authorized distribution integrations | Official provider approvals and documented rights; human review, budget cap, retry and cancel; BE-04/05/09 |
| BE-12 | P1 | Authorized QA integration | Fixed approved target ownership, isolation, bounded job profiles, emergency stop, costs isolated from billing |
| BE-13 | P1 | Agency identities and seats | Real per-seat permissions, invitations, explicit grant and immediate revocation |
| BE-14 | P1 | Content providers and templates | Approved provider interface, cost limits, rights and consent, local/remote configuration, no automatic publication |
| BE-15 | P1 | Pilot commercialization | Owner-approved tariffs, real contact, verified attribution, measured unit economics, opt-in pilot; BE-01–10 |
| BE-16 | P2 | Further verticals and white label | Validate real use cases before building sector-specific backends |

## Open decisions
- Final name, domain, contact channel, legal entity, languages and customer agreement.
- Final commercial tariff and add-on catalog, monthly budget semantics, trial/grace/proration and refund rules.
- Attribution window and verified first-customer identity; no performance billing until validated.
- Hosting, capacity, storage, backup, observability and support costs.
- Provider approval and customer content rights workflow.
- Beauty CRM authoritative contract and deployment/tenant model.
- Pilot geography, success metrics, renewal and cost targets.

Every ticket needs a separate technical specification, acceptance tests, migration/rollback and security review. No external service or hardware execution is authorized by this backlog.
