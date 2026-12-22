import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, it } from 'node:test';
import { createApp } from '../src/app.js';

const dir = mkdtempSync(path.join(tmpdir(), 'site-'));
writeFileSync(path.join(dir, 'routes.json'), '{"/":"index.html","/about":"about.html"}');
for (const name of ['index', 'about', '404']) writeFileSync(path.join(dir, `${name}.html`), name);
const server = createApp({ clientDir: dir, production: true }).listen(0);
after(() => { server.closeAllConnections(); server.close(); });
const get = (url: string) => fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}${url}`, { redirect: 'manual' });

it('serves pages at clean addresses and real 404s', async () => {
  assert.equal(await (await get('/about')).text(), 'about');
  const missing = await get('/nope');
  assert.deepEqual([missing.status, await missing.text()], [404, '404']);
});
it('redirects old addresses and trailing slashes', async () => {
  for (const [from, to] of [['/portfolio', '/projects'], ['/portfolio/salon', '/projects/salon'], ['/about/', '/about']] as const) {
    const res = await get(from);
    assert.deepEqual([res.status, res.headers.get('location')], [301, to]);
  }
});
it('sends security headers that allow only Web3Forms as an outside connection', async () => {
  const { headers } = await get('/');
  assert.match(headers.get('content-security-policy') ?? '', /connect-src 'self' https:\/\/api\.web3forms\.com(;|$)/);
  assert.equal(headers.get('x-powered-by'), null);
});
