'use strict';

const password = require('../../src/security/password');

module.exports = {
  async up(queryInterface) {
    const hash = await password.hash('DemoPass123');

    await queryInterface.bulkInsert('users', [{
      school_id: '2099-0003',
      full_name: 'Demo Admin',
      email: 'admin.demo@cardclash.test',
      role: 'admin',
      password_hash: hash,
      created_at: new Date(),
    }]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      school_id: '2099-0003',
    });
  },
};