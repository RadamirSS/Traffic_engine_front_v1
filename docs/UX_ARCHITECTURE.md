# Traffic Engine — Product Architecture v2 (Stage 7)

## Decision
The Stage 6 showroom exposed development modules instead of user tasks. Retain the same application, repository, adapters and schema v5; reorganize presentation into four task-oriented applications, not four services or databases. All routes remain browser-local fictional demonstrations.

| Application | Entry | Roles | Purpose |
|---|---|---|---|
| Business App | /client | clientOwner, clientStaff | Promote own business and review results |
| Marketing Studio | /studio | admin, operator, editor, analyst | Campaigns, content, planning and authorized channel work |
| Agency App | /partner | agencyOwner | Explicitly granted client portfolio, team and scoped reports |
| Control Center | /admin | admin, operator, finance, analyst | Administration, authorized QA, finance and access |

Menu availability and direct route guards are derived from app-navigation.ts. The adapters remain the authorization source for reads and mutations. Demo persona switching is not production authentication. Agency users cannot mutate campaigns in this phase; no permissions expanded.

## Route inventory and migration
All nine previous public URLs (/, /pricing, /demo, /solutions and five /solutions/vertical pages) remain. All 37 previous workspace URLs remain registered for entitled roles. Studio adds nine canonical URLs; old /admin marketing URLs show the Studio shell with the same operation. No redirects required; bookmarked URLs retain their paths. Old read-only paths may be denied to a role when outside the new job-oriented navigation; all 66 command discriminators remain unchanged and reachable by their intended authorized operators.

| Previous | App / canonical route | Scope |
|---|---|---|
| /admin | Control /admin | platform summary, selected project metrics explicitly separate |
| /admin/customers | Control /admin/customers | authorized business portfolio |
| /admin/projects | Control /admin/projects | portfolio list + selected project settings/QA target |
| /admin/campaigns | Studio /studio/campaigns | selected project |
| /admin/content | Studio /studio/content | selected project |
| /admin/assets | Studio /studio/assets | selected project |
| /admin/calendar | Studio /studio/calendar | selected project |
| /admin/media | Studio /studio/media | selected project |
| /admin/sources | Studio /studio/sources | selected project |
| /admin/automation | Studio /studio/automation | selected project |
| /admin/analytics | Studio /studio/analytics | selected project |
| /admin/devices | Control /admin/devices | authorized infrastructure inventory |
| /admin/jobs | Control /admin/jobs | authorized QA portfolio |
| /admin/qa | Control /admin/qa | selected project target, authorized job history |
| /admin/monitoring | Control /admin/monitoring | authorized infrastructure overview |
| /admin/finance | Control /admin/finance | selected business |
| /admin/plans | Control /admin/plans | versioned plan catalog |
| /admin/subscriptions | Control /admin/subscriptions | selected business |
| /admin/integrations | Control /admin/integrations | selected project |
| /admin/ai | Control /admin/ai | platform settings |
| /admin/security | Control /admin/security | authorized access/audit |
| /admin/settings | Control /admin/settings | platform defaults |
| /client | Business /client | selected project |
| /client/onboarding | Business /client/onboarding | selected project |
| /client/projects | Business /client/projects | selected project |
| /client/campaigns | Business /client/campaigns | selected project |
| /client/content | Business /client/content | selected project |
| /client/calendar | Business /client/calendar | selected project |
| /client/automation | Business /client/automation | selected project |
| /client/analytics | Business /client/analytics | selected project |
| /client/billing | Business /client/billing | selected business |
| /client/integrations | Business /client/integrations | selected project |
| /client/settings | Business /client/settings | selected project / business access |
| /partner | Agency /partner | authorized portfolio + selected project overview |
| /partner/clients | Agency /partner/clients | authorized portfolio |
| /partner/team | Agency /partner/team | agency seats |
| /partner/reports | Agency /partner/reports | authorized portfolio |

## Scope contract
Zustand preferences keep persona, tenant and project. The shell reads authorized tenants and projects through FoundationApi, resolves the project only in that tenant's active projects, and passes its ID to MarketingCenter, ClientWorkspace, IntegrationCatalog and ControlCenter's target/QA creation. Independent project selects removed. Do not mount project features for a stale context. Remount project forms on project switch to clear old edits; same-scope refresh retains form state. Platform-level inventory and agency portfolio are explicitly distinguished from selected project views; finance remains business-scoped. Client counters follow selected project. No schema migration or mutation contract changes. Future Stage 8 should surface more focused detail routes without duplicate scope controls.

## Navigation and help
The launcher displays four applications, Business offers solo and salon fixtures. Existing nine personas remain under advanced demos and a labeled demo role selector. Only allowed pages in each grouped menu; accessible old admin routes display their intended shell. Desktop left nav, mobile bottom actions + More, current-route highlight. Searchable help maps role-allowed functions to actual URLs; no fake AI assistant. Context introductions explain each screen and link to a next permitted action. Attention uses read-only authorized scoped data: missing profile, pending reviews/requests, failed or expired connectors, past-due/suspended subscription, failed QA. Counts are actual local records; there is no push, scheduler or server notification. Guided tours remain available.

## Release boundaries
Stage 7 is shared architecture and design. Deep campaign detail, visual Content Studio, actual calendar views, enriched onboarding and agency delegation are Stage 8. Infrastructure, finance and connector redesign and PWA installation are Stage 9. Native apps and real providers excluded. Owner approval of visual design and observed user-task success are mandatory before declaring commercial UX ready.

## Stage 8 object workspaces
See [Business and Marketing workflow guide](WORKSPACE_UX_V2.md). Campaign detail is selected within the authorized project; optional campaign query identifies an existing scoped record, not authorization. Business profile tabs reuse existing forms and linked destinations. Agency details are read-only derived projections from current grants. Preserve one global project context. No new mutation grants.

## Stage 9 operational and release architecture
See [release candidate guide](RELEASE_CANDIDATE_V2.md). Control operations projections use authorized ControlView and globally occupied device IDs, never expose foreign job details. QA readiness is informative; command adapters remain authoritative. Finance and connector read models stay scoped. PWA caches a single localized offline notice, never app HTML, provider requests or domain data. Installation availability varies by browser. No new mutation command or schema.
