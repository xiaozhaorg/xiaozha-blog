---
title: "7 OpenCode Plugins Worth Keeping Installed"
pubDatetime: "2026-12-08T06:00:00.000Z"
description: "Seven OpenCode plugins for auto-resume, context pruning, memory blocks, a session sidebar and a TPS meter, with npm package names."
author: "Xiaozha"
tags: ["Tool", "AI", "Productivity"]
draft: false
ogImage: "/images/opencode-plugins-en-real.webp"
coverAlt: "OpenCode terminal with a plugin list showing what seven plugins do"
zhSlug: "opencode-plugins"
---

> **Bottom line**: These seven OpenCode plugins each fix a different pain — stalled sessions, bloating context, memory, parallel sessions, speed readouts, SSH, and writing less code — so add them one at a time instead of installing all seven at once. **Who it's for**: people already using OpenCode for long tasks, parallel sessions, or editing code on remote machines.

| Item | Details |
|---|---|
| Platform | OpenCode terminal TUI (macOS / Windows / Linux, plus a desktop app); plugins are community npm packages |
| Price | OpenCode itself is free; model usage depends on your provider; check each plugin's repo for its terms |
| License | OpenCode itself is MIT; each plugin's license is in its own repo |
| Setup | Local install: `opencode plugin add <package>`, added one at a time by pain point |

![OpenCode terminal TUI session](/images/opencode-plugins-shot1.webp)
*An OpenCode terminal TUI session — the interface these plugins plug into. Source: official OpenCode repository README*

After a while with OpenCode, the same annoyances show up.

A session stalls and you have to go back and restart it by hand. Context keeps growing, burning tokens with no obvious way to stop it. You want to see tokens per second and there's nowhere to look. With several sessions open, you can't keep track of which is which. Editing code over SSH means reconnecting every time.

There are plugins for all of it — but plugins have their own trap: install too many you don't need and you slow down startup and eat context for nothing.

Here are the 7 I keep. **Package names, versions, and official descriptions were each verified against the npm registry** (checked 2026-12-08) — check again yourself before installing.

## One Command to Install

```
opencode plugin add <package>
```

## Seven Plugins, Pick by Your Pain

**1. Auto-resume stalled sessions — `opencode-auto-resume`** v1.2.13

Official description: automatically resumes stalled LLM sessions. When a session stalls or dies, it picks back up on its own. The most useful one here for long-running tasks.

**2. Trim context — `@tarquinen/opencode-dcp`** v3.2.2

Official description: optimizes token usage by pruning obsolete tool outputs. Old tool outputs get pruned so context doesn't grow without bound. The longer the task and the more tool calls, the more it saves.

**3. Editable memory blocks — `opencode-agent-memory`** v0.3.1

Official description: Letta-style editable memory blocks for OpenCode. Gives the agent a memory layer you can edit directly, instead of re-explaining your project every new session. Good for repos with stable conventions.

**4. Session sidebar — `opencode-sessions-sidebar`** v0.2.0

Official description: OpenCode TUI plugin displaying active sessions list in the sidebar. Active sessions listed in the TUI sidebar, so you don't have to remember session numbers when working in parallel.

**5. Token speed meter — `opencode-tps-meter`** v0.4.2

Official description: Live tokens-per-second meter for OpenCode (v1 and v2). A live tokens-per-second readout. Useful for spotting a model that's dragging its feet or comparing endpoints.

**6. SSH sessions — `opencode-plugin-ssh`** v0.3.0

Official description: Persistent interactive SSH sessions, profiles, remote SFTP/SCP transfers. Persistent sessions, saved profiles, and remote file transfers — no reconnecting every time you edit code on a server.

**7. Lazy mode — `@dietrichgebert/ponytail`** v5.3.3

Official description: Lazy senior dev mode for AI agents. The best code is the code you never wrote. The idea is to make the agent write less and reuse more. The name is cheeky; the principle isn't.

## Why Not Install All Seven

These seven solve seven different problems. You probably don't have all of them.

- ✅ **Short tasks only:** start with 1 and 5 — resume and speed, that's enough
- ✅ **Context keeps blowing up:** add 2 to prune old tool output
- ✅ **Parallel sessions:** add 4 for the sidebar
- ✅ **Editing on a server:** add 6
- ✅ **Stable project conventions:** add 3
- ✅ **Want less code written:** add 7

Add one at a time based on the pain you actually feel — that way, when something breaks, you know which plugin did it. **Installing all seven at once** is the slowest way to debug a problem.

## Known Limits

- These are community plugins, **versions change**, and APIs may move with the OpenCode main program. Run `npm view <package>` yourself to check the latest.
- They aren't built-in features. If one breaks, check its own repo before filing against OpenCode core.
- Context-pruning plugins change what the agent can see. Behaviour shifts are expected — if answers start going sideways, check whether pruning went too far first.

## FAQ

### How do I install an OpenCode plugin?

One command: `opencode plugin add <package>`, using the package name in each plugin's heading above. Add them one at a time based on the pain you actually feel, and run `npm view <package>` first to check the latest version — that way, if something breaks, you know which plugin did it.

### Are OpenCode and these plugins free?

OpenCode itself is free and open source (MIT). The seven here are community plugins installed via npm; each one's license and terms live in its own repo. What can actually cost money is model usage, which depends on the provider you connect — check the official site and your provider for current pricing.

### Do these plugins have a Chinese interface?

The official descriptions of all seven plugins checked here are in English. Whether any of them offers a Chinese UI is up to each plugin's repo — don't assume it does; check the package's repository before installing if that matters to you.

## Resources

- OpenCode: https://opencode.ai/
- Official repository: https://github.com/anomalyco/opencode
- Plugin docs: https://opencode.ai/docs/plugins/
- npm search: https://www.npmjs.com/

Versions and descriptions from the npm registry, checked 2026-12-08. If a plugin misbehaves, open an Issue on its own repo — don't just put up with it.

## Related

- [Claude Code Guide 2026: Use It in China](/en/article/claude-code-tutorial/)
- [Codex CLI Guide: Install, Sign In, Run (2026)](/en/article/codex-cli-getting-started/)
- [MCP Ecosystem 2026: Plugins for AI Coding Tools](/en/article/mcp-ecosystem/)
