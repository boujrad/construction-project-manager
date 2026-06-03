# Construction Project Manager Morocco

MVP cohérent avec la conversation Qwen : plateforme web SaaS multi-tenant pour piloter des projets de construction au Maroc, initialement le projet **Construction 5 Villas Marrakech**.

## Stack

- Monorepo Turborepo
- Backend NestJS
- Frontend Next.js
- Prisma + PostgreSQL
- RBAC rôles + permissions
- Docker Compose pour PostgreSQL
- Préparation GitHub Actions

## Modules MVP

- Tenants / SaaS multi-entreprise
- Projets
- Villas / unités de projet
- Intervenants
- Lots / corps de métier
- Tâches / planning / Gantt-ready
- Documents S3-ready avec versioning et validation
- Réserves, non-conformités et inspections
- Réunions / PV
- Contrats, budgets, factures, paiements
- Notifications

## Démarrage local

```bash
pnpm install
cp .env.example .env
docker compose up -d
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Comptes seed :

- `admin@cpm.ma` / `SuperAdmin2024!`
- `chef@cpm.ma` / `SuperAdmin2024!`

## Structure

```text
apps/backend     API NestJS
apps/frontend    Interface Next.js
packages/db      Prisma schema + seed
packages/config  configuration partagée
```
