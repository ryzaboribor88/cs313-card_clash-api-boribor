const { Router } = require('express');
const router = Router();

const { User } = require('../models');
const { param } = require('express-validator');
const validate = require('../middlewares/validate');
const requireUser = require('../middlewares/require-user');
const { conflict } = require('../errors/app-error');
const { roleRules } = require('../validators/auth.validator');

router.use(requireUser('ADMIN'));

router.get('/', async (req, res) => {
  const users = await User.findAll({
    order: [['user_id', 'ASC']],
  });

  return res.json({
    users: users.map((user) => ({
      user_id: user.user_id,
      school_id: user.school_id,
      full_name: user.full_name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
    })),
  });
});

router.patch(
  '/:id/role',
  [
    param('id')
      .isInt({ min: 1 })
      .withMessage('id must be a positive integer'),
    ...roleRules,
  ],
  validate,
  async (req, res) => {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        error: { code: 'USER_NOT_FOUND', message: 'User not found.' },
      });
    }

    if (user.user_id === req.user.user_id) {
      throw conflict(
        'CANNOT_CHANGE_OWN_ROLE',
        'You cannot change your own role.'
      );
    }

    await user.update({ role: req.body.role.toLowerCase() });

    return res.json({
      user: {
        user_id: user.user_id,
        school_id: user.school_id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      },
    });
  }
);

module.exports = router;