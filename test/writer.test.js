'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const { writeAdapter } = require('../src/writer');
const { ADAPTERS } = require('../src/adapters');

function makeTmpDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'uipro-test-'));
}

test('file-mode adapter creates a dedicated file', () => {
  const cwd = makeTmpDir();
  const result = writeAdapter(ADAPTERS.cursor, 'Some rules', cwd);

  assert.equal(result.action, 'created');
  const written = fs.readFileSync(path.join(cwd, ADAPTERS.cursor.file), 'utf8');
  assert.match(written, /description: UI\/UX Pro Max design guidelines/);
  assert.match(written, /Some rules/);
});

test('section-mode adapter creates a new file with markers', () => {
  const cwd = makeTmpDir();
  const result = writeAdapter(ADAPTERS.claude, 'Design rules go here', cwd);

  assert.equal(result.action, 'created');
  const written = fs.readFileSync(path.join(cwd, 'CLAUDE.md'), 'utf8');
  assert.match(written, /<!-- ui-ux-pro-max:start -->/);
  assert.match(written, /Design rules go here/);
});

test('section-mode adapter preserves existing content and appends', () => {
  const cwd = makeTmpDir();
  const filePath = path.join(cwd, 'CLAUDE.md');
  fs.writeFileSync(filePath, '# My Project\n\nSome existing notes.\n');

  const result = writeAdapter(ADAPTERS.claude, 'Design rules go here', cwd);

  assert.equal(result.action, 'appended');
  const written = fs.readFileSync(filePath, 'utf8');
  assert.match(written, /# My Project/);
  assert.match(written, /Some existing notes\./);
  assert.match(written, /Design rules go here/);
});

test('section-mode adapter is idempotent and replaces on re-run', () => {
  const cwd = makeTmpDir();
  const filePath = path.join(cwd, 'CLAUDE.md');

  writeAdapter(ADAPTERS.claude, 'First version of rules', cwd);
  const second = writeAdapter(ADAPTERS.claude, 'Second version of rules', cwd);

  assert.equal(second.action, 'updated');
  const written = fs.readFileSync(filePath, 'utf8');
  assert.doesNotMatch(written, /First version of rules/);
  assert.match(written, /Second version of rules/);
  const matches = written.match(/<!-- ui-ux-pro-max:start -->/g);
  assert.equal(matches.length, 1);
});

test('shared AGENTS.md file is written once for both codex and opencode', () => {
  const cwd = makeTmpDir();
  writeAdapter(ADAPTERS.codex, 'Rules', cwd);
  const result = writeAdapter(ADAPTERS.opencode, 'Rules', cwd);

  assert.equal(ADAPTERS.codex.file, ADAPTERS.opencode.file);
  assert.equal(result.action, 'updated');
});
