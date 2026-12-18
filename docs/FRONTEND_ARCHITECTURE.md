# Frontend architecture

## Layout
src/app contains public and workspace routes; src/components/ui shared primitives; src/features contains admin, client, partner, campaigns, content, media, analytics, devices, qa, jobs, billing, integrations, automation and settings. src/domain owns types, schemas, policies and transitions. src/demo owns seed, repository, adapter, clock and scenario controls. src/i18n owns locale dictionaries. tests/unit and tests/e2e own verification. contracts/ contains future OpenAPI draft from stage 5.

Use Next.js App Router, React, strict TypeScript, Tailwind, shadcn-compatible primitives, Lucide, Recharts, Zustand, React Hook Form and Zod. Pin compatible versions and Node LTS/pnpm in stage 1. Do not create server routes that execute real actions. Client components call typed asynchronous repository interface; replace mock adapter later rather than rewriting UI. No external network calls in demo workflows; bundle assets locally.

## Persistence and state
Deterministic seed with schemaVersion and fixture clock, stable IDs, entity revisions and tenant ownership. Use IndexedDB for domain state and local asset blobs; localStorage for preferences and small bootstrap metadata. BroadcastChannel or storage event for invalidation; transactional revision checks prevent silent lost updates. Same origin only. Reset requires confirmation and only clears namespaced demo data. Export sanitizes fixtures. Handle storage failure/quota and unsupported migrations. Never store real tokens or customer data. Demo roles and authorization are UX simulations, not security boundaries.

## Visual system
Neutral premium B2B design, semantic status colors, consistent spacing and typography, responsive sidebar, mobile drawer, tables with accessible overflow or cards, keyboard focus, dialog focus restoration, reduced motion. Light/dark/system. EN fallback; EN IT RU UK FR DE ES selected by browser on first visit, explicit preference persists. All text, validation, status labels and formatting localized. UTC storage, locale dates, Europe/Rome fixture timezone, EUR minor units.

## Workflow
All mutations validated by domain policies, adapter and entitlement checks. Return typed error codes; surface pending, success, error, empty and stale states. Buttons cannot silently succeed. Derive charts from one fixture dataset. Record state-changing actions in audit log. Use controlled clock and deterministic event advancement instead of random analytics. Future backend owns authentication, authorization, money, tenant boundaries, provider secrets and actual side effects.

## Verification
pnpm lint, typecheck, test, build and test:e2e; CI on PR. Unit tests for policy/transitions/math; browser tests for journeys and locale/theme/viewport. Archive screenshots and report with exact SHA. No production claim from static preview.

## Stage 7 architecture
See [UX architecture v2](UX_ARCHITECTURE.md) and [Design System v2](DESIGN_SYSTEM_V2.md). app-navigation.ts defines the four app route/role registry. workspace.tsx resolves authorized scope once and passes projectId to the feature views. AttentionAdapter provides a read-only scoped task projection; ClientView adds projectCounts without changing schema or command contracts. The Studio shell maps to the existing internal workspace authorization. Do not introduce independent project selectors.
