# SE2 handoff: building the Card Clash frontend

## Connection

| Item | Value |
|---|---|
| Base URL (production) | Not yet deployed |
| Base URL (local) | `http://localhost:3001/api/v1` |
| Contract | Hub Contract v1.3; Swagger UI at `/docs/`; OpenAPI file at `src/docs/openapi.yaml` |
| CORS | Add the deployed frontend's exact origin to the backend's `CORS_ORIGINS` environment variable. Include the protocol and domain, without an API path. |
| Login | Use `POST /auth/login` with the account credentials. Keep the returned authentication token and send it with protected requests using `Authorization: Bearer <token>`. If the API returns `401 Unauthorized`, check the token and log in again. |
| First request | A free hosting service may take time to wake up after inactivity. The first request can be slower than later requests. Show a loading state and allow the user to retry if the request times out. |

## Screens and the endpoints they use

| Screen | Endpoints |
|---|---|
| Register and Login | `POST /auth/register`, `POST /auth/login` |
| Player Lobby | `POST /sessions/:code/players`, `GET /sessions/:code/players`, `GET /sessions/:code` |
| Host Dashboard | `POST /sessions`, `GET /sessions/:code`, `PATCH /sessions/:code` |
| Question Set Management | `GET /question-sets`, `POST /question-sets`, `GET /question-sets/:id`, `PATCH /question-sets/:id`, `DELETE /question-sets/:id` |
| User and Account Management | `GET /users`, `PATCH /users/:id/role` |
| Results | `GET /results` |

Check the OpenAPI contract and Swagger UI before implementing each screen. Confirm the required request body, response fields, authentication requirements, and allowed roles.

## Known limits and the SE2 backlog

1. **Frontend integration:** Build the player, host, and admin screens and connect them to the existing API endpoints.
2. **Live game experience:** Implement the game interface, question display, answer submission, score updates, HP display, and Power Card interactions according to the agreed game rules.
3. **Error and loading states:** Handle slow server responses, expired tokens, validation errors, unavailable sessions, and network failures.
4. **API verification:** Test each frontend workflow against the deployed API and report missing endpoints or contract mismatches to the backend team.
5. **Responsive design:** Make the frontend usable on desktop and mobile screens.

## Handoff notes

- Use the OpenAPI specification as the source of truth for request and response formats.
- Do not expose secret environment variables, database credentials, or the Hub API key in frontend code.
- Keep the production API URL in frontend environment configuration.
- Ask the backend team before changing endpoint names, request formats, or response structures.