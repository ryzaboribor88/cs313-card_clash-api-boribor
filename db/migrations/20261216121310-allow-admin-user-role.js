'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('users', 'users_role_check');

    await queryInterface.addConstraint('users', {
      type: 'check',
      name: 'users_role_check',
      fields: ['role'],
      where: {
        role: {
          [Sequelize.Op.in]: ['host', 'player', 'admin'],
        },
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('users', 'users_role_check');

    await queryInterface.addConstraint('users', {
      type: 'check',
      name: 'users_role_check',
      fields: ['role'],
      where: {
        role: {
          [Sequelize.Op.in]: ['host', 'player'],
        },
      },
    });
  },
};