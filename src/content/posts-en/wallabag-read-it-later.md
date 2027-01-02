---
title: "wallabag: Self-Hosted Pocket Alternative"
pubDatetime: "2027-01-02T13:55:00.000Z"
description: "wallabag is a free, open-source, self-hosted read-it-later app and Pocket alternative: clean article extraction, tags, search, and Pocket import."
author: 小吒
tags:
  - open source
  - self-hosted
  - read it later
  - pocket alternative
draft: false
ogImage: "/images/wallabag-read-it-later-en-real.webp"
coverAlt: "wallabag self-hosted read-it-later illustration"
zhSlug: "wallabag-read-it-later"
---

> **Bottom line**: wallabag is a free, open-source, self-hosted read-it-later app. It extracts the clean article text when you save a page and keeps it on your own server — one of the most solid successors now that Pocket is gone. **Who it's for**: heavy article hoarders who want their reading archive under their own control and have a small server or NAS.

| Item | Details |
|---|---|
| Platform | Web + official Android / iOS apps + wallabagger browser extension (Firefox / Chromium) |
| Price | Self-hosting is free; official hosting at wallabag.it has a 14-day free trial, then a paid subscription |
| License | MIT |
| Deployment | Official Docker image wallabag/wallabag + MariaDB + Redis (container port 80) |

When Pocket shut down, years of saved reading lists lost their home overnight. Browser bookmarks can store links, but that's all they store: if the original page is edited, deleted, or paywalled, your saved item goes with it — and opening it still means wading through ads and pop-ups. wallabag fixes both problems by saving the article itself, not just the link.

![wallabag archived entries list](/images/wallabag-read-it-later-shot1.webp)

*Screenshot: the wallabag article list, each entry with an estimated reading time (source: wallabag.org)*

## Why it's good

**It saves the text, not the link.** Click the extension or share a link from the app, and wallabag fetches the page on your server, extracts the article body, and strips ads and pop-ups. If the original site later deletes the post, your copy stays. Every entry shows an estimated reading time, so picking something that fits a spare ten minutes is easy.

**Organization goes deeper than Pocket.** Tags, annotations and highlights, and full-text search are all there, plus filters by reading time, domain, and language, and an unread / starred / archive workflow. Auto-tagging rules can file articles from a given domain under a tag automatically — the more you save, the more it pays off.

**Your old library moves with you.** Official importers cover Pocket, Omnivore, Instapaper, and Pinboard, so there's no re-saving article by article. Export is just as open: EPUB, MOBI, PDF, JSON, CSV, XML, and TXT, plus RSS feeds, e-reader sync, and an API for your own workflows. Data flows in and out; nothing is locked in.

**Every platform is covered.** There are official Android and iOS apps and the wallabagger extension for Firefox and Chromium-based browsers. Save on desktop, read on your phone — the Pocket habit carries over almost unchanged.

## Getting started

If you don't want to run anything, use the official hosting at wallabag.it: a 14-day free trial, then a paid subscription, with zero maintenance.

To self-host, use the official Docker image with MariaDB and Redis. These environment variables are the ones that matter:

```yaml
services:
  wallabag:
    image: wallabag/wallabag
    restart: unless-stopped
    ports:
      - "8080:80"
    environment:
      - SYMFONY__ENV__DOMAIN_NAME=https://read.example.com
      - SYMFONY__ENV__SECRET=replace-with-your-own-random-string
      - SYMFONY__ENV__DATABASE_DRIVER=pdo_mysql
      - SYMFONY__ENV__DATABASE_HOST=db
      - SYMFONY__ENV__DATABASE_NAME=wallabag
      - SYMFONY__ENV__DATABASE_USER=wallabag
      - SYMFONY__ENV__DATABASE_PASSWORD=db-password
  db:
    image: mariadb
    restart: unless-stopped
    environment:
      - MYSQL_DATABASE=wallabag
      - MYSQL_USER=wallabag
      - MYSQL_PASSWORD=db-password
      - MYSQL_ROOT_PASSWORD=root-password
  redis:
    image: redis:alpine
    restart: unless-stopped
```

Two traps to avoid: `SYMFONY__ENV__DOMAIN_NAME` must exactly match the URL you actually browse to (including https), or styling and links break; and the first boot creates a default `wallabag` / `wallabag` account — change that password immediately, don't leave it on the public internet. Full options are in the official docs at doc.wallabag.org.

## Limits and who should skip it

- **Extraction isn't magic**: paywalled articles, JS-heavy pages, and oddly structured sites can fail or lose images; some pieces still need the original site
- **Self-hosting means maintenance**: upgrades, backups, and HTTPS are on you, and as a PHP/Symfony app it's heavier than a single-file tool
- **Mobile apps trail Pocket's polish**: they work and support offline reading, but smoothness and detail aren't quite at Pocket's level
- **Casual savers don't need it**: if you save a handful of links a year, browser bookmarks plus reader mode are enough

In short: if you want to keep your Pocket library and own whatever you save next, wallabag is the most mature open-source answer — it's been going since 2013 and shows no sign of stopping.

Website: https://wallabag.org
Repository: https://github.com/wallabag/wallabag

## FAQ

### Is wallabag free?

Self-hosting is completely free under the MIT license, with no limits on articles or users. The official wallabag.it hosting offers a 14-day free trial, then a paid subscription.

### How do I install wallabag?

Docker is the recommended route: the official wallabag/wallabag image with MariaDB and Redis, started with `docker compose up -d`, mapping container port 80 to wherever you like. Set `SYMFONY__ENV__DOMAIN_NAME` to your real public URL and change the default account password on first login.

### Can wallabag replace Pocket?

Yes: clean text extraction, tags, search, mobile apps, and a browser extension are all there, and your Pocket library imports directly. The gaps are mobile app polish and extraction success on a few difficult pages.

## Related reading

- [Karakeep Self-Hosted Bookmarks With AI Tagging](/en/article/karakeep-bookmarks/)
- [FreshRSS: Self-Host Your RSS Reader](/en/article/freshrss-self-hosted-reader/)
- [RSSHub: Turn Any Site Into an RSS Feed](/en/article/rsshub-everything-rssible/)
