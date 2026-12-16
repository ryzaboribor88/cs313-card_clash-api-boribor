
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const GameSession = sequelize.define('GameSession', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  question_set_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  host_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  join_code: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: true
  },
  mode: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'SOLO'
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'LOBBY'
  },
  current_question_index: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'game_sessions',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = GameSession;
