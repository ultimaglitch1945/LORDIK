import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { createDb } from '../src/db.js';

const server = createApp(createDb(':memory:'));
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

const doFetch = async (path, options = {}) => {
  const response = await fetch(`${baseUrl}${path}`, options);
  const body = await response.json();
  return { status: response.status, body };
};

test('alur utama LORDIK berjalan', async () => {
  const health = await doFetch('/health');
  assert.equal(health.status, 200);

  const pelamarLogin = await doFetch('/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'alumni1', password: 'alumni123' }),
  });
  assert.equal(pelamarLogin.status, 200);

  const apply = await doFetch('/api/pelamar/lamaran', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${pelamarLogin.body.token}` }, body: JSON.stringify({ id_lowongan: 1 }),
  });
  assert.equal(apply.status, 201);

  const duplicate = await doFetch('/api/pelamar/lamaran', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${pelamarLogin.body.token}` }, body: JSON.stringify({ id_lowongan: 1 }),
  });
  assert.equal(duplicate.status, 409);

  const perusahaanLogin = await doFetch('/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'ptmaju', password: 'perusahaan123' }),
  });
  const list = await doFetch('/api/perusahaan/pelamar', { headers: { Authorization: `Bearer ${perusahaanLogin.body.token}` } });
  assert.ok(list.body.length >= 1);

  const update = await doFetch(`/api/perusahaan/pelamar/${list.body[0].id_lamaran}/status`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${perusahaanLogin.body.token}` }, body: JSON.stringify({ status: 'Diterima' }),
  });
  assert.equal(update.status, 200);
});
