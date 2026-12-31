---
title: "Craft Anything: AI Studies a Site, Then Builds It"
pubDatetime: "2026-12-08T03:00:00.000Z"
description: "Craft Anything studies the original software, has a coding agent build your version, then checks it. Rust, open source."
author: "Xiaozha"
tags: ["Tool", "Open Source", "AI"]
draft: false
ogImage: "/images/craft-anything-en-real.webp"
coverAlt: "Craft Anything workbench showing the study, build, check, and ready workflow"
zhSlug: "craft-anything"
---

> **Bottom line**: Craft Anything studies how the original software works, has a coding agent build your version, then checks it against the original. Pure Rust and open source, but still early alpha. **Who it is for**: developers who want to recreate a website, app, or game and can tolerate rough edges.

| Item | Details |
|---|---|
| Platform | Windows / macOS / Linux / FreeBSD |
| Price | Free and open source (bring your own coding agent) |
| License | MIT OR Apache-2.0 |
| Deployment | Release installers, or cargo from source |

You find a website with great interactions and want to build your own version.

Then you hit a wall: how is it organized internally? What structure does it use? Where does the data come from? You dig through DevTools for half an hour and still end up guessing. Ask AI to build it from a screenshot and it produces something that looks vaguely right but isn't.

**Craft Anything** is built for exactly that gap — it studies how the original works, has a coding agent build your own version, checks it against the original, and iterates. A clean-room engine written in pure Rust, open source. Here's what it does, whether it's usable now, and where it stops, per the official README.

## Four Steps: Study → Build → Check → Ready

The README lays out four steps, each explained in plain language:

```
Step A  Study: inspect the original — pages at every width, code, files, how it runs
   ↓
Step B  Build: a coding agent builds a new project in your requested stack
   ↓
Step C  Check: compare against the original and list what doesn't match yet
   ↓
Step D  Ready: open, play, preview, or ask for changes and let it refine
```

When a decision is yours, it asks in plain words via question and approval cards — no wall of jargon to decode.

**Two ways in**: the default Simple mode just needs "recreate this website" — pick a website, app, or game, paste the address, describe what you want, press Start. The project page shows the four steps live, what the agent is doing, a similarity measure, and buttons to open the result or its folder. Advanced mode is the full workbench — every tool (Ctrl/Cmd+K), functions, strings, pseudo-C, disassembly, hex, call graphs, evidence, jobs, logs, and the agent console.

Both drive the same engine.

![A website project in Craft Anything: checks list mismatches and similarity, an approval card, and four-step progress](/images/craft-anything-shot1.webp)

*Website project page: checks, similarity, and approval card (source: official repository)*

## Does It Actually Run Today?

This is the important part. The README is unusually specific about status (data from the official README, checked 2026-12-08):

**Works today:**

- ✅ Desktop app (Simple and Advanced), CLI, MCP server
- ✅ Study → Build → Check → Ready for websites, apps, and games, with Claude Code as builder
- ✅ Website checks at three screen widths
- ✅ Game rebuilds in Unity, Unreal, or Godot
- ✅ Deep mode with Ghidra
- ✅ Generated pictures and 3D models (opt-in, your own fal.ai key)
- ✅ Plugins (MCP servers, WASM components with the `wasm-plugins` option)

**Partly there:** building with API keys and other coding agents (implemented, not run live), behaviour checks for apps and games, a few engine tools tested only against stand-ins.

**Released:** installers for Windows, macOS, Linux, and FreeBSD on the Releases page — still alpha.

The first line says it plainly: **Status: early alpha.** Don't treat it as a stable production tool.

![Craft Anything Advanced workbench: function list, pseudo-C, agent Q&A, and the evidence ledger](/images/craft-anything-shot2.webp)

*The Advanced workbench (source: official repository)*

## Installation Is Simple, But There's a Bar

Requires Rust 1.97 or newer (a dependency needs it; `rustup update`). On Debian/Ubuntu the desktop app also needs a set of X11/Wayland/GTK development libraries. Then:

```
git clone https://github.com/storytold/craft-anything && cd craft-anything
cargo run --release -p craft-anything          # desktop app
cargo install --path apps/craft-anything-cli   # CLI
craft-anything-cli doctor                      # checks install, agents, engines
```

Building needs **a coding agent already signed in on your machine**; `doctor` tells you what's missing. Rebuilding from the CLI:

```
craft-anything-cli rebuild https://example.com "Recreate this website"
craft-anything-cli rebuild - "A snake game in Rust" --rounds 1
craft-anything-cli rebuild https://example.com "Make the header blue" --continue-in "<project folder>"
```

New projects go in `Documents/Craft Anything`. Each folder holds `craft.json` (request, target, status, history), `capture/` (what was recorded), `app/` (generated project), `checks/` (comparisons), `investigation.cany/` (evidence), and `inbox/` (open questions). That structure makes it easy to take over and keep editing yourself.

## Limits Up Front

- **Only software you own or are allowed to examine.** The README is explicit: it never bypasses DRM, logins, or anti-cheat.
- **It recreates layout, style, and behaviour — not assets.** The agent is told not to copy logos, photos, or text unless you confirm you own them or have permission.
- **Early alpha, uneven capability.** Website rebuilds are the most mature; app and game behaviour checks are still on the way.
- **Rust 1.97 is a real requirement.** Older environments need a toolchain upgrade first.

## FAQ

### How do I install Craft Anything?

Grab an installer from Releases, or build from source with Rust 1.97+ via cargo run --release; the doctor command reports what is missing.

### Is it free? Is there a Chinese README?

Yes, open source and free, with a Simplified Chinese README. Building still needs a signed-in coding agent on your machine, which you pay for separately.

### Can I use it to clone someone else's software?

Only software you own or are allowed to examine. It never bypasses DRM, logins, or anti-cheat, and rebuilds recreate layout and behaviour, not assets.

## Related

- [Build Your First AI Skill From Scratch](/en/article/build-your-own-skill/)
- [Agent Skills: Make AI Follow Your Rules](/en/article/agent-skills/)
- [agent-browser: Let AI Click Web Pages Itself](/en/article/agent-browser/)

## Resources

- Repository: https://github.com/storytold/craft-anything
- Chinese README: https://github.com/storytold/craft-anything/blob/main/README.zh.md
- Releases: https://github.com/storytold/craft-anything/releases
- Detailed status: https://github.com/storytold/craft-anything/blob/main/docs/STATUS.md
- Roadmap: https://github.com/storytold/craft-anything/blob/main/docs/ROADMAP.md

MIT OR Apache-2.0, with a Simplified Chinese README. For a first try, pick a simple website — paste a URL, write one sentence, and see how far the four steps get. Don't throw a large game at it; at alpha stage it'll bounce right back.
