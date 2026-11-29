const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const QuestionSet = sequelize.define('QuestionSet', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING(100), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  subject: { type: DataTypes.STRING(50), allowNull: true },
  grade_level: { type: DataTypes.STRING(30), allowNull: true },
}, {
  tableName: 'question_sets',
  timestamps: true,
});

module.exports = QuestionSet;
