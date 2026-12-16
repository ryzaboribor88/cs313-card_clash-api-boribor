
function requireUser(...allowedRoles) {
  const roles = new Set(allowedRoles.map((role) => role.toUpperCase()));

  return (req, res, next) => {
    const user = req.user;

    if (!user || user.user_id == null || typeof user.role !== 'string') {
      return res.status(401).json({
        error: {
          code: 'USER_REQUIRED',
          message: 'Sign in to access this resource.',
        },
      });
    }

    // No allowed roles means any authenticated user is accepted.
    if (roles.size > 0 && !roles.has(user.role.toUpperCase())) {
      return res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to access this resource.',
        },
      });
    }

    return next();
  };
}

module.exports = requireUser;
