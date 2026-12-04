const repo = require('../repositories/question-set-repository');

function notFound() {
  const e = new Error('question set not found');
  e.status = 404;
  return e;
}

function forbidden() {
  const e = new Error('forbidden');
  e.status = 403;
  return e;
}

function isAdmin(user) {
  return user && user.role === 'ADMIN';
}

function canView(qs, user) {
  if (!user) return false;
  if (isAdmin(user)) return true;
  if (qs.host_id === user.user_id) return true;
  if (qs.is_public) return true;
  return false;
}

async function list(user) {
  if (isAdmin(user)) return repo.findAll();
  return repo.findAllByHost(user.user_id);
}

async function get(id, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!canView(qs, user)) throw forbidden();
  return qs;
}

async function create(data, user) {
  const payload = {
    host_id: user.user_id,
    title: data.title,
    subject: data.subject,
    is_public: data.is_public ?? false,
  };
  return repo.create(payload);
}

async function update(id, changes, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!isAdmin(user) && qs.host_id !== user.user_id) throw forbidden();
  const { host_id, ...safeChanges } = changes;
  return repo.update(qs, safeChanges);
}

async function remove(id, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!isAdmin(user) && qs.host_id !== user.user_id) throw forbidden();
  await repo.remove(qs);
  return { message: 'deleted' };
}

module.exports = { list, get, create, update, remove };