---
title: "Gemini CLI in Practice: The Free Terminal AI Coding Agent"
pubDatetime: "2026-10-25T00:00:00.000Z"
description: "Gemini CLI guide: 1,000 free requests a day, install, auth modes, MCP setup, and how it differs from Claude Code."
author: 小吒
tags:
  - Tutorial
  - AI Coding
  - Free Tools
draft: false
ogImage: "/images/gemini-cli-tutorial-en-real.webp"
coverAlt: "Close-up of an Ubuntu terminal screen showing a green command prompt and a white sudo command on a black background"
zhSlug: "gemini-cli-tutorial"
---

> **One-line verdict**: Gemini CLI is the most generous free terminal AI coding agent: sign in with a personal Google account for 1,000 requests a day, a 1M-token context, and open source. **Who it's for**: developers who want a zero-cost terminal agent for small edits, lookups, and reading unfamiliar codebases.

| Item | Details |
|---|---|
| Platform | Terminal CLI (requires Node.js 20+) |
| Price | Free 1,000 requests/day with a personal Google account; API key has its own free tier |
| License | Apache 2.0 (see the official repository) |
| Deployment | Run via npx, install globally with npm, or Homebrew |

The terminal AI coding space got crowded in 2026, with Claude Code, Codex CLI, and Gemini CLI as the main three. The first two have an entry fee — Claude Code needs a paid Claude subscription, Codex needs a ChatGPT account or API access.

Gemini CLI is the exception: **sign in with a personal Google account and you get 1,000 free requests per day, a 1M-token context window, and it is open source.**

This article covers getting productive with it, plus how it actually differs from Claude Code — not "which is stronger," but "which for which job."

## The free tier: what you actually get

Gemini CLI runs two quota systems:

**Google account sign-in (recommended)**

- 60 requests per minute
- 1,000 requests per day
- No card required

**API key (Google AI Studio)**

- A free daily quota, plus metered billing beyond it
- The upside: you pick the model and can call it from scripts

For individual use, Google sign-in is the right default. 1,000/day sounds generous until you realize one agent task routinely burns a dozen-plus requests (read files, plan, edit, run tests, read the failure, fix again). It suits **interactive development**, not unattended batch jobs running in the background.

## How Do You Install It?

You need Node.js 20+. Check:

```bash
node --version
```

Upgrade Node if it is older. Then pick one of three:

```bash
# Option 1: npx, run without installing (good for a first look)
npx @google/gemini-cli

# Option 2: global install, the daily driver
npm install -g @google/gemini-cli

# Option 3: Homebrew (macOS/Linux)
brew install gemini-cli
```

Launch it from any project directory:

```bash
cd ~/projects/my-app
gemini
```

First run asks for a theme color, then authentication. A browser opens the Google sign-in page; credentials cache locally so you only do it once.

## How Do You Pick an Auth Mode?

`/auth` switches between them at any time:

| Mode | Use case | Quota |
|---|---|---|
| **Personal Google account** | Daily interactive development | 60/min, 1,000/day, free |
| **API key** | Pinning a model, scripting calls | Free tier + metered |
| **Vertex AI** | Enterprise GCP projects, audit logs | Billed through GCP |

API key setup:

```bash
# Generate at https://aistudio.google.com/app/apikey
export GEMINI_API_KEY="your-key"
# Persist it so you stop retyping
echo 'export GEMINI_API_KEY="your-key"' >> ~/.bashrc
```

**One security note**: an API key is ownership of your quota. Never commit it. Use a `.env` file with `.gitignore`, not hardcoded values.

## What Are the Three Core Interactions?

Inside `gemini`, the interaction model resembles Claude Code, with a few of its own conventions:


![Gemini CLI terminal interface with chat, file writing, and input box](/images/gemini-cli-tutorial-shot1.webp)

*The Gemini CLI terminal interface (source: official repository google-gemini/gemini-cli)*

**`@` references a file** — feeds it into context without copy-paste:

```
> Look at the performance issues in @src/main.py
```

**`!` runs a shell command** — no need to exit the session:

```
> !ls -la
```

**Plain conversation** — it reads files, proposes changes, and shows a diff for confirmation before editing.

There is also built-in Google Search grounding: ask about an API that changed last week and it searches live instead of answering from stale training data. That alone removes a whole class of wrong answers.

## GEMINI.md: hierarchical context, finer-grained than CLAUDE.md

Gemini CLI stores project instructions in `GEMINI.md`, analogous to Claude Code's `CLAUDE.md`. Its loading mechanism is **hierarchical**:

| Location | Scope |
|---|---|
| `~/.gemini/GEMINI.md` | Global, applies to every project |
| Project root `GEMINI.md` | Applies to that project |
| Subdirectory `GEMINI.md` | Applies once you enter that subdirectory |

