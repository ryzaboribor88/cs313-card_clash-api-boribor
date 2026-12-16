
const sessionService = require('../services/session.service');

async function create(req, res, next) {
  try {
    const result = await sessionService.createSession(req.user, req.body);
    return res.status(201).json({ data: result });
  } catch (error) {
    next(error);
  }
}

async function get(req, res, next) {
  try {
    const result = await sessionService.getSession(req.params.code);
    return res.status(200).json({ data: result });
  } catch (error) {
    next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const result = await sessionService.updateStatus(
      req.user,
      req.params.code,
      req.body.status
    );
    return res.status(200).json({ data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = { create, get, updateStatus };
