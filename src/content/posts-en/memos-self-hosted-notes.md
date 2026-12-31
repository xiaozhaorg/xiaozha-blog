---
title: "Memos: A Self-Hosted Timeline for Quick Notes"
pubDatetime: "2026-12-29T08:00:00.000Z"
description: "Memos is an open-source self-hosted notes app: write Markdown, everything lands on a personal timeline with tags."
author: 小吒
tags:
  - open source
  - notes
  - self-hosted
  - Markdown
draft: false
ogImage: "/images/memos-self-hosted-notes-en-real.webp"
coverAlt: "Memos arranging short notes along a personal timeline"
zhSlug: "memos-self-hosted-notes"
---

> **Bottom line**: Memos is open-source, self-hosted fragment notes: open it, write, and everything lands on a timeline tied together by tags, with per-note privacy. **Who it's for**: anyone whose ideas die in chat threads and who does not want to hand their scribbles to a cloud notes service.

| Item | Details |
|---|---|
| Platform | Web (self-hosted service, browser access) |
| Price | Free and open source, no subscription tiers |
| License | MIT |
| Deployment | One Docker command, port 5230, all data in one folder |

You have done this: an idea pops into your head, so you fire it into a chat window or a "send to self" thread. Two weeks later you scroll and scroll and cannot find it. Writing a proper note for a single sentence, meanwhile, feels absurd — a title, a folder, a template, all for twelve words.

Fragments do not need a more powerful notes app. They need a place you can open, write in, and never organize. That is exactly what Memos is: an open-source, self-hosted note-taking app that gathers your everyday thoughts into a personal timeline.

## No titles, no folders, just a timeline

Memos is deliberately lightweight:

- **One sentence is a whole memo**: jot a line or take your time with something longer, using Markdown when you want structure. You never have to decide which notebook it belongs in first
- **Organized by day**: each memo stays with the day you wrote it, so scrolling back is scrolling through your own timeline. Tags connect related thoughts across those days, which is how you pick a topic back up or find something you remember writing
- **Your data, your server**: the service runs on your own machine, so your record never passes through anyone's cloud notes
- **Sharing you control**: every memo can stay private, be shared with family and friends, or be published on the web. In shared spaces, several people can write alongside each other while each keeps their own memos

There is also an official web clipper for Chrome and Firefox that saves pages, selections and images into your memos as Markdown with a link to the source. An API and MCP server let your own scripts and AI tools write into the timeline too — handy for having an automation log its results where you will actually see them.

Compare it with [Inkstone](/en/article/inkstone-markdown-notebook), which I wrote about earlier: Inkstone is a structured Markdown notebook with backlinks, built for knowledge that has taken shape. Memos handles the step before that — catching a thought while it is still a fragment. The two complement each other; let fragments pile up in Memos, then promote the keepers into your real notes.

![Memos timeline with calendar, tags, and memos by day](/images/memos-self-hosted-notes-shot1.webp)

*The Memos timeline (source: official repository)*

## Installing: one Docker command, one folder to back up

The official quick start is refreshingly short. With Docker installed:

```bash
docker run -d \
  --name memos \
  -p 5230:5230 \
  -v ~/.memos:/var/opt/memos \
  neosmemo/memos:stable
```

Open `http://localhost:5230` and create the first account. Everything Memos keeps lives in the mounted `~/.memos` folder, so backing up means copying one directory — no database export ritual to learn first, which makes it friendly for self-hosting beginners.

The `stable` image tag follows stable releases; if you prefer, a month tag pins you to that month's newest stable build. The project is MIT-licensed and free, with no subscription tiers.

## The boundary: great for fragments, not a knowledge base

Be clear about what it is not: no folder hierarchy, no backlink graph, and long-form writing or systematic knowledge management is not its strength. If you want a "second brain", Memos will feel too thin.

Two self-hosting basics apply as well. Running it yourself means backups and upgrades are your job (mercifully, one folder). And if you expose the instance to the internet so your phone can always reach it, use a strong password and put HTTPS in front via a reverse proxy — do not leave it bare. The per-memo public option is convenient, but think before you click: private and public differ by a single toggle.

## Who it is for

- People whose ideas live in chat threads and can never be found again
- Anyone who wants a quick-capture inbox without handing their fragments to a cloud notes service
- NAS or mini-server owners happy to run one more lightweight Docker container

If your notes are mostly long documents and structured systems, or you want zero maintenance, skip it and use a mature notes app instead.

## Get it

- Repository: [github.com/usememos/memos](https://github.com/usememos/memos) (MIT licensed; the Docker quick start is right in the README)

## FAQ

### How do I install Memos?

With Docker it is one `docker run` command; open port 5230 and create the first account. Backing up means copying the one mounted folder.

### Is Memos free?

Yes — MIT licensed with no subscription tiers. Your only cost is the NAS or small server it runs on.

### Can Memos replace Notion or Obsidian?

No, and that is not its job. It has no folder hierarchy or link graph; it catches ideas the moment they appear. Structured knowledge still belongs in a full notes tool — the two pair well.

## Related

- [Inkstone: Self-Hosted Markdown Notes on Cloudflare](/en/article/inkstone-markdown-notebook/)
- [Karakeep Self-Hosted Bookmarks With AI Tagging](/en/article/karakeep-bookmarks/)
- [FreshRSS: Self-Host Your RSS Reader](/en/article/freshrss-self-hosted-reader/)

