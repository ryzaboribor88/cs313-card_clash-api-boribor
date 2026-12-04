
const sequelize = require('../config/db');
const QuestionSet = require('./question-set.model');
const GameSession = require('./game-session.model');
const Player = require('./player.model');

// Section 2 associations
GameSession.hasMany(Player, { foreignKey: 'session_id' });
Player.belongsTo(GameSession, { foreignKey: 'session_id' });
GameSession.belongsTo(QuestionSet, { foreignKey: 'question_set_id' });

module.exports = {
  sequelize,
  QuestionSet,
  GameSession,
  Player,
};