# Traffic Engine v1 — Master Development Plan

Revision 1.0 | 2026-12-16 | Status: proposed implementation baseline (documentation only)

## 1. Mission and release boundary

Build a standalone, interactive, frontend-first B2B platform for managing authorized marketing campaigns, website acquisition, content, integrations, subscriptions and mobile QA infrastructure. Beauty CRM is the first vertical integration, not the platform's core. The conversion destination is the business website or landing page, not the customer's main social account. Access to that account is optional.

V1 is a decision-making showroom for the product owner and backend engineers: realistic workflows, coherent editable fixtures, persistent browser-local state, deterministic simulation and explicit demo labels. No real accounts, payments, AI inference, device commands, publication, tracking requests or backend deployment. No real personal information. No misleading claims about acquisition results. Synthetic testing is isolated to owned/authorized sandbox resources and never contributes to commercial metrics or charges. No public-metric inflation, deceptive engagement, ad-click automation, platform-protection circumvention or identity impersonation.

## 2. Product surfaces and users

- Public website: value proposition, capabilities, solutions, pricing, FAQ, demo entry and contact configuration.
- Admin Control Center: internal operations, all demo tenants, projects, campaigns, editorial approvals, infrastructure QA, financial oversight, permissions and audit.
- Client Workspace: owner manages own websites, services, goals, creative approvals, campaigns, budgets, subscription, analytics and connections.
- Partner Workspace: agency manages explicitly assigned client projects, scoped team permissions and consolidated reporting; no cross-tenant access by default.
- Shared design system, domain contracts and demo adapter. Internal company projects have cost accounting but no client invoice.

Detailed route/action inventory: [Product specification](PRODUCT_SPEC.md). Engineering conventions: [Frontend architecture](FRONTEND_ARCHITECTURE.md). Data and future integration boundary: [Contracts](CONTRACTS.md). Commercial model: [Billing](BILLING.md). Verification: [Acceptance](ACCEPTANCE.md).

## 3. Development principles

- Next.js App Router, React, TypeScript strict, Tailwind, shadcn-compatible primitives, Lucide, Recharts, Zustand, React Hook Form and Zod. Choose compatible stable versions at Stage 1 and pin the lockfile. pnpm; Node LTS selected and recorded at implementation.
- Default English, detect supported browser locale on first visit, persist explicit choice. EN/IT/RU/UK/FR/DE/ES; full UI and errors, not merely navigation. EUR default, integer minor units, UTC storage and locale-aware formatting; Europe/Rome demo timezone.
- Light/dark/system themes, keyboard accessibility, responsive tables and forms, explicit empty/loading/error/denied/limit states.
- Domain actions flow through a typed async adapter; no component directly mutates persistence or external systems. Versioned deterministic seed, reset confirmation, IndexedDB for local demo assets, local storage for small preferences/state; cross-tab change propagation with revision conflict handling. No claim of actual security, remote persistence or cross-device synchronization.
- Implement end-to-end vertical slices, not decorative pages. Every visible actionable control must work in the mock, or be visibly disabled with an explanation. No real credentials or secret prompts.
- Keep scope to this repository. Do not edit Beauty CRM, PC Dock or other repositories. No backend/server infrastructure, real payment or network integration. Do not add a generic remote scripting surface.

## 4. Six implementation stages

### Stage 1 — Foundation and shared domain
Goal: stable application shell and shared demo data.
Allowed areas: package/config files, src/app, src/components, src/domain, src/demo, src/i18n, src/styles, tests, docs.
Deliver: route shells and workspace switcher; demo personas and tenant/project selector; responsive sidebar/header; theme and seven locale framework; seed schema, adapter and validation; shared UI components, errors, dialogs, tables and chart wrappers; reset/export controls; CI scripts.
Acceptance: clean install, lint, typecheck, unit tests and build; all locales selectable, theme persists, tenant context and role restrictions enforced by mock adapter, same-browser refresh restores state; no external calls. Reserved routes explicitly say planned rather than masquerading as complete.
Non-goal: feature screens beyond minimum shell. Gate: no later stage before foundation checks pass.

