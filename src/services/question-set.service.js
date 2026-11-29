const QuestionSet = require('../models/question-set.model');

async function listQuestionSets() {
  return QuestionSet.findAll({ order: [['id', 'ASC']] });
}

async function getQuestionSet(id) {
  return QuestionSet.findByPk(id);
}

async function createQuestionSet(data) {
  return QuestionSet.create(data);
}

async function updateQuestionSet(id, data) {
  const row = await QuestionSet.findByPk(id);
  if (!row) return null;
  return row.update(data);
}

async function deleteQuestionSet(id) {
  const row = await QuestionSet.findByPk(id);
  if (!row) return false;
  await row.destroy();
  return true;
}

module.exports = { listQuestionSets, getQuestionSet, createQuestionSet, updateQuestionSet, deleteQuestionSet };
