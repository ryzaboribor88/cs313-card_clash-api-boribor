const userRepository = require('../repositories/user.repository');
const password = require('../security/password');
const token = require('../security/token');
const env = require('../config/env');
const { unauthorized, conflict } = require('../errors/app-error');

async function register(data) {
  const passwordHash = await password.hash(data.password);

  try {
    return await userRepository.create({
      school_id: data.school_id,
      full_name: data.full_name,
      email: data.email,
      password_hash: passwordHash,
      role: 'player',
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      const fields = Object.keys(error.fields || {});

      if (fields.includes('school_id')) {
        throw conflict(
          'SCHOOL_ID_TAKEN',
          'This school ID is already registered.'
        );
      }

      if (fields.includes('email')) {
        throw conflict(
          'EMAIL_TAKEN',
          'This email is already registered.'
        );
      }
    }

    throw error;
  }
}

async function login(schoolId, plainPassword) {
  const user = await userRepository.findForLogin(schoolId);

  const valid = await password.matches(
    plainPassword,
    user ? user.password_hash : null
  );

  if (!valid) {
    throw unauthorized(
      'Invalid school ID or password.',
      'INVALID_CREDENTIALS'
    );
  }

  return {
    token: token.issue(user),
    token_type: 'Bearer',
    expires_in: env.jwtExpiresIn,
    user,
  };
}

module.exports = {
  register,
  login,
};