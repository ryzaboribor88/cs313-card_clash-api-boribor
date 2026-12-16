
const { QuestionSet } = require('../models');

function findAll(options = {}) {
  const { limit, offset, sort = 'id', order = 'asc' } = options;

  return QuestionSet.findAndCountAll({
    limit,
    offset,
    order: [[sort, order.toUpperCase()]],
  });
}

function findAllByHost(hostId, options = {}) {
  const { limit, offset, sort = 'id', order = 'asc' } = options;

  return QuestionSet.findAndCountAll({
    where: { host_id: hostId },
    limit,
    offset,
    order: [[sort, order.toUpperCase()]],
  });
}

function findById(id) {
  return QuestionSet.findByPk(id);
}

function create(data) {
  return QuestionSet.create(data);
}

function update(questionSet, changes) {
  return questionSet.update(changes);
}

function remove(questionSet) {
  return questionSet.destroy();
}

module.exports = {
  findAll,
  findAllByHost,
  findById,
  create,
  update,
  remove,
};