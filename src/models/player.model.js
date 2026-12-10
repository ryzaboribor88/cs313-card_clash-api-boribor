module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define('Player', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    session_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    nickname: { type: DataTypes.STRING(50), allowNull: false },
    score: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    last_seen_at: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
  }, {
    tableName: 'players',
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  Player.associate = (models) => {
    Player.belongsTo(models.GameSession, { foreignKey: 'session_id' });
  };

  return Player;
};