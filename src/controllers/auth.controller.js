const { matchedData } = require('express-validator');
const authService = require('../services/auth.service');

function toJson(user) {
  return {
    user_id: user.user_id,
    school_id: user.school_id,
    full_name: user.full_name,
    email: user.email,
    role: user.role,
    created_at: user.created_at,
  };
}

async function register(req, res) {
  const user = await authService.register(matchedData(req));
  return res.status(201).json({ user: toJson(user) });
}

async function login(req, res) {
  const result = await authService.login(
    req.body.school_id,
    req.body.password
  );

  return res.status(200).json({
    token: result.token,
    token_type: result.token_type,
    expires_in: result.expires_in,
    user: toJson(result.user),
  });
}

function me(req, res) {
  return res.status(200).json({
    user: toJson(req.account),
  });
}

module.exports = { register, login, me };