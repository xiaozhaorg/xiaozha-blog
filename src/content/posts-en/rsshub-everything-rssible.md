---
title: "RSSHub: Turn Any Site Into an RSS Feed"
pubDatetime: "2027-01-01T01:58:00.000Z"
description: "RSSHub is free and open source: it turns sites and creators without RSS into subscribable feeds. Self-host with one Docker command."
author: 小吒
tags:
  - open source
  - self-hosted
  - RSS
  - reading
draft: false
ogImage: "/images/rsshub-everything-rssible-en-real.webp"
coverAlt: "RSSHub turning content from many platforms into RSS feeds"
zhSlug: "rsshub-everything-rssible"
---

> **Bottom line**: RSSHub is a free, open-source feed generator whose motto is "Everything is RSSible" — for sites and platforms that offer no RSS, it generates a subscribable feed address. **Who it's for**: anyone who wants creators and sites they follow in one reader instead of checking every app's algorithmic feed.

| Item | Details |
|---|---|
| Platform | Server program generating standard RSS/Atom URLs for any reader |
| Price | Free and open source, no paid tier |
| License | AGPL-3.0 |
| Deployment | Single Docker container (port 1200), or official Compose with Redis cache and headless browser |

RSS is a good deal: one reader for every subscription, no algorithmic ranking, no inserted ads. The problem is that most platforms simply don't offer RSS anymore — a creator you follow posts something, a site updates, and your only option is opening the app and scrolling its feed.

RSSHub fills that gap. The community maintains a large set of "routes", each mapping to one source; fill in the parameters and the resulting URL is a feed. Feed it to your reader and new posts show up as they happen. The project describes itself as a network of thousands of instances worldwide, with the community continuously adding routes and fixing broken ones.

## Why it's good

The core strength is **coverage**. Video, social, forums, blogs, podcasts, code repositories — most major platforms have ready-made routes, catalogued by platform in the official docs at docs.rsshub.app. Find your target, swap in the account you want to follow, done. No code required.

Second, it **pairs naturally with a reader**. RSSHub only produces feeds; reading, marking and archiving belong to the reader. [FreshRSS, the self-hosted reader](/en/article/freshrss-self-hosted-reader/) we covered earlier, is the obvious partner: one generates, one reads, both self-hosted, so your subscription list and reading habits stay yours.

Third, there are **discovery helpers**. The official RSSHub Radar browser extension detects subscribable RSS and RSSHub routes on the page you're viewing, so subscribing is one click instead of digging through route formats. Mobile counterparts exist too (RSSBud, RSSAid).

Public instances work without deploying anything — just build the route on a public address. But they are rate-limited and popular routes get throttled by target sites, so self-hosting is the stable option for daily use.

## How to install

You need Docker. The minimal version is one command:

```bash
docker run -d --name rsshub -p 1200:1200 diygod/rsshub
```

Open `http://your-server:1200` and a welcome page means it's running. Subscribing is then just URL building: `http://your-server:1200/<route>`, with route formats in the official docs. Add that address to your reader.

Two notes for going further. Some routes need a headless browser to render pages; the plain container lacks that, so either use the `diygod/rsshub:chromium-bundled` image or the official docker-compose.yml, which bundles Redis caching and Browserless and is the recommended setup. And if your instance is reachable from the public internet, set the `ACCESS_KEY` environment variable — otherwise anyone can use your server as a free scraping proxy. On a private network it doesn't matter.

## Limits and who should skip it

- **Routes break**: when a platform redesigns or tightens anti-scraping, its route may stop working until the community fixes it. Popular platforms get fixed fast; niche sources may stay broken
- **Some routes need credentials**: certain platforms require your cookie or token in the config, as noted in the docs. Skip those if you're not comfortable storing credentials on a server
- **It's a generator, not a reader**: no reading UI, no accounts. On its own it shows you nothing — pair it with FreshRSS or another RSS app
- **Pointless for a few blogs**: blogs usually ship their own RSS. RSSHub earns its keep when many of your sources have none

In short: if you want everything you follow across platforms in one clean reader, RSSHub is the broadest open-source option, self-hosted with a single Docker command — at the cost of occasionally waiting for a broken route to be fixed.

Docs: https://docs.rsshub.app
Repository: https://github.com/DIYgod/RSSHub

## FAQ

### Is RSSHub free?

Yes — free and open source under AGPL-3.0, with no paid tier. Self-hosting needs any machine that runs Docker; public instances are also usable, with rate limits.

### How do I install RSSHub?

With Docker installed: `docker run -d --name rsshub -p 1200:1200 diygod/rsshub`. For headless-browser routes and caching, use the official docker-compose.yml instead. Feed addresses look like `http://your-address:1200/<route>`; route formats are in the docs.

### Does RSSHub support Chinese platforms?

Extensively. The author and much of the community are Chinese-speaking, the docs have a full Chinese version, and coverage of major Chinese platforms is especially deep — a clear edge over similar tools.

## Related reading

- [FreshRSS: A Self-Hosted Reader You Control](/en/article/freshrss-self-hosted-reader/)
- [Karakeep: Self-Hosted Bookmarks With AI Tags](/en/article/karakeep-bookmarks/)
- [changedetection.io: Get Notified When Pages Change](/en/article/changedetection-website-monitor/)
