# Data Dictionary

Generated from project database migrations. Verify against the live database when available.

### `users`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `user_id` | INTEGER | No |  | PK; Auto increment | Stores registered accounts, identity, role, and authentication details. Field: user_id. |
| `school_id` | VARCHAR(30) | No |  |  | Stores registered accounts, identity, role, and authentication details. Field: school_id. |
| `full_name` | VARCHAR(100) | No |  |  | Stores registered accounts, identity, role, and authentication details. Field: full_name. |
| `email` | VARCHAR(100) | No |  |  | Stores registered accounts, identity, role, and authentication details. Field: email. |
| `role` | VARCHAR(20) | No | 'player' |  | Stores registered accounts, identity, role, and authentication details. Field: role. |
| `created_at` | TIMESTAMP | No | Sequelize.fn('now') |  | Stores registered accounts, identity, role, and authentication details. Field: created_at. |
| `password_hash` | VARCHAR(60) | Yes |  |  | Stores registered accounts, identity, role, and authentication details. Field: password_hash. |

### `question_sets`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores question collections created by hosts. Field: id. |
| `host_id` | INTEGER | No |  | FK → users.user_id | Stores question collections created by hosts. Field: host_id. |
| `title` | VARCHAR(100) | No |  |  | Stores question collections created by hosts. Field: title. |
| `description` | TEXT | Yes |  |  | Stores question collections created by hosts. Field: description. |
| `subject` | VARCHAR(50) | Yes |  |  | Stores question collections created by hosts. Field: subject. |
| `grade_level` | VARCHAR(30) | Yes |  |  | Stores question collections created by hosts. Field: grade_level. |
| `is_public` | BOOLEAN | No | false |  | Stores question collections created by hosts. Field: is_public. |
| `created_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores question collections created by hosts. Field: created_at. |
| `updated_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores question collections created by hosts. Field: updated_at. |
| `cover_url` | VARCHAR(255) | Yes |  |  | Stores question collections created by hosts. Field: cover_url. |

### `questions`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores questions belonging to a question set. Field: id. |
| `question_set_id` | INTEGER | No |  | FK → question_sets.id | Stores questions belonging to a question set. Field: question_set_id. |
| `text` | TEXT | No |  |  | Stores questions belonging to a question set. Field: text. |
| `type` | VARCHAR(20) | No |  |  | Stores questions belonging to a question set. Field: type. |
| `time_limit_sec` | INTEGER | No | 30 |  | Stores questions belonging to a question set. Field: time_limit_sec. |
| `difficulty` | VARCHAR(10) | No |  |  | Stores questions belonging to a question set. Field: difficulty. |

### `choices`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores answer choices for questions. Field: id. |
| `question_id` | INTEGER | No |  | FK → questions.id | Stores answer choices for questions. Field: question_id. |
| `choice_index` | INTEGER | No |  |  | Stores answer choices for questions. Field: choice_index. |
| `choice_text` | TEXT | No |  |  | Stores answer choices for questions. Field: choice_text. |
| `is_correct` | BOOLEAN | No | false |  | Stores answer choices for questions. Field: is_correct. |

### `power_cards`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores special power cards and their effects. Field: id. |
| `name` | VARCHAR(50) | No |  |  | Stores special power cards and their effects. Field: name. |
| `type` | VARCHAR(20) | No |  |  | Stores special power cards and their effects. Field: type. |
| `description` | TEXT | Yes |  |  | Stores special power cards and their effects. Field: description. |
| `effect` | VARCHAR(50) | No |  |  | Stores special power cards and their effects. Field: effect. |

### `game_sessions`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores game sessions, join codes, and session status. Field: id. |
| `join_code` | VARCHAR(6) | No |  |  | Stores game sessions, join codes, and session status. Field: join_code. |
| `question_set_id` | INTEGER | No |  | FK → question_sets.id | Stores game sessions, join codes, and session status. Field: question_set_id. |
| `host_id` | INTEGER | No |  | FK → users.user_id | Stores game sessions, join codes, and session status. Field: host_id. |
| `mode` | VARCHAR(10) | No |  |  | Stores game sessions, join codes, and session status. Field: mode. |
| `status` | VARCHAR(20) | No | 'LOBBY' |  | Stores game sessions, join codes, and session status. Field: status. |
| `started_at` | TIMESTAMP | Yes |  |  | Stores game sessions, join codes, and session status. Field: started_at. |
| `ended_at` | TIMESTAMP | Yes |  |  | Stores game sessions, join codes, and session status. Field: ended_at. |
| `current_question_index` | INTEGER | No | 0 |  | Stores game sessions, join codes, and session status. Field: current_question_index. |
| `created_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores game sessions, join codes, and session status. Field: created_at. |
| `updated_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores game sessions, join codes, and session status. Field: updated_at. |

