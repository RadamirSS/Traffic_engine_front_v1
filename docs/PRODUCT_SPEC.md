# Product specification — v1 showroom

## Roles
Platform admin manages tenants, pricing and global operations; operator manages assigned campaigns and QA jobs; editor prepares content; finance manages invoices and budgets; client owner controls own projects, approvals, budget and subscription; client staff has delegated project access; agency owner manages explicitly granted tenants; analyst is read-only. Demo role switching is not authentication.

## Route inventory and functional actions
| Route | Required interactions |
|---|---|
| / | Product overview, demo entry, pricing, solutions, FAQ, contact configuration |
| /pricing | Compare plans, quote, select simulated plan |
| /solutions/[vertical] | Beauty, automotive, property, ecommerce and local business examples |
| /demo | Select persona, reset confirmation, guided journeys |
| /admin | Global KPIs, filters, alerts and shortcuts |
| /admin/customers | Search, create, edit, archive, assign owner, detail |
| /admin/projects | Create internal/external project, edit domain/goal/locale, archive |
| /admin/campaigns | Filter, detail, create/edit, review, schedule, pause, complete |
| /admin/content | Generate mock drafts, edit, translate, preview, submit, revise |
| /admin/assets | Local file preview, metadata, rights, archive |
| /admin/calendar | Schedule approved material, change date, cancel pending placement |
| /admin/media | Authorized channel registry, partner placements, status |
| /admin/sources | Source classification, verified destination, attribution breakdown |
| /admin/devices | Fixture inventory, group, health, maintenance, details |
| /admin/jobs | Authorized QA queue, status, cancel, retry eligible failed job |
| /admin/qa | Fixture target selection, bounded test profile, report, stop |
| /admin/automation | Rules for approved marketing and QA, enable/disable, preview |
| /admin/monitoring | Mock service health, error history, emergency stop |
| /admin/analytics | Period, tenant/project/channel filters, CSV export |
| /admin/finance | Cost ledger, invoices, credits, reconciliation |
| /admin/plans | Create plan version, edit quotas, archive, preview entitlements |
| /admin/subscriptions | Simulate renewal, failure, upgrade, pause, cancellation |
| /admin/integrations | Mock connect, capability preview, sync, disconnect |
| /admin/ai | Mock provider profiles, template selection, cost estimates |
| /admin/security | Roles, scoped grants, audit trail |
| /admin/settings | Defaults, currencies, locale, policy configuration |
| /client | Own project overview and results |
| /client/onboarding | Business, website, services, media, goals, constraints, quote |
| /client/projects | Own websites and service catalog, mock verification |
| /client/campaigns | Wizard, edit drafts, review status, pause/stop |
| /client/content | Upload, preview, feedback, approve/reject revision |
| /client/calendar | View scheduled placements, request changes |
| /client/automation | Toggle preapproved rules, set constraints |
| /client/analytics | Traffic, bookings, actual visits and revenue fixtures, export |
| /client/billing | Quote, plan change, budgets, usage, invoices |
| /client/integrations | Beauty CRM and website mock setup, logs |
| /client/settings | Brand, preferences, notification choices |
| /partner | Assigned portfolio and consolidated reports |
| /partner/clients | Granted projects, invite/revoke simulation |
| /partner/team | Seats and permissions |
| /partner/reports | Scoped reporting/export |

Every list supports relevant search/filter/empty state; forms support validation, cancel and success/error. Detail routes may use nested routes or accessible dialogs. No enabled placeholder controls. Global notifications link to the affected entity. Client and admin changes share state on the same origin. Agency does not imply access to all tenants.

## Campaign wizard
Project and verified website, service/offer, objective (traffic, booking, lead, sale, registration, awareness), geography/language, authorized channels, dates/timezone, budget cap, manual/review/preapproved mode, content rights and approval. Review summary before simulated launch. Never require salon main social account. Destination must remain a verified business page. Changed price, asset or destination invalidates relevant approval. Stop prevents future placements; already completed placements retain history.

## Content and distribution
Brand kit, local media previews, rights status, caption/format/language variants, editor revision, approval inbox and publication calendar. Mock generation is deterministic, clearly labeled and editable. Source content must be authentic where presented as actual work. Authorized channels include owned editorial media, disclosed partner creators, search and approved advertising. No live publishing.

## QA infrastructure
Only fixed authorized sandbox fixtures, such as mobile rendering, link check, accessibility, test form/booking, instrumentation and synthetic load report. Device group, test profile, result, error, retry, cancel and maintenance. No arbitrary target URLs, remote scripts, real device commands or public engagement generation. QA results never enter acquisition or billing.

## Demo journeys
A: independent beauty master adds site/service, submits campaign, approves revised content, views simulated conversion and invoice.
B: salon imports mock Beauty CRM services/availability, requests promotion, pauses when availability changes, retains CRM data.
C: agency switches explicitly granted clients, exports scoped report, loses access after grant revoked.
D: operator runs authorized mobile QA fixture, sees simulated failure, retries, stops and verifies separate report.
E: finance upgrades plan, simulates failed renewal, reconciles duplicate event and reviews invoice.

## Stage 7 presentation update
The four application surfaces and all legacy/canonical route mappings are documented in [UX architecture v2](UX_ARCHITECTURE.md). Existing function requirements above remain; grouped navigation and role-level page availability are defined in app-navigation.ts. The /demo route now prioritizes application selection; advanced roles and guided walkthroughs are retained. The next stages deepen the object-centered workflows rather than expanding public live services.