So general preferences ("comments in Chinese," "no `any` types") go in the global file, project stack and test commands go in the project file, and module-specific conventions go in the subdirectory file. Instructions get more specific the deeper you go.

A practical project-level GEMINI.md:

```markdown
# Project Context

## Stack
- Python 3.12 + FastAPI + PostgreSQL
- Package management with uv, not pip

## Common commands
- Tests: uv run pytest -q
- Lint: uv run ruff check .
- Migrations: uv run alembic upgrade head

## Conventions
- Never hand-edit migrations; always generate with alembic
- Every function needs type annotations
- Commit messages in Chinese
```

Have the AI draft the first version: inside `gemini`, say "read this project and generate a GEMINI.md for it" — it scans the code and fills in the structure, then you hand-edit.

## How Do the Two Modes Differ?

This is Gemini CLI's most practical feature, and the one most people miss:

**Sandbox mode** — restricts file access to the project directory and blocks system-level commands. Use it on codebases you do not fully trust, or when you would rather it never touch `~/.ssh`.

**YOLO mode** — auto-accepts all file edits and runs shell commands without asking. Fully hands-off, good for batch jobs, but **only in scenarios you completely trust** — like asking the AI to add a header to 50 files.

They stack:

```bash
# Confined to the directory AND fully automatic
gemini --sandbox --yolo
```

For daily development: leave both off (confirm each step). Turn on sandbox for bulk refactors. Consider yolo only for unattended runs — and always on a clean git branch first.

## How Do You Extend It with MCP?

Gemini CLI supports MCP, configured in `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/Users/you/projects"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "your-token"
      }
    }
  }
}
```

Restart `gemini` and the tools appear. For the full MCP workflow and server list, see this site's [MCP ecosystem and practice](/en/article/mcp-ecosystem/).

## How Does It Really Differ from Claude Code?

The internet is full of "Gemini CLI vs Claude Code" posts that all conclude "it depends." Here is the specific version:

| Dimension | Gemini CLI | Claude Code |
|---|---|---|
| Entry cost | Google account, free | Claude subscription (~$20/mo) |
| Free quota | 1,000 requests/day | Usage window inside the subscription |
| Context | 1M tokens | 200K (long context priced separately) |
| Code quality (complex refactors) | Usable, occasional rework | Steadier, higher first-pass success |
| Search grounding | Built-in Google Search | None; training data only |
| Editor independence | Terminal-native | Terminal-native |

**How I actually use it**: both installed. Small edits, lookups, and reading unfamiliar codebases go to Gemini CLI — the free quota means I do not think about cost. Cross-file refactors and anything needing rigorous reasoning go to Claude Code.

The 1M context is a genuine advantage: hand it a mid-sized repo plus docs and it really does read all of it. Google Search grounding is unique too — ask about a library's breaking change from last month and it searches before answering instead of guessing.

## How Do You Stretch the Quota?

1,000/day goes fast if you are careless:

1. **Split tasks.** "Analyze first, then change" costs roughly half of "refactor this whole module" — failed retries burn the most.
2. **Feed files precisely with `@`.** Do not say "look at that config file"; use `@config.yaml`.
3. **Write a good GEMINI.md.** Fewer repeated file reads to reconstruct context.
4. **Batch work via scripts, not interactive agents.** A direct API call is far cheaper than an agent loop.

## Summary

Gemini CLI is the most generous free option in 2026's terminal AI coding field: Google sign-in, 1,000 requests/day, 1M context, open source. It is not a full replacement for Claude Code — complex reasoning and refactor quality still lag — but as a **daily partner and second opinion**, the free quota has no equal.

Install it and start with a zero-risk task like "summarize this project's structure."


## FAQ

### Is Gemini CLI really free?

A personal Google account gets 1,000 requests per day at 60 per minute, no card required. An agent task often burns a dozen requests, so it suits interactive development rather than unattended batch jobs.

### How do I install Gemini CLI?

Install Node.js 20+ first, then try npx @google/gemini-cli, install globally with npm install -g @google/gemini-cli, or use Homebrew on macOS/Linux. First launch walks you through theme selection and Google sign-in.

### Can Gemini CLI replace Claude Code?

Not fully. Gemini CLI is great value for small edits, lookups, and reading large repos, with built-in Google Search; Claude Code is steadier for cross-file refactors and rigorous reasoning. Installing both and splitting the work is the practical setup.

Official repository: [github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)

## Related reading

- [Claude Code Guide 2026: Use It in China](/en/article/claude-code-tutorial/)
- [2026 Free AI Coding Assistants Compared](/en/article/free-ai-coding-tools-2026/)
- [MCP Ecosystem 2026: Plugins for AI Coding Tools](/en/article/mcp-ecosystem/)
