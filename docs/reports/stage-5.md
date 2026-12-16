# Stage 5 — Billing & Integrations

Base: ddb5d3de224dc7cc82298c3e56a7f19f1f24a92b. Branch: feature/stage-5-billing-integrations. Scope: billing, integrations, shared routes and policy adapters, localization, contracts, tests/docs/CI. B01–B04 plus regressions. Non-goals: production payments, tokens, OAuth, actual external API, deployment.

Implemented: plan versions, quotes, limits, subscription states, fictional immutable invoice lines and payment/credit ledger, tenant budget cap, internal costs, connector capabilities, sync/failure/reconnect/expiry, CRM fixture events, AI profile and platform settings. All actions local only. Verification pending. Rollback: revert merge; export local data first or reset newer state on an older build.
