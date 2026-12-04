import test from 'node:test';
import assert from 'node:assert/strict';
import { clientSlug, documentVersion, documentIdentity, documentAckKey } from '../src/legacy/documentIdentity.mjs';

const doc = { id: 'demo', title: 'Example Policy v2.pdf' };
test('legacy slug normalisation remains unchanged', () => {
  assert.equal(clientSlug(' Example / Client '), 'example-client');
});
test('explicit version takes priority over fallback metadata', () => {
  assert.equal(documentVersion({ ...doc, version: 'v4', updatedAt: 'v3' }), 'v4');
  assert.equal(documentVersion({ ...doc, updatedAt: 'v3' }), 'v3');
  assert.equal(documentVersion(doc), 'v2');
  assert.equal(documentVersion({ title: 'Example Policy' }), 'v1');
});
test('legacy identity separates general and client scope', () => {
  assert.equal(documentIdentity(doc), 'general:example-policy');
  assert.equal(documentIdentity({ ...doc, client: 'Synthetic Client' }), 'synthetic-client:example-policy');
});
test('legacy acknowledgement key changes with explicit version', () => {
  assert.equal(documentAckKey(doc), 'general:example-policy:v2');
  assert.notEqual(documentAckKey(doc), documentAckKey({ ...doc, version: 'v3' }));
});
test('title-derived identity is not unique: recorded migration limitation', () => {
  assert.equal(documentIdentity(doc), documentIdentity({ ...doc, id: 'another-demo' }));
});
