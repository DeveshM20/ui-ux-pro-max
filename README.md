# ui-ux-pro-max-cli

Give any AI coding assistant a senior product designer's eye. `uipro` drops a
battle-tested UI/UX ruleset (visual hierarchy, color & contrast, spacing,
accessibility, motion, empty/loading/error states, and more) into your
project, in the exact file format each assistant already knows how to read.

## Install

```bash
npm install -g ui-ux-pro-max-cli
```

## Usage

```bash
# Go to your project
cd /path/to/your/project

# Install for your AI assistant
uipro init --ai claude      # Claude Code
uipro init --ai cursor      # Cursor
uipro init --ai windsurf    # Windsurf
uipro init --ai antigravity # Antigravity
uipro init --ai copilot     # GitHub Copilot
uipro init --ai kiro        # Kiro
uipro init --ai codex       # Codex CLI
uipro init --ai qoder       # Qoder
uipro init --ai roocode     # Roo Code
uipro init --ai gemini      # Gemini CLI
uipro init --ai trae        # Trae
uipro init --ai opencode    # OpenCode
uipro init --ai continue    # Continue
uipro init --ai codebuddy   # CodeBuddy
uipro init --ai droid       # Droid (Factory)
uipro init --ai kilocode    # KiloCode
uipro init --ai warp        # Warp
uipro init --ai augment     # Augment
uipro init --ai all         # All assistants
```

Each run is idempotent: running the same `--ai` again updates the guidelines
in place instead of duplicating them. When two assistants share a convention
(for example Codex CLI, OpenCode, and Droid all read `AGENTS.md`), `uipro`
writes it once and reuses it for the rest.

## Where things get written

| Assistant | File |
| --- | --- |
| Claude Code | `CLAUDE.md` (section) |
| Cursor | `.cursor/rules/ui-ux-pro-max.mdc` |
| Windsurf | `.windsurfrules` (section) |
| Antigravity | `.antigravity/rules/ui-ux-pro-max.md` |
| GitHub Copilot | `.github/copilot-instructions.md` (section) |
| Kiro | `.kiro/steering/ui-ux-pro-max.md` |
| Codex CLI | `AGENTS.md` (section) |
| Qoder | `.qoder/rules/ui-ux-pro-max.md` |
| Roo Code | `.roo/rules/ui-ux-pro-max.md` |
| Gemini CLI | `GEMINI.md` (section) |
| Trae | `.trae/rules/ui-ux-pro-max.md` |
| OpenCode | `AGENTS.md` (section) |
| Continue | `.continue/rules/ui-ux-pro-max.md` |
| CodeBuddy | `.codebuddy/rules/ui-ux-pro-max.md` |
| Droid (Factory) | `AGENTS.md` (section) |
| KiloCode | `.kilocode/rules/ui-ux-pro-max.md` |
| Warp | `WARP.md` (section) |
| Augment | `.augment/rules/ui-ux-pro-max.md` |

"Section" files are shared documents the project may already own (like
`CLAUDE.md`); `uipro` inserts its guidelines between
`<!-- ui-ux-pro-max:start -->` / `<!-- ui-ux-pro-max:end -->` markers and
leaves the rest of the file alone. All other files are dedicated rule files
owned entirely by `uipro`.

## Development

```bash
npm install
npm test
node bin/uipro.js init --ai claude
```
