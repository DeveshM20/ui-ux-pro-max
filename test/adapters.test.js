'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { resolveAdapterKey, listAdapterKeys } = require('../src/adapters');

test('resolves known keys case-insensitively', () => {
  assert.equal(resolveAdapterKey('Claude'), 'claude');
  assert.equal(resolveAdapterKey('CURSOR'), 'cursor');
});

test('resolves aliases', () => {
  assert.equal(resolveAdapterKey('roo'), 'roocode');
  assert.equal(resolveAdapterKey('kilo'), 'kilocode');
});

test('returns null for unknown assistant', () => {
  assert.equal(resolveAdapterKey('not-a-real-tool'), null);
});

test('every documented assistant from the README is supported', () => {
  const documented = [
    'claude',
    'cursor',
    'windsurf',
    'antigravity',
    'copilot',
    'kiro',
    'codex',
    'qoder',
    'roocode',
    'gemini',
    'trae',
    'opencode',
    'continue',
    'codebuddy',
    'droid',
    'kilocode',
    'warp',
    'augment',
  ];
  const keys = listAdapterKeys();
  for (const name of documented) {
    assert.ok(keys.includes(name), `missing adapter for ${name}`);
  }
});
