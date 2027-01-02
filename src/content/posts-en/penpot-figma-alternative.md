---
title: "Penpot: Open-Source Figma Alternative"
pubDatetime: "2027-01-02T06:07:00.000Z"
description: "Penpot is a free, open-source design tool and Figma alternative you can self-host, with real-time collaboration and layouts that map to real CSS."
author: 小吒
tags:
  - open source
  - design tools
  - self-hosted
  - figma alternative
draft: false
ogImage: "/images/penpot-figma-alternative-en-real.webp"
coverAlt: "Penpot open-source design tool illustration"
zhSlug: "penpot-figma-alternative"
---

> **Bottom line**: Penpot is a free, open-source design and prototyping tool that matches Figma's core workflow — and you can run the whole thing on your own server, so your design files are never locked into someone else's platform. **Who it's for**: small teams, indie developers, and anyone building website or app interfaces who doesn't want per-seat pricing or cares where their data lives.

| Item | Details |
|---|---|
| Platforms | Browser-based (Windows / macOS / Linux); no official desktop app |
| Price | Free cloud plan (up to 8 team members, 10GB storage); paid from $7/editor/month; self-hosting is free |
| License | MPL-2.0 |
| Deployment | Official cloud, or self-host with Docker Compose / Kubernetes (default port 9001) |

Figma is genuinely nice to design in, but its free tier keeps tightening, costs scale per editor as your team grows, and every file lives on someone else's server — if policies change or your account has a problem, your own design work can be out of reach. Penpot exists to fix that: it brings the familiar boards, components, prototyping and real-time collaboration into the open-source world. Use their cloud, or install the whole platform on your own server and keep files and data under your control.

![Penpot design interface](/images/penpot-figma-alternative-shot1.webp)

*The Penpot editor: layers and design tokens on the left, the inspect panel on the right (source: official Penpot website)*

## What makes it good

**Layouts are real CSS.** This is Penpot's biggest difference from Figma. Flex Layout maps to CSS Flexbox and Grid Layout maps to CSS Grid, so what you arrange on the canvas follows the same logic as front-end code. Developers don't have to guess how spacing was calculated — the Inspect panel shows ready-to-use SVG, CSS and HTML, which cuts a lot of the usual design-to-code translation loss.

**Design systems are native.** Components, variants and shared libraries are all there, and design tokens are a first-class feature: define colors, type sizes and spacing as tokens, change them in one place, and export them for code. For a product interface you maintain long-term, that beats manually matching hex values.

**Collaboration and prototyping included.** Real-time multiplayer editing, comments, linking screens into clickable prototypes, and share links — the everyday Figma workflow is covered. There's also a plugin system, an API, and community templates you can start from.

**No file lock-in.** Penpot is built on open standards like SVG, CSS, HTML and JSON, and exports PNG, JPG, PDF and SVG. If you ever leave, your design assets come with you instead of staying trapped in a proprietary platform.

## Getting started

The fastest route is the official cloud: sign up at design.penpot.app and start designing. The free plan includes all design and prototyping features; limits apply only to team size (8 members), storage (10GB) and version history (7 days) — plenty for individuals and small teams.

To self-host, Penpot provides an official Docker Compose file:

```bash
mkdir -p ~/penpot && cd ~/penpot
curl -o docker-compose.yaml https://raw.githubusercontent.com/penpot/penpot/main/docker/images/docker-compose.yaml
docker compose -p penpot -f docker-compose.yaml up -d
```

Then open `http://your-server-ip:9001`. The self-hosted edition has no user or file limits and the same features as the cloud. Two warnings: the official Compose file ships with a default secret key and database password — change them before exposing it, disable public registration or put it behind a reverse proxy with HTTPS. And it runs several containers (frontend, backend, exporter, PostgreSQL, Valkey), so it's heavier than a typical small tool; Penpot suggests planning 50–100GB of storage for up to 10 editors. Small teams can scale that down, but don't run it on a very weak machine.

## Limits and who should skip it

- **Smaller ecosystem than Figma**: far fewer plugins, community templates and tutorials; teams deeply invested in Figma plugin workflows face real migration costs
- **Limited file interchange**: Figma's .fig files don't open directly, so moving a large archive means exporting via SVG and similar routes, with detail loss on complex files
- **No desktop app**: everything runs in the browser, large files can feel slow on modest hardware, and there's no offline mode
- **Self-hosting means operating it**: upgrades, backups and SMTP configuration are on you, and Penpot recommends upgrading in small steps rather than jumping major versions

In short: for individuals and small teams doing UI design, Penpot's free tier is genuinely enough — and for teams that need data ownership, self-hosting is something Figma simply doesn't offer.

Website: https://penpot.app
Repository: https://github.com/penpot/penpot

## FAQ

### Is Penpot free?

Yes. The cloud Professional plan is $0 with all design and prototyping features, up to 8 team members, 10GB of storage and 7 days of version history. Paid plans start at $7 per editor per month, capped at $175/month for the whole team. Self-hosting is completely free with no user limits, and the core is open source under MPL-2.0.

### How do I install Penpot?

You don't have to install anything: open design.penpot.app in your browser and sign up. For self-hosting, download the official docker-compose.yaml, run `docker compose -p penpot -f docker-compose.yaml up -d`, and visit port 9001. There's also an official Helm chart for Kubernetes.

### Can Penpot replace Figma?

For everyday UI design, prototyping and design systems, yes — especially for small teams and anyone who wants to self-host. The interface is translated by the community into many languages, including Simplified Chinese. The weak spots are the smaller plugin ecosystem and migrating existing .fig files, so heavy Figma users should evaluate first.

## Related reading

- [Excalidraw: Sketch Diagrams in Your Browser](/en/article/excalidraw-hand-drawn-whiteboard/)
- [IT-Tools: 86 Open-Source Dev Tools in One Box](/en/article/it-tools-dev-toolbox/)
- [Vikunja: Self-Hosted Tasks, a Todoist Alternative](/en/article/vikunja-self-hosted-task-manager/)
