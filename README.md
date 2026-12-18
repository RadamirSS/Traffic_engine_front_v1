# Traffic Engine v1 — commercial frontend showroom

Standalone website marketing operations, content, campaign control, CRM fixtures, billing and authorized sandbox QA. This is a browser-local demonstration for product review and backend planning, **not a live marketing, payment or device service**.

## Start here
- [Master Development Plan](docs/MASTER_DEVELOPMENT_PLAN.md)
- [Product specification](docs/PRODUCT_SPEC.md)
- [Implementation status](docs/STATUS.md)
- [Stage 7 product architecture](docs/UX_ARCHITECTURE.md)
- [Design system v2](docs/DESIGN_SYSTEM_V2.md)
- [Stage 9 implementation and release report](docs/reports/stage-9.md)
- [Release candidate guide](docs/RELEASE_CANDIDATE_V2.md)
- [Stage 8 implementation report](docs/reports/stage-8.md)
- [Business and Marketing workflow guide](docs/WORKSPACE_UX_V2.md)
- [Stage 7 implementation report](docs/reports/stage-7.md)
- [Stage 6 release report](docs/reports/stage-6.md)
- [Backend handover](docs/BACKEND_HANDOVER.md)
- [Backend implementation backlog](docs/BACKEND_BACKLOG.md)
- [Action inventory](docs/ACTION_INVENTORY.md)
- [OpenAPI draft](contracts/openapi.json)
- [Acceptance gates](docs/ACCEPTANCE.md)
- [Repository instructions](AGENTS.md)

## Local run
Node 22.16.0 and pnpm 10.11.0.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Browse the public product pages, pricing or five guided demo journeys. Choose Business App, Marketing Studio, Agency App or Control Center from the launcher. Advanced demo roles remain available. Marketing Studio has canonical /studio routes; prior /admin marketing URLs remain compatible. Guided steps navigate between existing interfaces; they do not automatically execute mutations. The demo reset requires confirmation and restores only local domain data and guided/quote session state. Locale and theme remain. No actual provider calls, credentials or customer information should be entered.

## Verify
```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install --with-deps chromium
pnpm test:e2e
```

Review the CI evidence and release report for exact results. Browser-local authorization is a UX fixture, not a production security boundary. Prices and outcomes are illustrative. No live services or deployment are implied by a successful build.
