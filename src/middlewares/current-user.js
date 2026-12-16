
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

  const token = req.get('X-Demo-User') || '';

  console.log('REQUEST:', req.method, req.originalUrl);
  console.log('HEADER:', req.headers['x-demo-user']);

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const user = await User.findOne({
      where: { school_id: token },
    });

    console.log(
      'AUTH CHECK:',
      token,
      user ? user.role : 'USER NOT FOUND'
    );

    req.user = user || null;
    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = currentUser;
