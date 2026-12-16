
const { GameSession, Player } = require('../models');

async function joinPlayer(code, user, data) {
  const session = await GameSession.findOne({
    where: { join_code: code },
  });

  if (!session) {
    const error = new Error('session not found');
    error.status = 404;
    error.code = 'SESSION_NOT_FOUND';
    throw error;
  }

  const existing = await Player.findOne({
    where: {
      session_id: session.id,
      user_id: user.user_id,
    },
  });

  if (existing) {
    return {
      player_id: existing.id,
      nickname: existing.nickname,
      rejoined: true,
    };
  }

  if (session.status !== 'LOBBY') {
    const error = new Error('Game has already started.');
    error.status = 409;
    error.code = 'SESSION_ALREADY_STARTED';
    throw error;
  }

  const nickname = data.nickname.trim();

  const duplicate = await Player.findOne({
    where: {
      session_id: session.id,
      nickname,
    },
  });

  if (duplicate) {
    const error = new Error('Nickname is already taken.');
    error.status = 409;
    error.code = 'PLAYER_NICKNAME_CONFLICT';
    throw error;
  }

  const player = await Player.create({
    session_id: session.id,
    user_id: user.user_id,
    nickname,
    score: 0,
  });

  return {
    player_id: player.id,
    nickname: player.nickname,
    rejoined: false,
  };
}

async function listPlayers(code) {
  const session = await GameSession.findOne({
    where: { join_code: code },
  });

  if (!session) {
    const error = new Error('session not found');
    error.status = 404;
    error.code = 'SESSION_NOT_FOUND';
    throw error;
  }

  return Player.findAll({
    where: { session_id: session.id },
    attributes: ['id', 'nickname', 'score'],
  });
}

module.exports = { joinPlayer, listPlayers };
