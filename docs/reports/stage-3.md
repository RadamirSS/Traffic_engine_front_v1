# Stage 3 — Marketing Engine report

Base: c2cf94a3026401b40101bf1269b79378ba07b7a2. Branch: feature/stage-3-marketing-engine. Scope: marketing features and related routes/styles/i18n, domain/demo, tests, docs and CI. Acceptance M01–M03 plus F01–F04/O01–O03 regressions. Non-goals: real AI, public traffic, live publishing, actual social or ad accounts, payment or production backend.

Implemented: scoped campaign wizard, fixture service and verified .invalid destination, authorized channel registry, brand kit, deterministic template generation in seven languages, local image/video previews and rights, content review and revision invalidation, manual simulated placement calendar and budget reservations, partner placements, landing preview, campaign link, pause rules, campaign attribution and CSV. Demo schema v3 migration from v1/v2. Costs and conversions are fictional and isolated from synthetic QA; no real bookings or external actions. Local media data URLs stored within the namespaced IndexedDB state (bounded file size), not a production asset service.

Verification pending; no deployment. Rollback: revert stage merge or close PR; older builds require reset of newer browser-local state. Full client onboarding, CRM and commercial billing deferred to Stages 4–5.