### Stage 2 — Control Center and mobile QA operations
Allowed areas: src/features/admin, projects, devices, jobs, qa, audit; relevant routes, domain/demo, tests/docs.
Deliver: customer CRUD/archive, internal/external projects, verified demo target registry, ownership/authorization record, device inventory/group/details, maintenance status, QA task catalog and queue, mock run reports, failure/retry/cancel, emergency stop, resource/cost summaries, role-scoped audit logs. QA targets are fixed fixture environments, no arbitrary URLs or commands. Test scenarios: mobile layout, booking/form sandbox, accessibility, link validation and analytics instrumentation; synthetic load visualization only.
Acceptance: create/edit/archive tenant/project, assign authorized target, choose QA device group, simulate failure and retry, stop pending/running test, see report and audit; reject unapproved target, reject client access to device panel, prevent test metrics leaking into commercial reports. No real PC Dock connection.
Non-goal: executable automation scripts, live devices, remote network tests.

### Stage 3 — Marketing Engine and content
Allowed areas: src/features/campaigns, content, media, automation, analytics, related routes, domain/demo, tests/docs.
Deliver: campaign wizard, goal/offer/website/audience/channel/budget/dates; lifecycle and approval rules; media library with local preview; content drafts, templates, language variants, deterministic mock generation, editor, revision review; publication calendar and simulated delivery status; authorized channels and partner placements; landing page preview, campaign links, attributable conversions, rules with preview and pause. Metrics derived from labeled fixtures, not from invented real activity.
Acceptance: client creates draft, editor prepares and submits asset, owner approves, operator schedules simulated placement, state progresses through demo events, pause prevents further simulated placements, edit invalidates approval when material change occurs; budget cap and unavailable offer block scheduling. Source breakdown reconciles with total; no live publishing or engagement automation.
Non-goal: real AI, social credentials, actual distribution, fake engagement.

### Stage 4 — Client and Partner Workspaces
Allowed areas: src/features/client, partner, onboarding, notifications, reports, shared components; domain/demo, tests/docs.
Deliver: client onboarding, website registry, service catalog/import simulation, priorities, brand kit, goals, budget/discount constraints, campaign views, uploads, approval inbox, reporting, automation permissions, settings; agency portfolio, explicit grants, seat roles, scoped reports. Link Beauty CRM mock integration and demo booking outcome to campaign.
Acceptance: private master and salon flows; client changes priorities and admin sees them in same origin; admin submits material, client approves and operator sees it; two unrelated tenants cannot view/edit each other's records through demo routes or adapter; partner access revoked immediately; owner can pause marketing without losing CRM-like data. Mobile onboarding and reports usable.
Non-goal: real CRM changes or multi-device state.

### Stage 5 — Billing and integration contracts
Allowed areas: src/features/billing, integrations, settings, domain/demo, contracts, tests/docs.
Deliver: editable versioned plans, entitlements, usage limits, quote calculator, subscription lifecycle, test invoice/credit/refund views, capped spend, reconciliation, internal project costing; mock connection catalog, capability-specific setup, disconnect/reconnect, sync logs, failure/retry, Beauty CRM import and conversion event fixtures. Create OpenAPI draft and action inventory with request/response/error examples.
Acceptance: quote arithmetic and integer cents correct, changing plan affects limits, no spend beyond cap, failed renewal pauses marketing not data access, repeated conversion/payment events cannot double-charge, test events excluded from billing; unauthorized integration and expired mock connection fail closed. All buttons labelled simulation; no real checkout or tokens.
Non-goal: production financial ledger, webhook receivers, OAuth, payment processing.

