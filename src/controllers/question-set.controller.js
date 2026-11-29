const service = require('../services/question-set.service');

async function list(req, res) {
  const rows = await service.listQuestionSets();
  res.json(rows);
}

async function get(req, res) {
  const row = await service.getQuestionSet(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(row);
}

async function create(req, res) {
  const row = await service.createQuestionSet(req.body);
  res.status(201).json(row);
}

async function update(req, res) {
  const row = await service.updateQuestionSet(req.params.id, req.body);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(row);
}

async function remove(req, res) {
  const ok = await service.deleteQuestionSet(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
}

module.exports = { list, get, create, update, remove };
