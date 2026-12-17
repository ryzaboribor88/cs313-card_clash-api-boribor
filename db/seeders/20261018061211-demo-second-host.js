const { QueryTypes } = require('sequelize');

// All fictitious: school IDs start with 2099, emails end in .test
// Section 2 - Number 3: Second host, so we have two hosts for testing
const USERS = [
  { school_id: '2099-0002', full_name: 'Demo Host Two', email: 'host2.demo@cardclash.test', role: 'host' },
];

module.exports = {
  async up(queryInterface) {
    const existing = await queryInterface.sequelize.query(
      'SELECT user_id FROM users WHERE email IN (:emails)',
      { type: QueryTypes.SELECT, replacements: { emails: USERS.map((u) => u.email) } }
    );
    if (existing.length > 0) return; // already seeded: change nothing

    const now = new Date();
    await queryInterface.bulkInsert('users', USERS.map((u) => ({ ...u, created_at: now })));
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query("DELETE FROM users WHERE email = 'host2.demo@cardclash.test'");
  },
};