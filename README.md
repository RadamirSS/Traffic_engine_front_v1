# Traffic Engine v1

Standalone frontend-first marketing and authorized mobile QA platform. Beauty CRM is the first planned integration; the business website is the conversion destination. Stage 1 provides the interactive foundation and shared local demo state; later feature modules are explicitly reserved.

## Start here
1. [Master Development Plan](docs/MASTER_DEVELOPMENT_PLAN.md)
2. [Product specification](docs/PRODUCT_SPEC.md)
3. [Frontend architecture](docs/FRONTEND_ARCHITECTURE.md)
4. [Domain and API contracts](docs/CONTRACTS.md)
5. [Billing](docs/BILLING.md)
6. [Acceptance](docs/ACCEPTANCE.md)
7. [Implementation status](docs/STATUS.md)
8. [Agent instructions](AGENTS.md)

Stage 1 acceptance is tracked in [the stage report](docs/reports/stage-1.md). No production backend, real providers, devices, charges or traffic generation are enabled. All future showroom metrics must be fictional and clearly labeled. Synthetic testing is isolated from marketing metrics and billing.

## Run locally

Requires Node 22.16.0 and pnpm 10.11.0.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000 and choose a fictional persona. For checks: pnpm lint, pnpm typecheck, pnpm test, pnpm build, pnpm exec playwright install chromium, pnpm test:e2e. Stage 1 is browser-local only; no real authentication or remote persistence. Reset clears demo domain fixtures; language/theme preferences remain.
