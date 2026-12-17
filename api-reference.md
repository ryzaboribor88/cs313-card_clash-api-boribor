# API reference: Card Clash API 1.0.0

Generated from `src/docs/openapi.yaml` by `npm run docs:api`. Base URL: `/api/v1`. Try every endpoint in Swagger UI at `/api/v1/docs/`.

Every error answers `{ "error": { "code": "...", "message": "..." } }`. "Login" means the header `Authorization: Bearer <token>`.

## Hub Contract

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/health` | Check API and database health | nothing | 200, 503 |
| GET | `/game-info` | Get Card Clash game information | nothing | 200 |
| GET | `/results` | Retrieve finished games and player rankings | X-Hub-Key | 200, 400, 401 |

## Accounts

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/auth/register` | Register a PLAYER account | nothing | 201, 400, 409 |
| POST | `/auth/login` | Log in with school ID and password | nothing | 200, 400, 401 |
| GET | `/auth/me` | Get the authenticated account | login | 200, 401 |

## Users

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/users` | List all users | login | 200, 401, 403 |
| PATCH | `/users/{id}/role` | Change a user's role | login | 200, 400, 401, 403, 404, 409 |

## Question Sets

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/question-sets` | List question sets with pagination and sorting | login | 200, 400, 401, 403 |
| POST | `/question-sets` | Create a question set | login | 201, 400, 401, 403 |
| GET | `/question-sets/{id}` | Get a question set by ID | login | 200, 400, 401, 403, 404 |
| PATCH | `/question-sets/{id}` | Update a question set | login | 200, 400, 401, 403, 404 |
| DELETE | `/question-sets/{id}` | Delete a question set | login | 204, 400, 401, 403, 404 |
| POST | `/question-sets/{id}/cover` | Upload a question set cover image | login | 200, 400, 401, 403, 404, 413 |

## Sessions

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/sessions` | Create a game session lobby | login | 201, 400, 401, 403, 404 |
| GET | `/sessions/{code}` | Get a session by its six-digit code | nothing | 200, 400, 404 |
| PATCH | `/sessions/{code}` | Update the session status | login | 200, 400, 401, 403, 404, 409 |

## Players

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/sessions/{code}/players` | List players in a session | nothing | 200, 400, 404 |
| POST | `/sessions/{code}/players` | Join a session as a player | login | 200, 201, 400, 401, 404, 409 |

