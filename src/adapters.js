'use strict';

const SECTION_ID = 'ui-ux-pro-max';

// `mode: 'section'`  -> content is inserted between markers inside a shared file
//                       that may contain other content the user/tool already owns.
// `mode: 'file'`     -> content owns the whole file, dedicated to this tool.
const ADAPTERS = {
  claude: {
    label: 'Claude Code',
    file: 'CLAUDE.md',
    mode: 'section',
  },
  cursor: {
    label: 'Cursor',
    file: '.cursor/rules/ui-ux-pro-max.mdc',
    mode: 'file',
    frontmatter: {
      description: 'UI/UX Pro Max design guidelines',
      globs: '**/*',
      alwaysApply: true,
    },
  },
  windsurf: {
    label: 'Windsurf',
    file: '.windsurfrules',
    mode: 'section',
  },
  antigravity: {
    label: 'Antigravity',
    file: '.antigravity/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  copilot: {
    label: 'GitHub Copilot',
    file: '.github/copilot-instructions.md',
    mode: 'section',
  },
  kiro: {
    label: 'Kiro',
    file: '.kiro/steering/ui-ux-pro-max.md',
    mode: 'file',
  },
  codex: {
    label: 'Codex CLI',
    file: 'AGENTS.md',
    mode: 'section',
  },
  qoder: {
    label: 'Qoder',
    file: '.qoder/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  roocode: {
    label: 'Roo Code',
    file: '.roo/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  gemini: {
    label: 'Gemini CLI',
    file: 'GEMINI.md',
    mode: 'section',
  },
  trae: {
    label: 'Trae',
    file: '.trae/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  opencode: {
    label: 'OpenCode',
    file: 'AGENTS.md',
    mode: 'section',
  },
  continue: {
    label: 'Continue',
    file: '.continue/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  codebuddy: {
    label: 'CodeBuddy',
    file: '.codebuddy/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  droid: {
    label: 'Droid (Factory)',
    file: 'AGENTS.md',
    mode: 'section',
  },
  kilocode: {
    label: 'KiloCode',
    file: '.kilocode/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
  warp: {
    label: 'Warp',
    file: 'WARP.md',
    mode: 'section',
  },
  augment: {
    label: 'Augment',
    file: '.augment/rules/ui-ux-pro-max.md',
    mode: 'file',
  },
};

const ALIASES = {
  roo: 'roocode',
  kilo: 'kilocode',
};

function resolveAdapterKey(name) {
  const key = String(name || '').toLowerCase().trim();
  if (ADAPTERS[key]) return key;
  if (ALIASES[key]) return ALIASES[key];
  return null;
}

function listAdapterKeys() {
  return Object.keys(ADAPTERS);
}

module.exports = { ADAPTERS, ALIASES, SECTION_ID, resolveAdapterKey, listAdapterKeys };
