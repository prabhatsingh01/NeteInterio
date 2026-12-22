import assert from 'node:assert/strict';
import { afterEach, it, mock } from 'node:test';
import { ENDPOINT, sendEnquiry, validate, type Enquiry } from '../src/lib/enquiry';

const valid: Enquiry = { fullName: 'Asha Verma', email: 'Asha@example.com', phone: '98765 43210', projectType: 'Modular Kitchen', location: 'Noida', budget: '', message: 'An L-shaped kitchen please.', consent: true, website: '', elapsedMs: 9000 };
const reply = (status: number, body: string) => mock.method(globalThis, 'fetch', async () => new Response(body, { status }));
afterEach(() => mock.restoreAll());

it('sends every detail to Web3Forms', async () => {
  const f = reply(200, '{"success":true}');
  assert.equal(await sendEnquiry(valid, 'key', 'Brand'), 'sent');
  const [url, init] = f.mock.calls[0].arguments as unknown as [string, RequestInit];
  assert.equal(url, ENDPOINT);
  const sent = JSON.parse(String(init.body));
  assert.deepEqual([sent.access_key, sent.name, sent.email, sent.Phone, sent['Project type'], sent.Location, sent['Estimated budget'], sent.message],
    ['key', 'Asha Verma', 'asha@example.com', '+919876543210', 'Modular Kitchen', 'Noida', 'Not given', 'An L-shaped kitchen please.']);
});
it('never reports success unless Web3Forms confirms it', async () => {
  for (const [status, body, expected] of [[400, '{"success":false}', 'rejected'], [200, '{"success":false}', 'rejected'], [200, '<html>', 'rejected'], [500, '{}', 'rejected'], [429, '{}', 'too-many']] as const) {
    reply(status, body);
    assert.equal(await sendEnquiry(valid, 'key', 'Brand'), expected);
    mock.restoreAll();
  }
  mock.method(globalThis, 'fetch', async () => { throw new TypeError('offline'); });
  assert.equal(await sendEnquiry(valid, 'key', 'Brand'), 'unreachable');
});
it('sends nothing without a key or for bots', async () => {
  const f = reply(200, '{"success":true}');
  assert.equal(await sendEnquiry(valid, '', 'Brand'), 'not-configured');
  assert.equal(await sendEnquiry({ ...valid, website: 'x' }, 'key', 'Brand'), 'suspicious');
  assert.equal(await sendEnquiry({ ...valid, elapsedMs: 100 }, 'key', 'Brand'), 'suspicious');
  assert.equal(f.mock.callCount(), 0);
});
it('validates each field', () => {
  assert.deepEqual(validate(valid), {});
  assert.equal(Object.keys(validate({ ...valid, fullName: '', email: '', phone: '', projectType: '', message: '', consent: false })).length, 6);
  for (const phone of ['12345', '5876543210', '+1 415 555 0100', '98765432101']) assert.ok(validate({ ...valid, phone }).phone, phone);
  for (const phone of ['+91 98765-43210', '098765 43210', '919876543210']) assert.ok(!validate({ ...valid, phone }).phone, phone);
  for (const email of ['asha', 'asha@', 'a b@example.com', 'asha@example', 'a@b..com']) assert.ok(validate({ ...valid, email }).email, email);
});
