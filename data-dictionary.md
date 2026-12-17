# Data Dictionary

Generated from Sequelize migration files on 2026-12-17.

Total tables detected: 20

### `aid_requests`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the aid request. |
| `session_id` | INTEGER | no | FK → game_sessions.id | Game session in which the aid request was created. |
| `requester_id` | INTEGER | no | FK → participants.id | Participant requesting assistance. |
| `target_id` | INTEGER | no | FK → participants.id | Participant targeted by the aid request. |
| `status` | STRING(20) | no | | Current status of the aid request. |
| `expires_at` | DATE | no | | Date and time when the aid request expires. |

### `answers`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the recorded answer. |
| `session_id` | INTEGER | no | FK → game_sessions.id | Game session where the answer was submitted. |
| `card_id` | INTEGER | no | FK → cards.id | Card associated with the answered question. |
| `participant_id` | INTEGER | no | FK → participants.id | Participant who submitted the answer. |
| `player_id` | INTEGER | no | FK → players.id | Player who submitted the answer. |
| `selected_choice` | INTEGER | no | | Index of the answer choice selected by the player. |
| `correct` | BOOLEAN | no | | Indicates whether the submitted answer is correct. |
| `points_earned` | INTEGER | no | | Points earned from the submitted answer. |
| `hp_change` | INTEGER | no | | Change in the participant's health points resulting from the answer. |
| `answered_at` | DATE | no | | Date and time when the answer was submitted. |

### `cards`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the card. |
| `deck_id` | INTEGER | no | FK → decks.id | Deck containing the card. |
| `color` | STRING(10) | no | | Color assigned to the card. |
| `card_type` | STRING(10) | no | | Category or type of the card. |
| `position` | INTEGER | no | | Position of the card within its deck. |
| `status` | STRING(20) | no | | Current status of the card. |
| `question_card_id` | INTEGER | yes | FK → question_cards.id | Associated question card, when applicable. |
| `power_card_id` | INTEGER | yes | FK → power_cards.id | Associated power card, when applicable. |

### `choices`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the answer choice. |
| `question_id` | INTEGER | no | FK → questions.id | Question to which the choice belongs. |
| `choice_index` | INTEGER | no | | Position or index of the choice among the question's options. |
| `choice_text` | TEXT | no | | Text displayed for the answer choice. |
| `is_correct` | BOOLEAN | no | | Indicates whether the choice is the correct answer. |

### `comeback_cards`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the comeback card. |
| `challenge_id` | INTEGER | no | FK → comeback_challenges.id | Comeback challenge associated with the card. |
| `question_id` | INTEGER | no | FK → questions.id | Question assigned to the comeback card. |
| `fixed_points` | INTEGER | no | | Fixed points associated with the card. |
| `status` | STRING(20) | no | | Current status of the comeback card. |

### `comeback_challenges`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the comeback challenge. |
| `revival_id` | INTEGER | no | FK → revivals.id | Revival record associated with the challenge. |
| `participant_id` | INTEGER | no | FK → participants.id | Participant assigned to the comeback challenge. |
| `time_limit_sec` | INTEGER | no | | Time limit for completing the challenge, in seconds. |
| `points_lost` | INTEGER | no | | Points lost before or during the challenge. |
| `points_recovered` | INTEGER | no | | Points recovered through the challenge. |
| `status` | STRING(20) | no | | Current status of the comeback challenge. |
| `started_at` | DATE | yes | | Date and time when the challenge started. |
| `ended_at` | DATE | yes | | Date and time when the challenge ended. |

### `decks`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the card deck. |
| `participant_id` | INTEGER | no | FK → participants.id | Participant who owns or uses the deck. |
| `status` | STRING(20) | no | | Current status of the deck. |

### `game_results`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the game result record. |
| `session_id` | INTEGER | no | FK → game_sessions.id | Game session associated with the result. |
| `participant_id` | INTEGER | no | FK → participants.id | Participant whose result is recorded. |
| `final_score` | INTEGER | no | | Participant's final score. |
| `final_hp` | INTEGER | no | | Participant's remaining health points at the end of the game. |
| `correct_answers` | INTEGER | no | | Total number of correctly answered questions. |
| `wrong_answers` | INTEGER | no | | Total number of incorrectly answered questions. |
| `power_cards_used` | INTEGER | no | | Number of power cards used by the participant. |
| `revivals_used` | INTEGER | no | | Number of revivals used by the participant. |
| `comeback_points` | INTEGER | no | | Points earned through comeback activities. |
| `final_status` | STRING(20) | no | | Participant's final game status. |

### `game_sessions`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the game session. |
| `join_code` | STRING(6) | no | UNIQUE | Unique code used by players to join the session. |
| `question_set_id` | INTEGER | no | FK → question_sets.id | Question set selected for the game session. |
| `host_id` | INTEGER | no | FK → users.user_id | User who hosts the game session. |
| `mode` | STRING(10) | no | | Game mode selected for the session. |
| `status` | STRING(20) | no | | Current status of the game session. |
| `started_at` | DATE | yes | | Date and time when the game session started. |
| `ended_at` | DATE | yes | | Date and time when the game session ended. |
| `current_question_index` | INTEGER | no | | Index of the current question in the session. |
| `created_at` | DATE | no | | Date and time when the session record was created. |
| `updated_at` | DATE | no | | Date and time when the session record was last updated. |

