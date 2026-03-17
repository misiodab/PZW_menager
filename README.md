# PZW Platform API (backend)

Backend skeleton dla systemu zarządzania PZW.

## Stack

- NestJS + TypeScript
- PostgreSQL + PostGIS
- Prisma
- JWT (access + refresh)
- REST + Swagger UI

## Wymagania lokalne

- Node.js (LTS)
- Docker Desktop (do Postgres/Redis)

## Szybki start

Skopiuj env:

```bash
copy .env.example .env
```

Uruchom bazę i Redis:

```bash
docker compose up -d
```

Zainstaluj zależności:

```bash
npm install
```

Wygeneruj Prisma Client:

```bash
npm run prisma:generate
```

Zrób migrację i seed ról:

```bash
npm run prisma:migrate
npm run db:seed
```

Uruchom API w dev:

```bash
npm run start:dev
```

Swagger UI:

- `http://localhost:3000/swagger`

## Endpointy (MVP)

- `POST /auth/register` (public)
- `POST /auth/login` (public)
- `POST /auth/refresh` (public)
- `GET /users/me` (JWT)
- `GET /admin/users` (JWT + role)

## Role (seed)

Seed tworzy role:

- `SUPER_ADMIN`
- `DISTRICT_ADMIN`
- `OFFICE_OPERATOR`
- `GUARD`
- `CLUB_MANAGER`
- `ANGLER`

Nowy użytkownik z rejestracji dostaje domyślnie rolę `ANGLER`.

## Konfiguracja

Zmienne środowiskowe w `.env`:

- `DATABASE_URL`
- `DIRECT_URL` (do migracji Prisma)
- `REDIS_URL`
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
- `JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN`
- `PORT`

Uwaga: jeśli używasz Supabase i masz już tabele w `public`, ustaw w `DATABASE_URL` np. `?schema=pzw`, żeby uniknąć konfliktów (migracje utworzą świeże tabele w schemacie `pzw`).
Uwaga 2 (Supabase): migracje Prisma rób przez `DIRECT_URL` (np. Supabase *Session pooler* / direct connection), a `DATABASE_URL` może zostać na poolerze (Transaction/pgBouncer) dla aplikacji.

## Struktura modułów

`src/modules`:

- `auth`
- `users`
- `roles`
- `districts` (placeholder)
- `clubs` (placeholder)
- `memberships` (placeholder)

