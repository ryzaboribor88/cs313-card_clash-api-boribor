const { User } = require('../models');

async function currentUser(req, res, next) {
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Something went wrong on the server.',
      },
    });
  }

  const authorization = req.get('Authorization') || '';
  const match = authorization.match(/^Bearer\s+(\S+)$/i);
  const token = match?.[1];
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const user = await User.findOne({ where: { school_id: token } });
    req.user = user ? user.get({ plain: true }) : null;
    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = currentUser;