### `seat`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores player seating information in a game. Field: id. |
| `game` | INTEGER | No |  | FK → game_sessions.id | Stores player seating information in a game. Field: game. |
| `user_id` | INTEGER | No |  | FK → users.user_id | Stores player seating information in a game. Field: user_id. |
| `nickname` | VARCHAR(30) | No |  |  | Stores player seating information in a game. Field: nickname. |
| `score` | INTEGER | No | 0 |  | Stores player seating information in a game. Field: score. |
| `seat_number` | INTEGER | Yes |  |  | Stores player seating information in a game. Field: seat_number. |
| `joined_at` | TIMESTAMP | No | Sequelize.fn('now') |  | Stores player seating information in a game. Field: joined_at. |

### `players`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores players who joined a game session. Field: id. |
| `session_id` | INTEGER | No |  | FK → game_sessions.id | Stores players who joined a game session. Field: session_id. |
| `user_id` | INTEGER | No |  | FK → users.user_id | Stores players who joined a game session. Field: user_id. |
| `nickname` | VARCHAR(30) | No |  |  | Stores players who joined a game session. Field: nickname. |
| `score` | INTEGER | No | 0 |  | Stores players who joined a game session. Field: score. |
| `last_seen_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores players who joined a game session. Field: last_seen_at. |
| `created_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores players who joined a game session. Field: created_at. |
| `updated_at` | TIMESTAMP | No | Sequelize.NOW |  | Stores players who joined a game session. Field: updated_at. |

### `participants`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores solo players or teams participating in a session. Field: id. |
| `session_id` | INTEGER | No |  | FK → game_sessions.id | Stores solo players or teams participating in a session. Field: session_id. |
| `type` | VARCHAR(10) | No |  |  | Stores solo players or teams participating in a session. Field: type. |
| `name` | VARCHAR(50) | No |  |  | Stores solo players or teams participating in a session. Field: name. |
| `score` | INTEGER | No | 0 |  | Stores solo players or teams participating in a session. Field: score. |
| `hp` | INTEGER | No | 3 |  | Stores solo players or teams participating in a session. Field: hp. |
| `revival_count` | INTEGER | No | 0 |  | Stores solo players or teams participating in a session. Field: revival_count. |
| `status` | VARCHAR(20) | No | 'active' |  | Stores solo players or teams participating in a session. Field: status. |

### `participant_members`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Links players to team participants. Field: id. |
| `participant_id` | INTEGER | No |  | FK → participants.id | Links players to team participants. Field: participant_id. |
| `player_id` | INTEGER | No |  | FK → players.id | Links players to team participants. Field: player_id. |

### `decks`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores card decks assigned to participants. Field: id. |
| `participant_id` | INTEGER | No |  | FK → participants.id | Stores card decks assigned to participants. Field: participant_id. |
| `status` | VARCHAR(20) | No | 'active' |  | Stores card decks assigned to participants. Field: status. |

### `question_cards`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Links questions to their card point values. Field: id. |
| `question_id` | INTEGER | No |  | FK → questions.id | Links questions to their card point values. Field: question_id. |
| `difficulty` | VARCHAR(10) | No |  |  | Links questions to their card point values. Field: difficulty. |
| `team_points` | INTEGER | No |  |  | Links questions to their card point values. Field: team_points. |
| `solo_points` | INTEGER | No |  |  | Links questions to their card point values. Field: solo_points. |

### `cards`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores playable cards in participant decks. Field: id. |
| `deck_id` | INTEGER | No |  | FK → decks.id | Stores playable cards in participant decks. Field: deck_id. |
| `color` | VARCHAR(10) | No |  |  | Stores playable cards in participant decks. Field: color. |
| `card_type` | VARCHAR(10) | No |  |  | Stores playable cards in participant decks. Field: card_type. |
| `position` | INTEGER | No |  |  | Stores playable cards in participant decks. Field: position. |
| `status` | VARCHAR(20) | No | 'unrevealed' |  | Stores playable cards in participant decks. Field: status. |
| `question_card_id` | INTEGER | Yes |  | FK → question_cards.id | Stores playable cards in participant decks. Field: question_card_id. |
| `power_card_id` | INTEGER | Yes |  | FK → power_cards.id | Stores playable cards in participant decks. Field: power_card_id. |

### `participant_power_cards`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Tracks power cards acquired by participants. Field: id. |
| `participant_id` | INTEGER | No |  | FK → participants.id | Tracks power cards acquired by participants. Field: participant_id. |
| `power_card_id` | INTEGER | No |  | FK → power_cards.id | Tracks power cards acquired by participants. Field: power_card_id. |
| `acquired_card_id` | INTEGER | Yes |  | FK → cards.id | Tracks power cards acquired by participants. Field: acquired_card_id. |
| `status` | VARCHAR(20) | No | 'stored' |  | Tracks power cards acquired by participants. Field: status. |
| `stored_at` | TIMESTAMP | No | Sequelize.fn('now') |  | Tracks power cards acquired by participants. Field: stored_at. |

