const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const GameSession = sequelize.define('GameSession', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  question_set_id: { type: DataTypes.INTEGER, allowNull: false },
  host_id: { type: DataTypes.INTEGER, allowNull: false },
  join_code: { type: DataTypes.STRING(10), allowNull: false, unique: true },
  status: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'waiting' },
  current_question_index: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
}, {
  tableName: 'game_sessions',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = GameSession;