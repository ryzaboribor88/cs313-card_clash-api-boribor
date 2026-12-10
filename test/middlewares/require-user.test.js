const test = require('node:test');
const assert = require('node:assert/strict');
const requireUser = require('../../src/middlewares/require-user');

function response() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('requires a user attached by the authentication layer', () => {
  const res = response();
  let nextCalled = false;

  requireUser('HOST')({}, res, () => { nextCalled = true; });

  assert.equal(res.statusCode, 401);
  assert.equal(res.body.error.code, 'USER_REQUIRED');
  assert.equal(nextCalled, false);
});

test('allows an authenticated user whose role matches case-insensitively', () => {
  const res = response();
  let nextCalled = false;

  requireUser('HOST')({ user: { user_id: 1, role: 'host' } }, res, () => { nextCalled = true; });

  assert.equal(nextCalled, true);
  assert.equal(res.statusCode, null);
});

test('rejects authenticated users with a disallowed role', () => {
  const res = response();

  requireUser('HOST')({ user: { user_id: 2, role: 'player' } }, res, () => {});

  assert.equal(res.statusCode, 403);
  assert.equal(res.body.error.code, 'FORBIDDEN');
});