### Stage 6 — Commercial showroom and handover
Allowed areas: public routes, shared polish, tests, documentation, deployment config for frontend preview only.
Deliver: public landing, product pages, pricing, demo journeys, mobile and seven-language QA, accessibility, performance baseline, all route/action coverage, deterministic reset, backend implementation backlog and handover. Vercel preview deployment only when explicitly part of the implementation task; verify exact commit and public demo behavior, not merely deployment status.
Acceptance: full [release checklist](ACCEPTANCE.md), no misleading live labels, all workflows reproducible, no critical/high severity known defects, independent review by product owner. Archive screenshots, test logs, build output, commit and preview URL if deployed. No production-readiness claim.
Non-goal: actual service delivery or live customer onboarding.

### Stage 7 — Product Architecture & Design System
Owner feedback supersedes the original presentation structure. Four applications share one state and permission model: Business App, Marketing Studio, Agency App and Control Center. See [route architecture](UX_ARCHITECTURE.md) and [design system](DESIGN_SYSTEM_V2.md).
Deliver: new launcher and task-oriented public copy, canonical Studio routes and preserved legacy URLs, grouped role navigation, one shared authorized business/project context, responsive app shell and bottom navigation, searchable help, context instructions and scoped attention. Preserve business operations and adapters. Acceptance UX01–UX06 and all prior regressions; owner visual approval separate.
Non-goal: deep editor/workflow redesign, new agency mutation grants, PWA installation, backend changes, live services or production deployment without approval.

### Stage 8 — Business & Marketing Workspace Redesign
Deliver: task-driven role dashboards, clearer onboarding, business/project/service details, campaign-centered workflow, visual content editor and library, day/week/month/list publishing calendar, analytics, scoped agency client views and clear CRM fixture integration journey. Preserve command validation and isolate any proposed additional domain behavior; no expanded agency writes without explicit authorized model. Use related object links and clear next steps. Test end-to-end business tasks without requiring technical menu exploration. No live services.

### Stage 9 — Control Center, Mobile & Release
Deliver: infrastructure/device/test detail, unified finance and integration center, system settings, full mobile optimization, installable PWA if supported and safe, all seven languages and two themes, user task testing, contract/handover update and verified preview/release as authorized. Do not claim production readiness, actual services or independent user approval without evidence.

## 5. Stage workflow and change control

One substantial bounded branch/PR per stage (feature/stage-N-description); avoid unrelated changes and stacked branches unless documented. Before work, inspect current main, instructions and previous evidence; record base SHA, changed-file allowlist, non-goals and acceptance IDs. Plan-as-executor: implement and verify within stage scope without repetitive approval requests; only pause for missing access, destructive action or material scope change. Do not merge unrelated changes or overwrite work. Each PR includes stage report, completed/partial/missing items, exact commands and outputs, screenshots, known defects, contract changes and rollback instructions. Do not mark unexecuted tests passed. Reconcile plan with owner feedback via documented decision records.

## 6. Release priorities and dependencies

P0: shared foundation, project/tenant, campaign, content approval, mock analytics, billing limits, safe QA and clear demo boundaries.
P1: partner workspace, richer editorial templates, export, advanced reports and integration setup flows.
P2 / later production: actual provider approval, backend authentication and tenancy, durable queue, authorized device adapter, production data/privacy controls, verified conversions, secure billing, real integrations and paid pilot. These are backend-team deliverables, not v1 frontend requirements.

Open decisions: brand/domain, final tariffs and quotas, supported providers, content rights process, attribution window, legal/accounting review, backend stack, actual infrastructure capacity and cost, final pilot KPI baseline. Prices and metrics are hypotheses, not commitments.

## 7. Definition of done

Every stage has a runnable build, tests and scope report. The final showroom demonstrates the complete client/operator loop with coherent state, local persistence, role scoping, errors, approvals, budget limits, reporting and isolated QA. Handover maps every business action to an explicit draft API operation or local UI action. No actual external action is executed. Backend readiness and real acquisition economics require independent validation.
