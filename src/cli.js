'use strict';

const { Command } = require('commander');
const { ADAPTERS, resolveAdapterKey, listAdapterKeys } = require('./adapters');
const { getRulesContent } = require('./content');
const { writeAdapter } = require('./writer');
const { green, yellow, red, cyan, bold, dim } = require('./logger');
const pkg = require('../package.json');

function runInit(options) {
  const requested = String(options.ai || '').toLowerCase().trim();
  if (!requested) {
    console.error(red('Error:'), '--ai <assistant> is required.');
    console.error(dim(`Supported: ${listAdapterKeys().join(', ')}, all`));
    process.exitCode = 1;
    return;
  }

  const keys = requested === 'all' ? listAdapterKeys() : [resolveAdapterKey(requested)];

  if (keys.includes(null)) {
    console.error(red('Error:'), `Unknown assistant "${requested}".`);
    console.error(dim(`Supported: ${listAdapterKeys().join(', ')}, all`));
    process.exitCode = 1;
    return;
  }

  const content = getRulesContent();
  const cwd = process.cwd();
  const seenFiles = new Set();

  console.log(bold('UI/UX Pro Max'), dim(`v${pkg.version}`));
  console.log();

  for (const key of keys) {
    const adapter = ADAPTERS[key];
    const result = writeAdapter(adapter, content, cwd);

    const verb =
      result.action === 'created'
        ? 'Created'
        : result.action === 'updated'
        ? 'Updated'
        : 'Appended to';

    const dedupeNote = seenFiles.has(result.file) ? dim(' (shared file)') : '';
    seenFiles.add(result.file);

    console.log(green('✔'), `${adapter.label}:`, cyan(result.file), dim(`— ${verb.toLowerCase()}`) + dedupeNote);
  }

  console.log();
  console.log(yellow('Done.'), `UI/UX design guidelines installed for ${keys.length === 1 ? ADAPTERS[keys[0]].label : `${keys.length} assistants`}.`);
}

function createProgram() {
  const program = new Command();

  program
    .name('uipro')
    .description('Install senior-designer UI/UX guidelines into your project for any AI coding assistant.')
    .version(pkg.version);

  program
    .command('init')
    .description('Install UI/UX Pro Max guidelines for an AI assistant')
    .requiredOption(
      '--ai <assistant>',
      `assistant to configure (${listAdapterKeys().join('|')}|all)`
    )
    .action(runInit);

  return program;
}

module.exports = { createProgram };
