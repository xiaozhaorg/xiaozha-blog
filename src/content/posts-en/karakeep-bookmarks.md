---
title: "Bookmarks Piling Up and Impossible to Find? Karakeep Self-Hosts Them With AI Tagging"
pubDatetime: "2026-12-29T00:35:00.000Z"
description: "Hundreds of bookmarks nested in folders, and when you actually need that one article you only remember roughly what it said. Karakeep is an open-source, self-hosted bookmark and read-it-later app: save links, notes, images and PDFs, let AI tag and summarize them, and search the full text — even words inside images — with your data on your own server."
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

Your browser bookmarks have grown into the hundreds, folders inside folders. Then you need that article from last month, remember roughly what it was about, cannot recall the title for the life of you, dig for ten minutes, give up, and go back to a search engine hoping for luck.

The problem is not saving things. It is that nobody organizes them afterwards. Karakeep (formerly Hoarder, renamed in 2025) exists for exactly this: an open-source, self-hosted bookmark and read-it-later app where you just throw things in and it does the organizing.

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

## Get it

- Website: [karakeep.com](https://karakeep.com), with a live demo to poke around first
- Repository: [github.com/karakeep-app/karakeep](https://github.com/karakeep-app/karakeep) (AGPL-3.0)
- Docs: [docs.karakeep.com](https://docs.karakeep.com), including the Docker setup steps