### `participant_members`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the participant membership record. |
| `participant_id` | INTEGER | no | FK → participants.id | Participant group associated with the membership. |
| `player_id` | INTEGER | no | FK → players.id | Player included in the participant group. |

### `participant_power_cards`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the participant's power card record. |
| `participant_id` | INTEGER | no | FK → participants.id | Participant who owns the power card. |
| `power_card_id` | INTEGER | no | FK → power_cards.id | Type of power card acquired. |
| `acquired_card_id` | INTEGER | yes | FK → cards.id | Game card through which the power card was acquired, when applicable. |
| `status` | STRING(20) | no | | Current status of the participant's power card. |
| `stored_at` | DATE | no | | Date and time when the power card was stored. |

### `participants`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the participant. |
| `session_id` | INTEGER | no | FK → game_sessions.id | Game session in which the participant is registered. |
| `type` | STRING(10) | no | | Indicates the participant category, such as an individual or team. |
| `name` | STRING(50) | no | | Display name of the participant. |
| `score` | INTEGER | no | | Participant's current game score. |
| `hp` | INTEGER | no | | Participant's current health points. |
| `revival_count` | INTEGER | no | | Number of revivals associated with the participant. |
| `status` | STRING(20) | no | | Current participation or game status. |

### `players`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the player record. |
| `session_id` | INTEGER | no | FK → game_sessions.id | Game session joined by the player. |
| `user_id` | INTEGER | no | FK → users.user_id | Registered user associated with the player. |
| `nickname` | STRING(30) | no | | Name displayed for the player during the game. |
| `score` | INTEGER | no | | Player's current score. |
| `last_seen_at` | DATE | no | | Date and time when the player was last recorded as active. |
| `created_at` | DATE | no | | Date and time when the player record was created. |
| `updated_at` | DATE | no | | Date and time when the player record was last updated. |

### `power_cards`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the power card type. |
| `name` | STRING(50) | no | | Name of the power card. |
| `type` | STRING(20) | no | | Category of the power card. |
| `description` | TEXT | yes | | Optional explanation of the power card. |
| `effect` | STRING(50) | no | | Effect or action associated with the power card. |

### `question_cards`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the question card. |
| `question_id` | INTEGER | no | FK → questions.id | Question assigned to the card. |
| `difficulty` | STRING(10) | no | | Difficulty level of the question card. |
| `team_points` | INTEGER | no | | Points awarded for the question in team mode. |
| `solo_points` | INTEGER | no | | Points awarded for the question in solo mode. |

### `question_sets`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the question set. |
| `host_id` | INTEGER | no | FK → users.user_id | User who created or owns the question set. |
| `title` | STRING(100) | no | | Title of the question set. |
| `description` | TEXT | yes | | Optional description of the question set. |
| `subject` | STRING(50) | yes | | Subject or academic area covered by the question set. |
| `grade_level` | STRING(30) | yes | | Intended grade level for the question set. |
| `is_public` | BOOLEAN | no | | Indicates whether the question set is publicly accessible. |
| `created_at` | DATE | no | | Date and time when the question set was created. |
| `updated_at` | DATE | no | | Date and time when the question set was last updated. |
| `cover_url` | STRING(255) | yes | | Optional URL of the question set's cover image. |

### `questions`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the question. |
| `question_set_id` | INTEGER | no | FK → question_sets.id | Question set containing the question. |
| `text` | TEXT | no | | Main text or content of the question. |
| `type` | STRING(20) | no | | Type or format of the question. |
| `time_limit_sec` | INTEGER | no | | Allowed answering time, in seconds. |
| `difficulty` | STRING(10) | no | | Difficulty level assigned to the question. |

### `revivals`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the revival record. |
| `aid_request_id` | INTEGER | no | FK → aid_requests.id | Aid request associated with the revival. |
| `aiding_participant_id` | INTEGER | no | FK → participants.id | Participant providing assistance in the revival. |
| `outcome` | INTEGER | no | | Numeric value recording the revival outcome. |
| `revival_cost` | INTEGER | no | | Cost associated with the revival. |
| `points_before_revival` | INTEGER | no | | Participant's points before the revival was processed. |
| `points_retained` | INTEGER | no | | Points retained after the revival. |
| `points_transferred` | INTEGER | no | | Points transferred as part of the revival. |
| `processed_at` | DATE | no | | Date and time when the revival was processed. |

### `seat`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the seat record. |
| `game` | INTEGER | no | FK → game_sessions.id | Game session associated with the seat. |
| `user_id` | INTEGER | no | FK → users.user_id | User assigned to the seat. |
| `nickname` | STRING(30) | no | | Nickname displayed for the user. |
| `score` | INTEGER | no | | Score recorded for the user in the game. |
| `seat_number` | INTEGER | yes | | Assigned seat number, when available. |
| `joined_at` | DATE | no | | Date and time when the user joined the game. |

### `users`

| Column | Type | Null | Keys and rules | Description |
|---|---|---|---|---|
| `user_id` | INTEGER | unspecified | PK; Auto increment | Unique identifier for the user account. |
| `school_id` | STRING(30) | no | UNIQUE | Unique school identification number assigned to the user. |
| `full_name` | STRING(100) | no | | User's complete name. |
| `email` | STRING(100) | no | UNIQUE | User's unique email address. |
| `role` | STRING(20) | no | | User's assigned role and access level in the application. |
| `created_at` | DATE | no | | Date and time when the user account was created. |
| `password_hash` | STRING(60) | yes | | Hashed password used for account authentication. |