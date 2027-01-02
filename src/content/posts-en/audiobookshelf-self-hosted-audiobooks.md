---
title: "Audiobookshelf: Self-Hosted Audiobooks & Podcasts"
pubDatetime: "2027-01-02T01:45:00.000Z"
description: "Audiobookshelf is a free, open-source self-hosted audiobook and podcast server with cross-device progress sync, offline downloads and multi-user support."
author: 小吒
tags:
  - open source
  - self-hosted
  - media
  - audiobooks
draft: false
ogImage: "/images/audiobookshelf-self-hosted-audiobooks-en-real.webp"
coverAlt: "Audiobookshelf self-hosted audiobook server illustration"
zhSlug: "audiobookshelf-self-hosted-audiobooks"
---

> **Bottom line**: Audiobookshelf is a free, open-source self-hosted audiobook and podcast server that turns the audio files on your drive into a private listening library with covers, chapters and synced progress. **Who it's for**: anyone with a local audiobook or podcast collection who switches between phone and computer and is tired of losing their place.

| Item | Details |
|---|---|
| Platforms | Docker server (Linux / NAS etc.); web client plus Android / iOS apps (officially in beta) |
| Price | Free and open source, no paid tier |
| License | GPL-3.0 |
| Deployment | Docker Compose (official example uses port 13378) |

The annoying part of audiobooks isn't finding files — it's progress. You reach chapter 12 on your phone during the commute, then at home you have to scrub through the timeline on your computer to find your spot. Switch players and your history is gone. Files sitting on a NAS, opened through a file manager, just start from the beginning, with no chapters, speed control or sleep timer worth mentioning. Audiobookshelf exists to fix exactly this: it scans your audio folders and builds a proper library with covers, authors and chapters, and wherever you open it, playback resumes where you left off.

![Audiobookshelf library interface](/images/audiobookshelf-self-hosted-audiobooks-shot1.webp)

*The Audiobookshelf web library (source: official Audiobookshelf repository screenshot)*

## Why it's good

**Progress syncs per user.** Multi-user support with custom permissions means everyone gets their own playback position: listen on your phone, continue in the browser at home. Official Android and iOS companion apps (currently in beta) support offline downloads, so a tunnel with no signal doesn't stop the story.

**Podcasts live in the same library.** You can search for podcasts, add them, and have new episodes auto-download — no separate podcast client needed. Your shows and your books share one listening home.

**Metadata and chapters are handled.** It fetches covers and book info from several providers, includes a chapter editor, can merge scattered audio files into a single m4b, and can embed metadata back into the files. New files in your folders are detected automatically, no manual rescans. There's also basic ebook support (epub, pdf, cbr, cbz) with a reader and send-to-device for things like Kindle.

**Backups are built in.** Metadata backups with automated scheduling come standard, so your library info can be restored without home-grown scripts.

## Getting started

The official Docker image is `ghcr.io/advplyr/audiobookshelf`. Example Compose file:

```yaml
services:
  audiobookshelf:
    image: ghcr.io/advplyr/audiobookshelf:latest
    ports:
      - 13378:80
    volumes:
      - ./audiobooks:/audiobooks
      - ./podcasts:/podcasts
      - ./metadata:/metadata
      - ./config:/config
    restart: unless-stopped
```

Run `docker compose up -d`, open `http://your-server-ip:13378`, create the admin account, and drop audiobooks into the `audiobooks` folder and podcasts into `podcasts`. Two things to know: the project stresses that directory structure and folder naming matter a lot for correct matching — one folder per book, sensibly named — and if you put it behind a reverse proxy, it needs a WebSocket connection, so don't leave that out of the proxy config. For home-only use, LAN or Tailscale access is plenty; don't expose the port directly to the internet.

## Limits and who should skip it

- **It doesn't provide content**: Audiobookshelf only manages audio files you already own. No catalog, no recommendations — with no local files, it's an empty shell
- **The apps are still in beta**: the official Android / iOS apps are labeled beta, and iOS sign-ups have hit TestFlight limits before. The web client (with PWA support) is a solid fallback
- **Upfront tidying is on you**: messy folder names and missing metadata scan into a messy library
- **The usual self-hosting costs**: backups, upgrades and disk space are your job — include the config and metadata folders in your backup routine

In short: if you own local audiobook and podcast files, Audiobookshelf is the most purpose-built self-hosted option — free, with cross-device progress sync and proper chapter and metadata handling.

Website: https://www.audiobookshelf.org
Repository: https://github.com/advplyr/audiobookshelf

## FAQ

### Is Audiobookshelf free?

Yes — free and open source under GPL-3.0, including the companion apps, with no paid tier. Your only costs are the disk holding your audio files and a machine that can run Docker; a NAS or spare mini PC is enough.

### How do I install Audiobookshelf?

Docker Compose is the recommended route: use the official ghcr.io/advplyr/audiobookshelf image, map port 13378, and mount the audiobooks, podcasts, metadata and config folders. Then open port 13378 in your browser, create the admin account, and add your files.

### Is there a mobile app? Does it support other languages?

Yes — official Android and iOS apps are in beta with offline download support, and the web client works as a PWA. The interface is translated by the community into many languages, and progress syncs across all of them.

## Related reading

- [Navidrome: Self-Hosted Music, Your Own Spotify](/en/article/navidrome-self-hosted-music/)
- [Jellyfin Media Server Guide: A Free Plex Alternative](/en/article/jellyfin-media-server/)
- [Immich: Self-Hosted Photos, a Free Google Photos Alternative](/en/article/immich-photo-backup/)
