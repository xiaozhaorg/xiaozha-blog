---
title: "Tired of Being Profiled by Your Searches? SearXNG Lets You Run Your Own Metasearch Engine"
pubDatetime: "2026-12-30T03:00:00.000Z"
description: "Every search feeds a profile somewhere. SearXNG is a free, open-source metasearch engine: it fans your query out to multiple search services and merges the results, and the project states plainly that users are neither tracked nor profiled. Host your own instance and the search box is yours."
author: 小吒
tags:
  - open source
  - self-hosted
  - search
  - privacy
draft: false
ogImage: "/images/searxng-private-search-en-real.webp"
coverAlt: "SearXNG fanning a query out to multiple search engines and merging results"
zhSlug: "searxng-private-search"
---

Search for "camping tent" once, and tent ads follow you for days. Search engines remember more than your queries — your account, device, location and click habits slowly assemble into a profile. Switching to a "privacy" search engine mostly means handing the records to a different company.

SearXNG takes the more thorough route: run the search box yourself. It is a free, open-source metasearch engine. It does not crawl the web or build its own index; instead it sends your query to multiple search services and databases at once, then merges and deduplicates what comes back onto one page. The project's own summary is blunt: users are neither tracked nor profiled.

## Why metasearch works

- **One box, many sources**: general search engines, academic databases, code hosts, media sites and more can all act as upstreams, with results combined on a single page instead of tab-hopping between engines
- **No account profile**: your instance needs no login and has no ad system noting your preferences; queries go out under the instance's identity, not tied to your personal account
- **Your rules**: which engines are enabled, the default language, ranking preferences — all of it lives in your own config file, not a company's defaults
- **Usable as an API**: beyond the web UI, it can return JSON results, so scripts and automation can treat it as a search interface — for many self-hosters, this is the real draw

It pairs well with [FreshRSS](/en/article/freshrss-self-hosted-reader), covered here earlier: FreshRSS manages the information you subscribe to, SearXNG manages the queries you initiate. Both entrances stay in your hands.

## Install: the official Compose template

The current recommended route is the Compose template in the main repository's `container/` directory — the old searxng-docker repo has been superseded, so ignore tutorials that still use it:

```bash
mkdir -p ./searxng/core-config/
cd ./searxng/
curl -fsSL \
  -O https://raw.githubusercontent.com/searxng/searxng/master/container/docker-compose.yml \
  -O https://raw.githubusercontent.com/searxng/searxng/master/container/.env.example
cp -i .env.example .env
docker compose up -d
```

The template starts two containers: SearXNG itself (port 8080 by default) and a Valkey instance for the rate limiter. Configuration lives in `core-config/settings.yml`. The project is AGPL-3.0 licensed and free to use.

## The caveats: relative privacy, and stability is on you

A few things to know before expectations drift:

First, **upstreams still see the query text**. What SearXNG hides is who is searching — upstreams see your instance's IP and the query, not your account profile. Search for your own name plus an ID number on your own instance, and you have still sent that information out yourself.

Second, **upstreams push back**. Search engines dislike bot traffic, and datacenter IPs are especially prone to CAPTCHAs or outright bans, which shows up as missing engines and slower searches. Personal use at modest volume is usually fine; opening your instance to a crowd makes a ban a matter of time.

Third, **there is no built-in login**. Anyone who can open the page can search. So do not expose port 8080 directly to the internet: bind it locally, put a reverse proxy in front, or keep it on your LAN or VPN. The official docs likewise recommend a reverse proxy and the limiter for public instances.

Finally, it is a rolling-release project. When an upstream engine changes, its adapter can break, so staying updated is part of the deal — the usual self-hosting trade: freedom and maintenance arrive together.

## Who it is for

- People who do not want their searches turned into an ad profile, and who have a small server or NAS
- Anyone who needs a self-owned search API for scripts and automation
- Self-hosters who like keeping their information entrances — subscriptions, search, bookmarks — under their own roof

On the other hand, if you want zero-maintenance search with the best possible result quality out of the box, mainstream engines are still easier. SearXNG's quality depends on its upstreams, and there is no personalized ranking at all — that is precisely the trade it makes.

## Get it

- Website: [searxng.org](https://searxng.org)
- Repository: [github.com/searxng/searxng](https://github.com/searxng/searxng) (AGPL-3.0)
- Docs: [docs.searxng.org](https://docs.searxng.org) (installation, configuration, limiter)
