---
title: "Agent Skills vs MCP: What's the Difference?"
pubDatetime: "2026-12-01T00:00:00.000Z"
description: "MCP decides whether AI can reach your tools; Skills decide how it behaves. When to use each, and when to combine them."
author: "Xiaozha"
tags: ["AI", "Open Source", "Tutorial"]
draft: false
ogImage: "/images/agent-skills-vs-mcp-en-real.webp"
coverAlt: "An intern, a laptop, and a job manual illustrating MCP and Agent Skills"
zhSlug: "agent-skills-vs-mcp"
---

> **In one line**: MCP decides whether AI can reach tools and data; Agent Skills decide what rules it follows once it gets there — one is the interface, the other is the job manual, and most of the time you combine them rather than choose. **Who it's for**: anyone who wired MCP into Claude Code or similar tools and found the AI still ignoring team conventions.

| Item | Details |
|---|---|
| What MCP is | A tool-calling protocol that plugs external capabilities (Git, databases, browsers) into AI |
| What an Agent Skill is | A folder built around a SKILL.md instruction file, loaded in full only when a task matches |
| Price | Both are open standards/formats and free in themselves; specific MCP servers and AI clients follow their own sites |
| How to install | MCP: configure a server address or command in your client. Skill: drop the folder into your skills directory |

A reader asked me: I installed the Git MCP for Claude Code, so why does it still ignore our team's commit message format?

That question hits the exact confusion most people have when they first meet these two things. MCP and Agent Skills both seem to be about "making AI more capable" — so if you install MCP, shouldn't the AI just know what to do?

No. They handle completely different jobs.

## The short answer

**MCP gives the AI hands and eyes. A Skill gives it a job manual.**

Stick with the intern analogy. Picture the AI as a smart new hire on day one who knows nothing about your company:

- A prompt is something you say out loud. It's gone when the conversation ends.
- **MCP** is the laptop, the Git account, the read-only database access — it lets them touch real things.
- **A Skill** is the manual on their desk — it tells them how this job is done and what "done" looks like.

One solves "can I reach it", the other solves "now that I can reach it, what are the rules?"

Which answers the reader's question: the Git MCP let the AI read the diff, but "how we write commit messages" is a rule, and rules go in a Skill. Giving the intern a laptop doesn't mean they automatically know your documentation standards.

![MCP architecture diagram: AI applications connecting to data sources and tools through MCP](/images/agent-skills-vs-mcp-shot1.webp)

*MCP standardizes the connection between AI applications and external tools. Source: MCP official site*

## Where they actually differ

| | MCP | Agent Skill |
|---|---|---|
| What it is | A tool-calling protocol that plugs in external capabilities | A folder containing instructions for the AI |
| What it solves | Whether the AI can reach external systems and data | What rules it follows once it gets there |
| How you install it | Configure a server address or command in your client | Drop a folder into your skills directory |
| Context cost | Tool descriptions stay loaded, results come back on demand | Only a one-line summary loads; full text on match |
| Typical examples | Git, databases, browser, filesystem | Commit conventions, report formats, debugging flows |
| Who maintains it | Usually the service provider | You, or whoever knows that job best |

The one-line version: **MCP is an interface, a Skill is knowledge.**

## Why they're easy to confuse?

Because the docs themselves call them complementary (the official line is that Skills can complement MCP servers), and they tend to show up together. But complementary doesn't mean identical.

Think of it this way: **MCP puts the tools on the table, the Skill teaches the AI which one to pick up and how to use it.**

Without tools, the best manual in the world can't get the job done — the AI knows it should query the database but has no connection to it.
Without the manual, a full toolbox leads to messy work — the AI can read and write but has no idea about your conventions.

## When one is enough?

**MCP alone:**
You need the capability itself, not a repeatable process. Ask the AI to check last week's orders in the database, screenshot a page, or read a GitHub issue. These are one-off operations — plug in the tool and go. No manual needed.

**A Skill alone:**
The work is local, rules-driven, and never touches an external system. A report in a fixed format, a code review checklist, restructuring a class of documents into a consistent shape. Write the steps and templates into `SKILL.md` and the AI follows them.

## When to use both?

The genuinely useful setups usually combine them. Two examples from my own workflow:

**Example 1: commit messages.**
The Git MCP lets the AI read the staged diff. The `commit-message-writer` Skill defines which prefix to pick, the title length limit, and when to suggest splitting into two commits. With both installed, the AI can "read it" and "write it right." Remove either one and you're back to the reader's question.

**Example 2: data-backed weekly reports.**
A Postgres MCP lets the AI query the database. The report Skill says "this metric is calculated per calendar week, compare against the same period last week, and call out anomalies separately." MCP fetches the numbers, Skill handles the calculation and the wording.

The rule of thumb: **if a task needs both access to an external system and a set of rules you want followed, use both.**

## Mistakes I made

**1. Treating it as either/or.**
I spent a while deciding "should I configure an MCP or write a Skill?" Turned out to be a false choice. The real question is: what's missing — tools, or rules? If both are missing, build both.

**2. Baking process into an MCP.**
I once tried to encode "how the weekly report is calculated" into an MCP tool description. Every rule change meant restarting the service, and nothing was reusable. Moving it into a Skill meant changing a single line.

**3. Putting changing data in a Skill.**
Skills are for flows, rules, and templates — not live data. Write "which codes are currently active" into a Skill and you've built something that expires the moment it's written. Let a tool fetch that instead.

**4. Installing MCPs without checking permissions.**
An MCP is a real authorization. Scope Filesystem access to the directories you need, never the whole disk, and use a read-only database account when that's enough. Skills deserve the same care: read the scripts inside before installing — they can carry code as well as instructions.

## Which to start with?

If you're new to both, here's how I'd approach it:

1. **Work out what's missing.** Can the AI not reach your data and tools (add MCP), or can it reach them but ignore your conventions (add a Skill)?
2. **Start with the most annoying task.** Anything you've repeated five times with roughly the same steps is a good first Skill. An external system you query every week is a good first MCP.
3. **Don't install everything at once.** Add one, use it for a week, check whether it actually saved you time, then decide on the next. Piling up tools you don't use is just baggage.

## The bottom line

MCP gives the AI tools, a Skill gives it rules. Tools decide whether it can reach the work; rules decide whether it does the work right.

Next time you're torn between the two, ask: does this intern need a laptop with internet access, or a manual that says "here's how we do things"? Most of the time, the answer shows up on its own.

## FAQ

### Can I just install MCP and skip Skills?

For one-off operations, yes — query a database once, take a screenshot, and the tool connection is enough. But anything with fixed conventions (commit message format, report definitions, debugging flows) needs a Skill, or you'll re-explain the rules every time and still get drift.

### Which should I learn first, Skills or MCP?

Work out what's missing: if the AI can't reach your data and tools, add MCP first; if it can reach them but ignores your conventions, write a Skill first. Start with the most annoying repeated task, and don't install everything at once.

### Are there security risks in installing MCP servers and Skills?

Yes — both are real grants of access. Give MCP only the directories it needs and read-only accounts where possible, never the whole disk; a Skill can contain scripts, so read its contents before using it.

**Official sites**: [Model Context Protocol](https://modelcontextprotocol.io/) / [Agent Skills](https://agentskills.io/)

## Related reading

- [Agent Skills: Make AI Follow Your Rules](/en/article/agent-skills/)
- [Build Your First AI Skill From Scratch](/en/article/build-your-own-skill/)
- [MCP Ecosystem 2026: Plugins for AI Coding Tools](/en/article/mcp-ecosystem/)
