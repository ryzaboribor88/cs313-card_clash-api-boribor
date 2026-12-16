'use strict';

const password = require('../../src/security/password');

module.exports = {
  async up(queryInterface) {
    const hash = await password.hash('DemoPass123');

    await queryInterface.bulkUpdate(
      'users',
      { password_hash: hash },
      { password_hash: null }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkUpdate(
      'users',
      { password_hash: null },
      {
        school_id: {
          [Sequelize.Op.like]: '2099-%',
        },
      }
    );
  },
};