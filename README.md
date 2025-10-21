# BrewLedger — Monorepo (Starter)

This is a minimal, runnable scaffold for the BrewLedger MVP described in our spec. It includes:
- **apps/**: `web` (Next.js), `mobile` (Expo), `admin` (Next.js), `api` (NestJS)
- **packages/**: shared `ui`, `types`, `config`, `utils`
- **services/**: `ocr-worker` (stub), `pos-adapters/clover` (stub)
- **infra/**: Prisma schema, Docker Compose for Postgres/Redis/OpenSearch
- **docs/**: OpenAPI stub

## Quick start

1) Install prerequisites:
- Node 20+, pnpm 9+, Docker Desktop

2) Clone and install:
```bash
pnpm i
```

3) Start infra (database, cache, search):
```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

4) Setup database:
```bash
cp .env.example .env
pnpm --filter api prisma:dev
```

5) Run services:
```bash
pnpm --filter api dev
pnpm --filter web dev
pnpm --filter mobile start
```

See `docs/api/openapi.yaml` for initial endpoints and `infra/db/schema.prisma` for the MVP schema.
