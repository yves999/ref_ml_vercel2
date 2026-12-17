# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

"Ref Client" — an internal partner/contract referential app (France Travail / ex-Pôle Emploi partenaires-habilitations). Code, identifiers, UI text and SQL are in French. Two independent npm projects plus SQL scripts:

- `ref_client_backend/` — Express + TypeScript REST API over MySQL/TiDB (`mysql2`)
- `ref_client_frontend/` — Angular 14 SPA (Angular Material, ng-bootstrap, ng2-charts, exceljs/xlsx)
- `sql/` — `createAllTables.sql`, `dropAllTables.sql`, `initialSetup.sql` (creates the `refClient` DB/user) and `insert_dummies/` seed data

The root `package.json` only holds a few stray deps; install and run each subproject separately. `.nvrmc` (sic) files pin Node v14.16.0.

## Commands

Backend (`cd ref_client_backend`):
- `npm run dev` — nodemon on `src/index.ts`
- `npm run compile` → `dist/`, `npm start` runs `dist/index.js`. Do **not** rename this back to `build`: on Vercel, a `build` script makes the Express preset deploy the `tsc` output from `dist/` at the function root while `node_modules` stays under `ref_client_backend/`, so every request crashes with `Cannot find module 'body-parser'`. Without it, Vercel compiles `src/index.ts` itself.
- `npm run test:tidb` — standalone TiDB connectivity check (`src/testTidb.ts`)
- The `test`/`test:unit`/`test:int` scripts reference Jest, but Jest is not installed and no backend tests exist. `.eslintrc.js` references plugins that aren't installed either, so lint is effectively unconfigured.

Frontend (`cd ref_client_frontend`):
- `npm start` / `ng serve` — dev server on http://localhost:4200 (development config)
- `npm run build` — `ng build`, production config by default (`defaultConfiguration` in `angular.json`), which swaps in `environment.prod.ts`. Vercel runs this; without the production config the deployed app calls `http://localhost:80`.
- `ng test` — Karma/Jasmine; single spec: `ng test --include src/app/login/login.component.spec.ts`. The `*.spec.ts` files are mostly CLI-generated stubs.

## Architecture

### Request flow
Every backend router is mounted in `ref_client_backend/src/index.ts` under `/backend/<feature>` (one `src/routes/<feature>.routes.ts` per feature). Routes build raw SQL strings (values interpolated directly into template literals) and call `database.query(...)` with callbacks, then `response.send({ message, data })` — the `ApiResponse` shape in `src/models/api.models.ts`.

Each frontend feature folder generally has a component plus a `<feature>-api.service.ts` that calls the matching `/backend/<feature>` routes. Services compute their base URL as `environment.production ? "" : http://${HOST}:${PORT}` from `src/environments/environment*.ts` — so in production calls are same-origin `/backend/...`, and in dev they go to `localhost:80` (set the backend's `PORT=80` or change `environment.ts`; backend defaults to 8000).

Numbered variants (`commentaire2/3`, `operationexcel2..6`, `histogramme2/3`, `modificationMotPasse3/4`, `suiviActions2`) are separate screens/endpoints, not versions — check `app-routing.module.ts` and `src/index.ts` before assuming one is dead. Large amounts of commented-out code are normal throughout.

### Shared models
`src/models/*` in the backend is shared with the frontend via the `@sharedModels/*` tsconfig path alias (frontend `tsconfig.json` points to `../ref_client_backend/src/models/*`). Changing a model affects both apps.

### Database selection
`src/database.ts` picks the connection by `DB_PROVIDER` (default `mysql`):
- `mysql` → `databaseConnection.ts`, which despite the name currently creates a **TiDB pool** using `TIDB_HOST/USER/PASSWORD/DATABASE/PORT` with SSL.
- `tidb` → `tidbConnection.ts`, a single TiDB connection using the CA at `certs/tidb-ca.pem`.

The `DATABASE_*` variables in `.env.example` belong to the older local-MySQL setup and are no longer read. Env vars are loaded with `dotenv` from `ref_client_backend/.env`.

### Deployment
- **Vercel** (current): root `vercel.json` defines two services — `/backend/*` → backend (`api/index.ts` re-exports the Express app; `app.listen` is skipped when `VERCEL` is set, and CORS is opened), everything else → the Angular build with SPA rewrite to `index.html`. Outside Vercel, CORS only allows `http://${FRONTEND_ADDRESS}:${FRONTEND_PORT}`.
- **GitLab CI** (legacy, `.gitlab-ci.yml`): pushes to `develop`/`main` SSH into recette/prod servers and run `docker compose restart`; no build or test steps.

The default/working branch is `develop`.
