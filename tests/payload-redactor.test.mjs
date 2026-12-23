import { test } from 'node:test';
import assert from 'node:assert/strict';
import { redactPayload, DEFAULT_FIELDS } from '../src/features/tools/payload-redactor/redact.ts';

test('deep objects and arrays mask only selected values', () => {
  const result = redactPayload('{"id":9007199254740993,"headers":{"Authorization":"Bearer TEST","X-API-Key":"secret"},"items":[{"email":"x@example.test","quantity":2},{"PASSWORD":{"nested":"secret"}}],"status":"ready"}', DEFAULT_FIELDS);
  assert.equal(result.count, 4);
  assert.match(result.output, /9007199254740993/);
  assert.ok(!result.output.includes('Bearer TEST'));
  assert.ok(!result.output.includes('x@example.test'));
  const value = JSON.parse(result.output);
  assert.equal(value.headers.Authorization, '[REDACTED]');
  assert.equal(value.headers['X-API-Key'], '[REDACTED]');
  assert.equal(value.items[1].PASSWORD, '[REDACTED]');
  assert.equal(value.items[0].quantity, 2);
  assert.equal(value.status, 'ready');
});

test('preserves duplicate keys and number spelling', () => {
  const result = redactPayload('{"token":"first","token":"second","limit":1e+100,"negative":-0}', 'token');
  assert.equal(result.count, 2);
  assert.equal(result.matches[0].count, 2);
  assert.equal((result.output.match(/\[REDACTED\]/g) ?? []).length, 2);
  assert.match(result.output, /1e\+100/);
  assert.match(result.output, /"negative": -0/);
  assert.doesNotMatch(result.output, /first|second/);
});

test('escaped keys and normalized separators', () => {
  const result = redactPayload('{"\\u0065mail":"hidden","access_token":"hidden","access-token":"hidden","access token":"hidden","emailAddress":"unchanged"}', 'email, accessToken');
  assert.equal(result.count, 4);
  assert.equal(JSON.parse(result.output).emailAddress, 'unchanged');
});

test('matched parents mask entire values without revealing nested fields', () => {
  const result = redactPayload('{"secret":{"email":"hidden","password":"hidden"},"secretList":[1,2]}', 'secret, email, secretList');
  assert.equal(result.count, 2);
  assert.deepEqual(JSON.parse(result.output), {secret:'[REDACTED]', secretList:'[REDACTED]'});
});

test('no match, empty arrays, scalar and prototype-style names', () => {
  const result = redactPayload('{"__proto__":{"constructor":2},"list":[],"empty":{},"flag":true}', 'constructor');
  assert.equal(result.count, 1);
  assert.equal(JSON.parse(result.output).__proto__.constructor, '[REDACTED]');
  assert.equal(redactPayload('42', 'token').output, '42');
  assert.equal(redactPayload('[1,{},[]]', 'token').count, 0);
  assert.equal(redactPayload('{"x":"token"}', 'token').count, 0);
});

test('invalid JSON, excessive depth, input limit, and blank field names fail clearly', () => {
  assert.throws(() => redactPayload('{"secret":"x",}', 'secret'), /Invalid JSON/);
  assert.throws(() => redactPayload('{"x":1}', ' , '), /at least one field/);
  assert.throws(() => redactPayload('['.repeat(201) + '0' + ']'.repeat(201), 'token'), /nested too deeply/);
  assert.throws(() => redactPayload(' '.repeat(250_001) + '{}', 'token'), /250,000/);
});
