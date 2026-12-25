import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

// These paths are rejected before any database call, so MongoDB is not needed.
let server, url;
before(() => {
  server = app.listen(0);
  url = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

const post = (body) =>
  fetch(`${url}/applications`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });

for (const [name, body, expected] of [
  ['missing fields', '{}', /Company is required/],
  ['unknown status', '{"company":"A","role":"B","status":"Nope"}', /status/],
  ['bad date', '{"company":"A","role":"B","appliedOn":"xyz"}', /Invalid appliedOn/],
  ['malformed JSON', '{', /not valid JSON/],
]) {
  test(`POST rejects ${name}`, async () => {
    const res = await post(body);
    assert.equal(res.status, 400);
    assert.match((await res.json()).message, expected);
  });
}

test('invalid id returns 404', async () => {
  const res = await fetch(`${url}/applications/123`, { method: 'DELETE' });
  assert.equal(res.status, 404);
});
