---
title: "changedetection.io: Get Notified When Pages Change"
pubDatetime: "2026-12-30T06:05:00.000Z"
description: "changedetection.io is a free, open-source page-change monitor: scheduled checks, diffs, and alerts for prices and restocks."
author: 小吒
tags:
  - open source
  - self-hosted
  - monitoring
  - productivity
draft: false
ogImage: "/images/changedetection-website-monitor-en-real.webp"
coverAlt: "changedetection.io fetching a page on a schedule and diffing it against the previous snapshot"
zhSlug: "changedetection-website-monitor"
---

> **Bottom line**: changedetection.io is a free, open-source website change monitor — it fetches pages on a schedule, diffs them word by word, and notifies you, and it can watch just the price element. **Who it's for**: Anyone waiting on price drops or restocks, watching announcement pages, or monitoring their own site for defacement.

| Item | Details |
|---|---|
| Platforms | Self-hosted server/NAS; pip and Windows builds available |
| Price | Free and open source; official hosted plan $8.99/month |
| License | Apache-2.0 |
| Deployment | One Docker command, data in a volume |

Some pages you can only "watch": the thing you want to buy, waiting for a price drop or a restock; an announcement or enrollment page that updates on no known schedule; a software release page you want to hear about the day it changes. Manual refreshing runs on memory, and memory is the least reliable scheduler there is.

changedetection.io exists for exactly this: a free, open-source (Apache-2.0) website change monitor. Add a URL, set a check interval, and it fetches the page on schedule, diffs it word by word against the previous snapshot, and notifies you when something changes — showing exactly which line or word moved, so you never eyeball two versions yourself.

## Why it beats "refresh on a timer"

- **Watch only the part you care about**: whole-page monitoring false-alarms on carousels, timestamps and recommendation slots. CSS selectors and XPath narrow the watch to one element (say, the price block), and trigger/ignore text rules mean you only hear about it when a specific keyword appears
- **Notifications everywhere**: email, Telegram, Discord, Slack, webhooks and more, via Apprise's long channel list; a screenshot of the changed page can ride along
- **Not just web pages**: JSON API responses and PDF text changes can be watched the same way — a version field in an API, or a policy PDF that quietly changed a sentence
- **A dedicated price and restock mode**: for product pages it extracts price metadata, lets you set upper/lower bounds and percentage thresholds, and graphs the price trend over time, so you only get pinged below your target price
- **JavaScript-heavy pages included**: when a plain fetch sees nothing, hook up the Playwright/Chrome fetcher; scripted "browser steps" can click, fill forms, or log in before the check runs

It pairs neatly with [Uptime Kuma](/en/article/uptime-kuma-monitor), covered here earlier: Uptime Kuma answers "is the site alive?", changedetection.io answers "did the content change?". One watches uptime, the other watches edits.

![changedetection.io diff view: additions in green, removals in red](/images/changedetection-website-monitor-shot1.webp)

*changedetection.io change diff view (source: official repository)*

## Install: one Docker command

The official standalone run keeps data in a single volume:

```bash
docker run -d --restart always \
  -p "127.0.0.1:5000:5000" \
  -v datastore-volume:/datastore \
  --name changedetection.io \
  docker.io/dgtlmoon/changedetection.io
```

Then open `http://127.0.0.1:5000`. Note that the official example binds to `127.0.0.1` — that is deliberate: a fresh instance has no login password, so set one in Settings first, then expose it through a reverse proxy or tunnel. Do not hang a naked admin UI on the public internet. If Docker is not your thing, there are pip and Windows installs documented in the repo.

When adding watches, start with the whole page for a day or two, see where the false alarms come from, then narrow down to elements and ignore rules — jumping straight to a complex selector is how real changes get missed. And do not overdo the interval: a few checks a day is plenty for announcements; minute-level polling is for restock hunting, and hammering a site only invites rate limits.

## Limits, and who should skip it

- **Aggressive anti-bot sites will fight back**: captcha and device-fingerprint checks on big retail and ticketing sites can block fetches outright. Per-watch proxies are supported, but that is advanced territory with no guarantees
- **It is not real-time**: this is scheduled polling — "real-time" only as short as your interval. It will not win you a limited drop
- **If you just want it to work**: the project sells a hosted subscription (listed at $8.99/month in the repo, browser fetching included). The self-hosted version is not feature-crippled; the difference is infrastructure and proxies
- **Defacement watch is a legit use too**: point it at your own homepage and you will hear about unexpected edits immediately

In short: "when will this page change?" should never be answered by a human refreshing. changedetection.io turns it into a small sentry on your own server — free, open source, and it notifies you however you like.

Website: https://changedetection.io
Repository: https://github.com/dgtlmoon/changedetection.io

## FAQ

### Is changedetection.io free?

The self-hosted version is free and open source (Apache-2.0) with no feature cuts. The official hosted plan is $8.99/month and includes browser fetching and proxies if you would rather not maintain it.

### How do I install changedetection.io?

One Docker command, with data in a volume; then open `http://127.0.0.1:5000`. A fresh instance has no login password by default — set one in settings before exposing it through a reverse proxy or tunnel.

### I only care about price changes and get too many false alerts. What now?

Narrow the watch to the price element with a CSS selector or XPath, add trigger/ignore text, or use the dedicated restock and price detection mode with price limits and percentage thresholds so you are only alerted below your target price.

## Related

- [Uptime Kuma: Free Self-Hosted Monitoring](/en/article/uptime-kuma-monitor/)
- [Beszel: Lightweight Monitoring for Small Servers](/en/article/beszel-lightweight-server-monitoring/)
- [Gotify: Self-Hosted Push Alerts to Your Phone](/en/article/gotify-self-hosted-push/)
