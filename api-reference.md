# API reference: Card Clash API 1.0.0

Generated from `src/docs/openapi.yaml` by `npm run docs:api`. Base URL: `/api/v1`. Try every endpoint in Swagger UI at `/api/v1/docs/`.

Every error answers `{ "error": { "code": "...", "message": "..." } }`. "Login" means the header `Authorization: Bearer <token>`.

## Health

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/health` | Check API and database health | nothing | 200 |

## Game Info

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/game-info` | Get game information | nothing | 200 |

## Results

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/results` | Get finished game results | nothing | 200, 401 |

## Authentication

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/auth/register` | Register a user account | nothing | 201, 400, 409 |
| POST | `/auth/login` | Log in to an account | nothing | 200, 400, 401 |
| GET | `/auth/me` | Get the current authenticated user | nothing | 200, 401 |

## Question Sets

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/question-sets` | List question sets | nothing | 200, 401, 403 |
| POST | `/question-sets` | Create a question set | nothing | 201, 400, 401, 403 |
| GET | `/question-sets/{id}` | Get a question set | nothing | 200, 404 |
| PATCH | `/question-sets/{id}` | Update a question set | nothing | 200, 400, 404 |
| DELETE | `/question-sets/{id}` | Delete a question set | nothing | 200, 404 |
| POST | `/question-sets/{id}/cover` | Upload a question set cover image | nothing | 200, 400, 404 |

## Sessions

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/sessions` | Create a game session or lobby | nothing | 201, 400 |
| GET | `/sessions/{code}` | Get a game session by code | nothing | 200, 404 |
| PATCH | `/sessions/{code}` | Update a session status | nothing | 200, 400, 404 |

## Players

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/sessions/{code}/players` | List players in a session | nothing | 200, 404 |
| POST | `/sessions/{code}/players` | Join a game session | nothing | 201, 400, 404 |

## Users

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/users` | List all users | nothing | 200, 401, 403 |
| PATCH | `/users/{id}/role` | Change a user's role | nothing | 200, 400, 404, 409 |

