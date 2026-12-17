
const repo = require('../repositories/question-set-repository');
const { toOffset, envelope } = require('../utils/paginate');

function notFound() {
  const e = new Error('question set not found');
  e.status = 404;
  e.code = 'QUESTION_SET_NOT_FOUND';
  return e;
}

function forbidden() {
  const e = new Error('forbidden');
  e.status = 403;
  e.code = 'FORBIDDEN';
  return e;
}

function isAdmin(user) {
  return user && user.role.toUpperCase() === 'ADMIN';
}

function canView(qs, user) {
  if (!user) return false;
  if (isAdmin(user)) return true;
  if (qs.host_id === user.user_id) return true;
  if (qs.is_public) return true;
  return false;
}

async function list(user, query = {}) {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const sort = query.sort || 'id';
  const order = query.order || 'asc';

  const { limit: pageLimit, offset } = toOffset({ page, limit });
  const options = { limit: pageLimit, offset, sort, order };

  const result = isAdmin(user)
    ? await repo.findAll(options)
    : await repo.findAllByHost(user.user_id, options);

  return envelope(result.rows, result.count, { page, limit });
}

async function get(id, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!canView(qs, user)) throw forbidden();
  return qs;
}

async function create(data, user) {
  return repo.create({ ...data, host_id: user.user_id });
}

async function update(id, changes, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!isAdmin(user) && qs.host_id !== user.user_id) throw forbidden();

  const { host_id, ...safeChanges } = changes;
  return repo.update(qs, safeChanges);
}

async function uploadCover(id, file, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!isAdmin(user) && qs.host_id !== user.user_id) throw forbidden();

  qs.cover_url = `/uploads/covers/${file.filename}`;
  await qs.save();

  return qs;
}

async function remove(id, user) {
  const qs = await repo.findById(id);
  if (!qs) throw notFound();
  if (!isAdmin(user) && qs.host_id !== user.user_id) throw forbidden();

  await repo.remove(qs);
  return { message: 'deleted' };
}

module.exports = { list, get, create, update, uploadCover, remove };
