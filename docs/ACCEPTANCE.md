# Acceptance and release gates

| ID | Test | Stage |
|---|---|---|
| F01 | Clean frozen install, lint, typecheck, unit test, build | 1+ |
| F02 | All workspace shells, seven locales, two themes, preference persistence | 1 |
| F03 | Same-origin state survives reload, cross-tab revisions handled, scoped reset | 1 |
| F04 | Role and tenant fixtures reject unauthorized operations | 1+ |
| O01 | Tenant/project create, edit, archive and audit | 2 |
| O02 | Authorized QA fixture job, simulated failure/retry/cancel/stop | 2 |
| O03 | Reject unapproved targets, client device access and synthetic commercial metrics | 2 |
| M01 | Campaign draft to content review to approval to simulated placement | 3 |
| M02 | Revision invalidates approval; pause and budget cap prevent future placements | 3 |
| M03 | Source totals reconcile, fixture events clearly labeled | 3 |
| C01 | Master/salon onboarding and synchronized client/admin actions | 4 |
| C02 | Agency grants/revocation, no unrelated tenant data | 4 |
| C03 | Mock Beauty CRM service and conversion lifecycle | 4 |
| B01 | Integer quote math, versioned plans, quota enforcement | 5 |
| B02 | Failed renewal pauses marketing, duplicate event cannot double charge | 5 |
| B03 | Mock integration failure, reconnect, disconnect, capability restrictions | 5 |
| B04 | Every action maps to draft contract or local-only action | 5 |
| R01 | Public site, all journeys, no dead buttons, explicit simulation labels | 6 |
| R02 | 375/390/768/1440 viewport checks, keyboard and accessibility review | 6 |
| R03 | All seven locales, no missing keys or clipped critical controls | 6 |
| R04 | No real provider/device/payment/network execution, no secrets or real PII | 6 |
| R05 | Exact commit, test logs, screenshots, known defects, rollback and handover | 6 |

| UX01 | Four app entries, canonical/legacy route registry and role-aware menus | 7 |
| UX02 | One authorized project context across screens, reload and tenant change | 7 |
| UX03 | Scoped attention and searchable help with functioning permitted links | 7 |
| UX04 | Shared design system, mobile bottom navigation, viewport and locale checks | 7 |
| UX05 | All existing workflow/contract regressions, no network side effects | 7 |
| UX06 | Exact implementation evidence, design review and product-owner sign-off | 7 |

| UX07 | Business dashboard, setup checklist, resumable scoped draft, profile and services | 8 |
| UX08 | Campaign workspace with scoped content, dates, budget, outcomes and history | 8 |
| UX09 | Content library, live local edit preview and approved publication calendar modes | 8 |
| UX10 | Agency granted client/project details and authorized filtered report | 8 |
| UX11 | Regression, localized copy, responsive checks and owner usability review | 8 |

| UX12 | Role-scoped operation desk, group/device inspector, QA readiness, linked test and device history | 9 |
| UX13 | Finance summaries, filtered invoice records, scoped ledger and connector status/history | 9 |
| UX14 | Browser preferences separate from platform defaults, install panel, manifest/icons, network-only navigation and offline notice | 9 |
| UX15 | All four app routes, mobile viewport, seven locale keys and theme/regression tests | 9 |
| UX16 | Exact SHA, CI evidence, preview HTTP checks, independent task acceptance and authorized production release | 9 |

Every stage reruns relevant prior gates. Test failure is recorded as failure; unexecuted tests marked not run. Include error/empty/loading states and invalid actions. Browser test fixture uses stable clock and reset between journeys. Test synthetic/marketing separation at report, export and ledger layers. Release requires no unresolved critical/high defects and owner review. Vercel preview only when requested, verify exact deployment SHA and anonymous routes, no production readiness claim. Backend handover lists every endpoint, role, entity, validation, event, failure and remaining production requirement.