### `answers`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores player answers and scoring changes. Field: id. |
| `session_id` | INTEGER | No |  | FK → game_sessions.id | Stores player answers and scoring changes. Field: session_id. |
| `card_id` | INTEGER | No |  | FK → cards.id | Stores player answers and scoring changes. Field: card_id. |
| `participant_id` | INTEGER | No |  | FK → participants.id | Stores player answers and scoring changes. Field: participant_id. |
| `player_id` | INTEGER | No |  | FK → players.id | Stores player answers and scoring changes. Field: player_id. |
| `selected_choice` | INTEGER | No |  |  | Stores player answers and scoring changes. Field: selected_choice. |
| `correct` | BOOLEAN | No | false |  | Stores player answers and scoring changes. Field: correct. |
| `points_earned` | INTEGER | No | 0 |  | Stores player answers and scoring changes. Field: points_earned. |
| `hp_change` | INTEGER | No | 0 |  | Stores player answers and scoring changes. Field: hp_change. |
| `answered_at` | TIMESTAMP | No | Sequelize.fn('now') |  | Stores player answers and scoring changes. Field: answered_at. |

### `aid_requests`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores requests for assistance between participants. Field: id. |
| `session_id` | INTEGER | No |  | FK → game_sessions.id | Stores requests for assistance between participants. Field: session_id. |
| `requester_id` | INTEGER | No |  | FK → participants.id | Stores requests for assistance between participants. Field: requester_id. |
| `target_id` | INTEGER | No |  | FK → participants.id | Stores requests for assistance between participants. Field: target_id. |
| `status` | VARCHAR(20) | No | 'pending' |  | Stores requests for assistance between participants. Field: status. |
| `expires_at` | TIMESTAMP | No |  |  | Stores requests for assistance between participants. Field: expires_at. |

### `revivals`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores revival outcomes and point transfers. Field: id. |
| `aid_request_id` | INTEGER | No |  | FK → aid_requests.id | Stores revival outcomes and point transfers. Field: aid_request_id. |
| `aiding_participant_id` | INTEGER | No |  | FK → participants.id | Stores revival outcomes and point transfers. Field: aiding_participant_id. |
| `outcome` | INTEGER | No |  |  | Stores revival outcomes and point transfers. Field: outcome. |
| `revival_cost` | INTEGER | No | 100 |  | Stores revival outcomes and point transfers. Field: revival_cost. |
| `points_before_revival` | INTEGER | No | 0 |  | Stores revival outcomes and point transfers. Field: points_before_revival. |
| `points_retained` | INTEGER | No | 0 |  | Stores revival outcomes and point transfers. Field: points_retained. |
| `points_transferred` | INTEGER | No | 0 |  | Stores revival outcomes and point transfers. Field: points_transferred. |
| `processed_at` | TIMESTAMP | No | Sequelize.fn('now') |  | Stores revival outcomes and point transfers. Field: processed_at. |

### `comeback_challenges`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores comeback challenges after revival. Field: id. |
| `revival_id` | INTEGER | No |  | FK → revivals.id | Stores comeback challenges after revival. Field: revival_id. |
| `participant_id` | INTEGER | No |  | FK → participants.id | Stores comeback challenges after revival. Field: participant_id. |
| `time_limit_sec` | INTEGER | No | 20 |  | Stores comeback challenges after revival. Field: time_limit_sec. |
| `points_lost` | INTEGER | No | 0 |  | Stores comeback challenges after revival. Field: points_lost. |
| `points_recovered` | INTEGER | No | 0 |  | Stores comeback challenges after revival. Field: points_recovered. |
| `status` | VARCHAR(20) | No | 'active' |  | Stores comeback challenges after revival. Field: status. |
| `started_at` | TIMESTAMP | Yes |  |  | Stores comeback challenges after revival. Field: started_at. |
| `ended_at` | TIMESTAMP | Yes |  |  | Stores comeback challenges after revival. Field: ended_at. |

### `comeback_cards`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores questions used in comeback challenges. Field: id. |
| `challenge_id` | INTEGER | No |  | FK → comeback_challenges.id | Stores questions used in comeback challenges. Field: challenge_id. |
| `question_id` | INTEGER | No |  | FK → questions.id | Stores questions used in comeback challenges. Field: question_id. |
| `fixed_points` | INTEGER | No | 100 |  | Stores questions used in comeback challenges. Field: fixed_points. |
| `status` | VARCHAR(20) | No | 'pending' |  | Stores questions used in comeback challenges. Field: status. |

### `game_results`

| Column | Type | Null | Default | Keys and rules | Description |
|---|---|---|---|---|---|
| `id` | INTEGER | No |  | PK; Auto increment | Stores final participant scores and game statistics. Field: id. |
| `session_id` | INTEGER | No |  | FK → game_sessions.id | Stores final participant scores and game statistics. Field: session_id. |
| `participant_id` | INTEGER | No |  | FK → participants.id | Stores final participant scores and game statistics. Field: participant_id. |
| `final_score` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: final_score. |
| `final_hp` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: final_hp. |
| `correct_answers` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: correct_answers. |
| `wrong_answers` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: wrong_answers. |
| `power_cards_used` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: power_cards_used. |
| `revivals_used` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: revivals_used. |
| `comeback_points` | INTEGER | No | 0 |  | Stores final participant scores and game statistics. Field: comeback_points. |
| `final_status` | VARCHAR(20) | No |  |  | Stores final participant scores and game statistics. Field: final_status. |

