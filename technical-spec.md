# Technical Specification: Card Clash API

Version 1.0.0, SE1 final build. Developer: Ryzamicaela Boribor (ryzaboribor88), BSCS 3-2. Group: Group 2 (3-2).
## 1. Purpose and scope

Card Clash is a competitive educational card game where individual players or teams answer questions, earn points, manage health points, and use special Power Cards during a game session.

The game is hosted by a registered host. Players join a session using a unique join code. The Library Game Hub can read game information and available game resources through the API.

SE1 covers the backend application, including REST API endpoints, database models, authentication, validation, game-session management, and documentation. SE2 will add the frontend interface that communicates with the backend API.

## 2. Architecture

![Architecture](diagrams/architecture.png)

A request enters the Express application through the configured middleware. The request is routed to the appropriate route handler, validated, and passed to the controller. The controller coordinates the service layer, which handles application logic and database operations through Sequelize models. The response is returned to the client in JSON format. Centralized error-handling middleware processes application errors.

| Layer | Folder | Responsibility | Never |
|---|---|---|---|
| Routes | `src/routes` | Defines API endpoints and connects requests to controllers. | Contain database queries or business rules. |
| Validators | `src/validators` | Checks request data and validates input before processing. | Handle database operations or send responses directly. |
| Controllers | `src/controllers` | Handles HTTP requests, calls services, and sends responses. | Contain complex business logic or direct database implementation. |
| Services | `src/services` | Implements application and game business rules. | Handle Express request and response objects directly. |
| Repositories | `src/repositories` | Organizes database access and data retrieval operations. | Handle HTTP responses or presentation logic. |
| Models | `src/models` | Defines Sequelize models, fields, and database relationships. | Handle route handling or user-interface logic. |

## 3. Data

The database contains 20 tables covering users, question sets, questions, game sessions, participants, players, cards, answers, power cards, revivals, and game results.

See the [Data Dictionary](data-dictionary.md) for the complete list of tables, columns, data types, relationships, and descriptions.

![ERD](diagrams/erd.png)

The database uses primary keys to identify records and foreign keys to maintain relationships between related tables. UNIQUE constraints protect fields such as user school IDs, email addresses, and game join codes from duplicate values.

Additional validation rules are enforced by the application. The corresponding constraint mappings should be documented in `constraint-map.js` and checked against the actual database migrations.

## 4. Security

| Concern | Decision |
|---|---|
| Passwords | Passwords must be stored as hashes rather than plain text. The `password_hash` column stores the hashed password. |
| Login and tokens | Authentication is handled through the API authentication mechanism. Protected endpoints require an authenticated user. |
| Roles | Role-based access control distinguishes users such as HOST, PLAYER, and ADMIN where applicable. |
| Input | Request data is validated before being processed to prevent invalid input from reaching application logic. |
| Your game's trust boundary | The server is responsible for validating player actions, checking permissions, applying game rules, and storing scores and results. Clients must not be trusted to determine final game outcomes. |
| Browsers (CORS) | Cross-Origin Resource Sharing is configured through the application's allowed-origin settings. |
| The Hub | The API provides documented endpoints for authorized clients and the Library Game Hub to retrieve supported game information and resources. |

## 5. Quality

Automated quality checks are provided through the project's Jest test suite and the `npm run check` script.

- Jest unit tests: [TO CONFIRM]
- Jest HTTP/integration tests: [TO CONFIRM]
- Line coverage: [TO CONFIRM]
- Postman requests executed successfully: [TO CONFIRM]
- Postman test results: [TO CONFIRM]
- Automatic check result (`npm run check`): [TO CONFIRM]

Test counts and coverage must reflect the actual test and coverage reports. Postman results must reflect the latest completed collection run.

## 6. Deployment

The application is designed to run as a Node.js Express web service with a Sequelize-compatible database.

- Hosting platform: Render [TO CONFIRM]
- Database: [TO CONFIRM]
- Start command: `npm start`
- API base URL: [INSERT LIVE API ADDRESS]
- Health endpoint: `/api/v1/health`
- API documentation: `/docs/`
- Free-plan limitations: Service availability and performance may be affected by the hosting provider's free-plan restrictions.

The production environment must provide the required database connection and environment variables before the service can start successfully.

## 7. Decisions and their reasons

| Decision | Reason | Alternative not taken |
|---|---|---|
| Use Node.js and Express for the backend. | Provides a structured way to build REST API endpoints using JavaScript. | Building the backend with a different server framework. |
| Use Sequelize ORM for database access. | Provides models, relationships, and migration support for managing database structure. | Writing all database operations as raw SQL queries. |
| Separate routes, controllers, services, and models. | Keeps HTTP handling, business logic, and database responsibilities organized. | Putting all application logic in route files. |
| Use centralized error handling. | Keeps API error responses consistent and easier to maintain. | Handling every application error separately in each route. |
| Use role-based access control. | Restricts protected operations according to the user's assigned role. | Allowing every authenticated user to access all endpoints. |