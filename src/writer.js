'use strict';

const fs = require('fs');
const path = require('path');
const { SECTION_ID } = require('./adapters');

const START_MARKER = `<!-- ${SECTION_ID}:start -->`;
const END_MARKER = `<!-- ${SECTION_ID}:end -->`;

function buildSectionBlock(content) {
  return `${START_MARKER}\n${content.trim()}\n${END_MARKER}`;
}

function buildFrontmatter(frontmatter) {
  if (!frontmatter) return '';
  const lines = Object.entries(frontmatter).map(([key, value]) => `${key}: ${value}`);
  return `---\n${lines.join('\n')}\n---\n\n`;
}

/**
 * Insert or replace a marked section inside a possibly pre-existing file,
 * leaving any other content in the file untouched.
 */
function applySection(filePath, content) {
  const block = buildSectionBlock(content);
  const exists = fs.existsSync(filePath);
  const existing = exists ? fs.readFileSync(filePath, 'utf8') : '';

  const markerRegex = new RegExp(
    `${START_MARKER}[\\s\\S]*?${END_MARKER}`,
    'm'
  );

  let next;
  let action;
  if (markerRegex.test(existing)) {
    next = existing.replace(markerRegex, block);
    action = 'updated';
  } else if (existing.trim().length > 0) {
    const separator = existing.endsWith('\n') ? '\n' : '\n\n';
    next = `${existing}${separator}${block}\n`;
    action = 'appended';
  } else {
    next = `${block}\n`;
    action = 'created';
  }

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, next, 'utf8');
  return action;
}

/**
 * Write a file fully owned by this tool. Overwrites on repeat runs.
 */
function applyFile(filePath, content, frontmatter) {
  const existed = fs.existsSync(filePath);
  const body = `${buildFrontmatter(frontmatter)}${content.trim()}\n`;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, body, 'utf8');
  return existed ? 'updated' : 'created';
}

function writeAdapter(adapter, content, cwd) {
  const filePath = path.join(cwd, adapter.file);
  const action =
    adapter.mode === 'file'
      ? applyFile(filePath, content, adapter.frontmatter)
      : applySection(filePath, content);
  return { file: adapter.file, action };
}

module.exports = { writeAdapter, applySection, applyFile };
