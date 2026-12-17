# Card Clash API

Backend API for **Card Clash**, a tournament game for the SorSU Bulan Campus library.

CS 313 Software Engineering 1, A.Y. 2026–2027.

- Developer: Ryza Micaela G. Boribor (`ryzaboribor88`), BSCS 3-2
- Group and game concept: Group 2 Card Clash

This is my own build of my group's game concept.

## Tech stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 22 LTS or newer |
| Web framework | Express |
| Database | PostgreSQL 16 or newer |
| ORM and migrations | Sequelize 6 with sequelize-cli |
| API documentation | OpenAPI and Swagger UI |

## Setup

```bash
git clone https://github.com/ryzaboribor88/cs313-card_clash-api-boribor.git
cd cs313-card_clash-api-boribor
npm install
```

Copy `.env.example` to `.env` and configure your own PostgreSQL credentials.

```bash
npm run db:create
npm run db:migrate
npm run db:seed
npm run db:check
npm run dev
```

The API runs locally at:

`http://localhost:3001/api/v1`

## Environment variables

| Key | Example | Purpose |
|---|---|---|
| NODE_ENV | development | Application environment |
| PORT | 3001 | Port used by the API |
| DB_HOST | 127.0.0.1 | PostgreSQL host |
| DB_PORT | 5432 | PostgreSQL port |
| DB_NAME | your_game_slug | Database name |
| DB_USER | postgres | Database user |
| DB_PASSWORD | (your own) | Database password. Never commit this. |
| HUB_API_KEY | dev-hub-key | Key used by the Library Game Hub |
| CORS_ORIGINS | http://localhost:5173 | Allowed frontend origins |

Use your actual deployment environment values in production. Never commit passwords, API keys, or other secrets.

## API documentation

- **Swagger UI:** `/docs/`
- **OpenAPI specification:** `src/docs/openapi.yaml`
- **API reference:** `docs/api-reference.md`
- **Data dictionary:** `docs/data-dictionary.md`
- **Technical specification:** `docs/technical-spec.md`
- **User guide:** `docs/user-guide.md`
- **SE2 handoff:** `docs/se2-handoff.md`

## API endpoints (Hub Contract v1.3)

Local base URL:

`http://localhost:3001/api/v1`

Production base URL:

`[INSERT LIVE API ADDRESS]/api/v1`

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | /health | Checks API and database availability | 200 |
| GET | /game-info | Returns game information and player limits | 200 |
| GET | /results | Returns finished game results for the Library Game Hub | 200 |
| GET | /question-sets | Lists available question sets | 200 |
| POST | /question-sets