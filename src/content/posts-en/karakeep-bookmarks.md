---
title: "Karakeep Self-Hosted Bookmarks With AI Tagging"
pubDatetime: "2026-12-29T00:35:00.000Z"
description: "Karakeep is a self-hosted bookmark and read-it-later app with AI tagging, summaries and full-text search on your server."
author: 小吒
tags:
  - open source
  - self-hosted
  - bookmark manager
  - productivity
draft: false
ogImage: "/images/karakeep-bookmarks-en-real.webp"
coverAlt: "Karakeep self-hosted bookmarks with AI auto-tagging"
zhSlug: "karakeep-bookmarks"
---

> **In one line**: an open-source, self-hosted bookmark and read-it-later app where AI tags and summarizes what you save, and full-text search covers page content, PDFs and even OCR'd image text. **Who it's for**: compulsive savers, former Pocket/Omnivore users, and self-hosters with a NAS or server already running.

| Item | Details |
|---|---|
| Platforms | Web / Chrome, Firefox, Safari extensions / iOS / Android |
| Price | Self-hosting is free; hosted Karakeep Cloud pricing on the website; online AI APIs are pay-per-use |
| License | AGPL-3.0 |
| Deploy | Docker Compose (port 3000 by default); full setup includes Meilisearch and headless Chrome |

Your browser bookmarks have grown into the hundreds, folders inside folders. Then you need that article from last month, remember roughly what it was about, cannot recall the title for the life of you, dig for ten minutes, give up, and go back to a search engine hoping for luck.

The problem is not saving things. It is that nobody organizes them afterwards. Karakeep (formerly Hoarder, renamed in 2025) exists for exactly this: an open-source, self-hosted bookmark and read-it-later app where you just throw things in and it does the organizing.

![Karakeep dashboard with saved links, tags and lists](/images/karakeep-bookmarks-shot1.webp)
*The Karakeep dashboard. Source: official repository*

## Throw it in, it sorts itself out

Links, simple notes, images and PDFs all fit. Save a link and it fetches the title, description and preview image automatically, so no manual renaming. Two core abilities do the heavy lifting:

- **AI auto-tagging and summaries**: a language model reads what you saved and generates tags, plus a summary if you want one. You do not have to invent tags or worry about forgetting some; later you browse by tag or just search. The model can be an online API like OpenAI, or a local one through [Ollama](/en/article/ollama-local-llm) so your content never leaves your own machine. AI is optional — skip it and Karakeep still works as a plain bookmark manager, just without the automatic organizing
- **Full-text search**: it searches more than titles. Page content, PDFs, even text OCR'd out of images is searchable, and semantic search is supported too. A fuzzy memory like "it said something about Docker backups" is enough to fish the article back out

Also handy: bookmarks go into lists, and lists can be shared for collaboration; you can highlight passages; full-page archiving keeps a copy even if the original disappears; RSS feeds can auto-save into it; and importers for Pocket, Omnivore and browser bookmarks mean your old collection does not have to start from zero.

## Saving and reading

The entry points are complete: browser extensions for Chrome, Firefox and Safari, so a good article is one click from saved; iOS and Android apps, so anything you find on your phone goes in through the share sheet; and offline reading on mobile. Save while scrolling on your phone, read properly at your desk — the read-it-later loop is closed.

## Deployment: one Docker Compose, but not a toy

The official route is Docker Compose: download the compose file, fill in a few environment variables (random secrets and the like), run `docker compose up -d`, and open port 3000 in your browser. If you have a NAS or a small home server, following the docs is straightforward.

But set expectations: this is not a single-binary toy. The full setup runs Meilisearch for search and a headless Chrome for crawling pages and taking screenshots alongside the main app, so it uses more memory than your average self-hosted service. There is an official minimal install that drops those dependencies, but search disappears entirely and page crawling gets worse — and search is the most valuable part, so I would not cut it.

Two more realities. First, AI tagging either costs money through an online API (pay per use, and the bill grows with your collection) or runs on a local model (electricity, GPU, and tag quality that depends on model size). Second, the usual self-hosting rule: downtime, backups and upgrades are on you, and nobody compensates you if years of bookmarks vanish.

If running a server sounds like too much, there is an official hosted option, Karakeep Cloud. Your data lives with them, which defeats the self-hosting point, but it is there if convenience wins.

## Who it is for

- Compulsive savers who forget everything they bookmark and find things by luck
- Former Pocket or Omnivore users who want a replacement where the data stays theirs
- People already into self-hosting, with a NAS or server running anyway

If your whole collection is a few dozen links, the browser's built-in bookmarks plus search are plenty; do not maintain a server for that. And if you want deep notes with backlinks, this does not replace a real note-taking app — Karakeep handles "save it and find it again", not "write it".

## FAQ

### Is Karakeep free?
The self-hosted version is free and open source (AGPL-3.0); your cost is the server. AI tagging through an online API like OpenAI is pay-per-use and grows with your collection, while a local Ollama model costs electricity and GPU instead.

### Can I use it without AI?
Yes, AI is optional. Without it Karakeep still works as a bookmark and read-it-later app with full-text search, lists and archiving — you just lose the automatic tagging and summaries, which are its biggest convenience.

### Can I migrate from Pocket or browser bookmarks?
Yes, there are built-in importers for Pocket, Omnivore and browser bookmarks, so your old collection carries over. Try a small batch first before importing everything.

## Get it

- Website: [karakeep.com](https://karakeep.com), with a live demo to poke around first
- Repository: [github.com/karakeep-app/karakeep](https://github.com/karakeep-app/karakeep) (AGPL-3.0)
- Docs: [docs.karakeep.com](https://docs.karakeep.com), including the Docker setup steps

## Related

- [FreshRSS: Self-Host Your RSS Reader](/en/article/freshrss-self-hosted-reader/)
- [Memos: A Self-Hosted Timeline for Quick Notes](/en/article/memos-self-hosted-notes/)
- [Inkstone: Self-Hosted Markdown Notes on Cloudflare](/en/article/inkstone-markdown-notebook/)
