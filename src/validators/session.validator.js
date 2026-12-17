
const { body, param } = require('express-validator');

const createSessionRules = [
  body('question_set_id')
    .isInt({ min: 1 })
    .withMessage('question_set_id must be a positive integer')
    .toInt(),
];

const codeRules = [
  param('code')
    .matches(/^\d{6}$/)
    .withMessage('code must be six digits'),
];

const statusRules = [
  body('status')
    .isIn(['RUNNING', 'CLOSED'])
    .withMessage('status must be RUNNING or CLOSED'),
];

const joinRules = [
  body('nickname')
    .trim()
    .isLength({ min: 2, max: 24 })
    .withMessage('nickname must be 2 to 24 characters'),
];

module.exports = {
  createSessionRules,
  codeRules,
  statusRules,
  joinRules,
};
