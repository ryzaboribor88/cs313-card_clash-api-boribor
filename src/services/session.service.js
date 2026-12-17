
const { GameSession, QuestionSet } = require('../models');

async function createSession(user, data) {
  const questionSet = await QuestionSet.findByPk(data.question_set_id);

  if (!questionSet) {
    const error = new Error('question set not found');
    error.status = 404;
    error.code = 'QUESTION_SET_NOT_FOUND';
    throw error;
  }

  if (questionSet.host_id !== user.user_id) {
    const error = new Error('You do not own this question set.');
    error.status = 403;
    error.code = 'FORBIDDEN';
    throw error;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));

  const session = await GameSession.create({
    join_code: code,
    question_set_id: data.question_set_id,
    host_id: user.user_id,
    mode: data.mode || 'SOLO',
    status: 'LOBBY',
    current_question_index: 0,
  });

  return {
    id: session.id,
    code: session.join_code,
    question_set_id: session.question_set_id,
    host_id: session.host_id,
    mode: session.mode,
    status: session.status,
    current_question_index: session.current_question_index,
    created_at: session.createdAt,
  };
}

async function getSession(code) {
  const session = await GameSession.findOne({
    where: { join_code: code },
  });

  if (!session) {
    const error = new Error('session not found');
    error.status = 404;
    error.code = 'SESSION_NOT_FOUND';
    throw error;
  }

  return {
    id: session.id,
    code: session.join_code,
    question_set_id: session.question_set_id,
    host_id: session.host_id,
    mode: session.mode,
    status: session.status,
    current_question_index: session.current_question_index,
    created_at: session.createdAt,
  };
}

async function updateStatus(user, code, status) {
  const session = await GameSession.findOne({
    where: { join_code: code },
  });

  if (!session) {
    const error = new Error('session not found');
    error.status = 404;
    error.code = 'SESSION_NOT_FOUND';
    throw error;
  }

  if (session.host_id !== user.user_id) {
    const error = new Error('You are not the host of this session.');
    error.status = 403;
    error.code = 'FORBIDDEN';
    throw error;
  }

  if (session.status === 'CLOSED') {
    const error = new Error('Closed sessions cannot be reopened.');
    error.status = 409;
    error.code = 'SESSION_ALREADY_CLOSED';
    throw error;
  }

  if (session.status === status) {
    const error = new Error('Session already has this status.');
    error.status = 409;
    error.code = 'SESSION_STATUS_CONFLICT';
    throw error;
  }

  session.status = status;

  if (status === 'RUNNING') {
    session.started_at = new Date();
  }

  if (status === 'CLOSED') {
    session.ended_at = new Date();
  }

  await session.save();

  return {
    id: session.id,
    code: session.join_code,
    status: session.status,
    started_at: session.started_at,
    ended_at: session.ended_at,
  };
}

module.exports = {
  createSession,
  getSession,
  updateStatus,
};
