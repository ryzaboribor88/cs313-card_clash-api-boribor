
const { QueryTypes } = require('sequelize');
const { sequelize } = require('../models');

async function findFinishedGamePlayers(since) {
  const sql = `
    SELECT
      gs.join_code AS session_code,
      gs.started_at,
      gs.ended_at,
      u.school_id,
      p.name AS nickname,
      p.score,
      (p.status = 'finished') AS completed
    FROM game_sessions gs
    JOIN participants p
      ON p.session_id = gs.id
    JOIN participant_members pm
      ON pm.participant_id = p.id
    JOIN players pl
      ON pl.id = pm.player_id
    JOIN users u
      ON u.user_id = pl.user_id
    WHERE gs.status = 'CLOSED'
      AND gs.ended_at IS NOT NULL
      AND (
        CAST(:since AS timestamptz) IS NULL
        OR gs.ended_at > :since
      )
    ORDER BY gs.ended_at, p.score DESC
  `;

  return sequelize.query(sql, {
    type: QueryTypes.SELECT,
    replacements: {
      since: since ? since.toISOString() : null,
    },
  });
}

module.exports = { findFinishedGamePlayers };
