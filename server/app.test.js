import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from './app.js';

test('GET /health returns ok', async () => {
  const server = app.listen(0); // 0 = any free port
  await once(server, 'listening');
  try {
    const res = await fetch(`http://localhost:${server.address().port}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
  } finally {
    server.close();
  }
});
