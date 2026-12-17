# User guide: Card Clash API

How each kind of user works with the Card Clash API.

Not yet deployed — local API base path: /api/v1

Every endpoint can be tried in Swagger UI at `/docs/`.

## Players

1. **Create an account.** Send a `POST /auth/register` request with the required account details.
2. **Log in.** Send `POST /auth/login` with your `school_id` and password. Save the returned token.
3. **Access protected endpoints.** Include the token in the request header:
   `Authorization: Bearer <token>`
4. **Join a game.** Enter the host's join code using `POST /sessions/:code/players`. Provide a nickname when required.
5. **Rejoin a game.** If the same account has already joined that session, the API recognizes the existing player and returns a successful rejoin response instead of creating another player.
6. **Check the lobby.** Use `GET /sessions/:code/players` to view the players who joined.

A player is considered completed when the finished-game results record their `completed` value as `true`. Completed players receive a rank based on their score. Players with equal scores share the same rank.

## Hosts

1. **Prepare game content.** Create and manage question sets through the `/question-sets` endpoints. These endpoints require a HOST or ADMIN account.
2. **Start a lobby.** Send `POST /sessions` to create a game session. The response provides the session information, including its join code.
3. **Share the code.** Give the join code to players so they can join the lobby.
4. **Manage the session.** Use `GET /sessions/:code` to view session information and `PATCH /sessions/:code` to update its status.
5. **Finish the game.** Complete the game through the supported game-session workflow. Finished games can then be included in the results provided to the Library Game Hub.

## Admins

Administrators can view registered accounts using `GET /users` and update another user's role using `PATCH /users/:id/role`.

These endpoints require an ADMIN account. An administrator cannot change their own role through this endpoint.

The first administrator account must be provisioned by the system owner or through the project's authorized setup process. Do not assume that a newly registered account automatically becomes an administrator.

## The Library Game Hub

The Library Game Hub retrieves finished-game results using:

`GET /results`

The request must include the configured library key in this header:

`X-Hub-Key: <HUB_API_KEY>`

An optional `since` query parameter filters results by completion date and time. For example:

`GET /results?since=2026-10-20T00:00:00Z`

The response includes the game slug, developer, generation timestamp, and finished games. Each finished game includes its session code, start and end timestamps, player records, scores, completion status, rankings, and podium.

Only requests with a valid Hub key can access this endpoint.

## When something goes wrong

The API returns errors in JSON format. Error responses generally include an `error` object with a machine-readable `code` and a human-readable `message`.

Common errors include:

| Code | Meaning | What to do |
|---|---|---|
| `INVALID_TOKEN` | The login token is invalid or expired. | Log in again and use the new token. |
| `HUB_KEY_REQUIRED` | The Hub key is missing or incorrect. | Check the `X-Hub-Key` header. |
| `SESSION_NOT_FOUND` | The join code does not match a session. | Check the code with the host. |
| `SESSION_ALREADY_STARTED` | The session is no longer accepting new players. | Ask the host about the current game status. |
| `PLAYER_NICKNAME_CONFLICT` | Another player is using the nickname in that session. | Choose a different nickname. |
| `INVALID_SINCE` | The `since` value is not a valid date and time. | Use a valid ISO 8601 date-time value. |

For other errors, check the HTTP status, error code, and message returned by the API. You can also use Swagger UI at `/docs/` to review available endpoints and request requirements.