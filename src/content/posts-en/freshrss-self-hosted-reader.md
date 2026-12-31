---
title: "FreshRSS: Self-Host Your RSS Reader"
pubDatetime: "2026-12-29T03:00:00.000Z"
description: "FreshRSS is an open-source, self-hosted RSS reader: gather every subscription on your own server and sync across devices."
author: 小吒
tags:
  - open source
  - RSS
  - self-hosted
  - productivity
draft: false
ogImage: "/images/freshrss-self-hosted-reader-en-real.webp"
coverAlt: "FreshRSS gathering multiple subscription feeds into one reading interface"
zhSlug: "freshrss-self-hosted-reader"
---

> **One-line verdict**: FreshRSS runs your RSS reader on your own server — subscriptions, read state, and tags stay on your machine, with no algorithmic feed and no subscription cap. **Who it's for**: people following many blogs and news sites who are tired of algorithmic feeds and have a NAS or small server.

| Item | Details |
|---|---|
| Platform | Self-hosted web service, third-party mobile/desktop clients |
| Price | Free and open source |
| License | GNU AGPL 3 |
| Deployment | Official Docker setup, or manual install on PHP 8.2+ |

The blogs, news sites and podcasts you follow are scattered across a dozen bookmarks. Checking for updates means opening each one, and most of the time nothing has changed — while the ones that did update, you never knew about. Algorithmic feeds save the effort, but the trade is that you read what the algorithm serves, and the authors you actually chose get buried underneath.

An earlier post here, [NewsNow](/en/article/newsnow-hot-news-aggregator), covers "what is everyone talking about today". If what you want is "the sources I picked, tell me the moment they publish", that is RSS territory, and FreshRSS is the open-source way to run that reader on your own server.

## What it does well

FreshRSS is a self-hosted RSS aggregator; its own pitch is lightweight, easy to work with, powerful and customizable. It runs on your server or NAS, fetches updates from every blog, news site and podcast you subscribe to, and merges them into one chronological reading list. What you have read, what you starred, how you tagged it — all of that lives on your machine. No third party mining your reading habits for recommendations, and no free-tier cap on subscriptions.


![FreshRSS reading interface: subscription categories on the left, chronological article list on the right](/images/freshrss-self-hosted-reader-shot1.webp)

*The FreshRSS main reading interface (source: official website freshrss.org)*

A few details worth knowing:

- **Multi-user**: one instance can serve a household or a small team, each with private subscriptions, and there is an anonymous reading mode for sharing part of it read-only
- **Sites without RSS still work**: built-in XPath-based web scraping turns a page with no RSS or Atom feed into a subscription, and JSON documents are supported too
- **Updates arrive fast**: sources that support WebSub, such as WordPress, Blogger and Medium, push new articles instantly instead of waiting for the next poll
- **Reshare your picks**: a curated selection can be republished as HTML, RSS or OPML, so you can run your own hand-picked feed for others to subscribe to

The interface is translated into more than 20 languages, so you are not stuck guessing your way through menus.

## Reading on your phone

Self-hosted tools often fall down on mobile, and FreshRSS handles it well: it speaks both the Google Reader API and the Fever API, with the project recommending the former — Fever is more limited, less efficient and less safe. Android has open-source clients like Capy Reader and Read You, iOS has Reeder and Readkit, and the desktop has RSS Guard and NewsFlash. Read on your phone and it shows as read on your computer, synced through your server rather than some company's cloud.

## Deployment notes

The official Docker setup is the easy path. You can also install it manually in a PHP environment: PHP 8.2 or newer, with SQLite being plenty for personal use, and PostgreSQL, MariaDB or MySQL available when subscriptions and users pile up. Hardware demands are tiny — the project has even tested it on a first-generation Raspberry Pi — so any NAS or small server will run it comfortably.

Two traps the official docs call out explicitly:

- **Expose only the `./p/` folder to the Web.** The `./data/` folder holds all your personal data; serving the whole directory publishes your subscription list and reading history
- **Backups and updates are on you.** That is the flip side of self-hosting freedom: if the server dies, your reader dies with it, and nobody restores your data for you. The good news is the data directory is all you need to back up, and new versions only come out a few times a year, so keeping up is not a chore

## Who it is for, and who it is not

It fits people who follow a pile of blogs and news sites, are tired of algorithmic feeds, and already have a NAS or a small server. Set it up once, then it is just open and read: no ads, no recommendations, no "you might also like".

It is not for casual news browsing — a trending-list aggregator or a ready-made news app is less work — nor for anyone who wants nothing to do with running a server. Cloud RSS services ask for your subscription data, but they are genuinely zero-maintenance. The FreshRSS barrier is not using it; it is the twenty minutes of setup and upkeep, and whether you are willing to spend them.

## FAQ

### Is FreshRSS free?

Yes — GNU AGPL 3 open source, self-hosted on your server or NAS, with no subscription-count paywall. The only cost is the machine itself.

### How do I install FreshRSS?

The official Docker setup is the easy path. Manual installs need PHP 8.2 or newer; SQLite is plenty for personal use, with PostgreSQL, MariaDB, or MySQL for larger setups.

### Does FreshRSS support Chinese?

Yes. The interface ships in 20+ languages and the Simplified Chinese translation is quite complete.

## Related reading

- [NewsNow: All Trending Lists on One Clean Page](/en/article/newsnow-hot-news-aggregator/)
- [Karakeep Self-Hosted Bookmarks With AI Tagging](/en/article/karakeep-bookmarks/)
- [Memos: A Self-Hosted Timeline for Quick Notes](/en/article/memos-self-hosted-notes/)

## Get it

- Website: [freshrss.org](https://freshrss.org), with an online demo to try first
- Repository: [github.com/FreshRSS/FreshRSS](https://github.com/FreshRSS/FreshRSS) (GNU AGPL 3)
- Docs: [freshrss.github.io/FreshRSS](https://freshrss.github.io/FreshRSS/en/), including installation and the mobile client list
