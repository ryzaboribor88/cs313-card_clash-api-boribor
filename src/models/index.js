
const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');

const User = require('./user')(sequelize, DataTypes);
const QuestionSet = require('./question-set.model');
const GameSession = require('./game-session.model');
const Player = require('./player.model')(sequelize, DataTypes);

// Section 2 associations
GameSession.hasMany(Player, { foreignKey: 'session_id' });
Player.belongsTo(GameSession, { foreignKey: 'session_id' });
GameSession.belongsTo(QuestionSet, { foreignKey: 'question_set_id' });

module.exports = {
  sequelize,
  User,
  QuestionSet,
  GameSession,
  Player,
};
