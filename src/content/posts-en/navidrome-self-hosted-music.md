---
title: "Navidrome: Self-Hosted Music, Your Own Spotify"
pubDatetime: "2027-01-01T13:55:00.000Z"
description: "Navidrome is a free, open-source self-hosted music server. Stream your own collection in the browser or mobile apps, with transcoding and multi-user support."
author: 小吒
tags:
  - open source
  - self-hosted
  - media
  - music
draft: false
ogImage: "/images/navidrome-self-hosted-music-en-real.webp"
coverAlt: "Navidrome self-hosted music server illustration"
zhSlug: "navidrome-self-hosted-music"
---

> **Bottom line**: Navidrome is a free, open-source self-hosted music server that turns the files on your hard drive into a private streaming service you can play from any browser or mobile app. **Who it's for**: anyone with a local music collection who is tired of tracks disappearing from streaming catalogs and subscription prices creeping up.

| Item | Details |
|---|---|
| Platforms | Linux / macOS / Windows servers, including Raspberry Pi (official binaries and Docker images) |
| Price | Free and open source, no paid tier |
| License | GPL-3.0 |
| Deployment | Docker Compose (default port 4533) or a single binary |

The real problem with streaming music isn't the price — it's that none of it is yours. A track in your favorites today can be greyed out tomorrow when a license expires, and switching services wipes your playlists and listening history. If you already own local files — ripped CDs, purchased albums, a FLAC collection — letting them sit unused on a NAS is a waste. Navidrome scans your music folder and builds a proper music service around it: covers, playlists, favorites, play counts. Open a browser or an app on any device and press play. The project's own pitch is "your personal Spotify."

![Navidrome web player interface](/images/navidrome-self-hosted-music-shot1.webp)

*The Navidrome web player (source: official Navidrome repository screenshot)*

## Why it's good

**Ridiculously light.** It's written in Go as a single binary with an embedded database, and the official site says it runs well even on resource-limited hardware like a Raspberry Pi. A home NAS, a spare mini PC, or a cheap VPS is plenty.

**Handles huge libraries.** The project says it has been tested with collections of around 900K songs (two-thirds FLAC, one-third MP3). It organizes albums and artists from your file metadata, handles compilations (Various Artists) and multi-disc box sets properly, and watches the library folder so new files are imported automatically — no manual rescans.

**A ready-made mobile ecosystem.** Navidrome speaks the OpenSubsonic API, the de facto standard for self-hosted music, so a wide range of third-party iOS and Android clients can connect right away. Each user gets their own play counts, playlists and favorites, so sharing one server with family doesn't mix up anyone's history. Recent versions also add multi-library support, letting you separate music from audiobooks, or your library from the family's, with per-library access control.

**Transcoding saves your data plan.** Streaming FLAC over mobile data hurts; Navidrome can transcode on the fly to a lower bitrate (Opus is supported), with settings per user and per player. Back home on Wi-Fi, you get the original files again.

## Getting started

The official recommendation is Docker Compose. Create a `docker-compose.yml`:

```yaml
services:
  navidrome:
    image: navidrome/navidrome:latest
    user: 1000:1000 # change to your own UID:GID
    ports:
      - "4533:4533"
    restart: unless-stopped
    volumes:
      - "/path/to/data:/data"
      - "/path/to/your/music/folder:/music:ro"
```

Run `docker compose up -d`, open `http://your-server-ip:4533`, create the admin account, and wait for the first scan to finish. The official docs call out the two classic pitfalls: the `/data` folder must be writable by the container user or the database can't be created and the container exits, and the music folder must be readable or the UI loads with an empty library. Note that the official image ignores `PUID`/`PGID` variables — permissions are handled by the `user` line alone. For listening outside your home network, put it behind a reverse proxy with HTTPS or reach it over something like Tailscale; don't expose port 4533 directly to the internet.

## Limits and who should skip it

- **It doesn't provide music**: Navidrome only plays files you already have. No catalog, no discovery algorithm. With no local collection, it's an empty shell
- **Metadata makes or breaks it**: covers, artists and track order all come from file tags. A library with messy tags will scan into a messy library, so tag cleanup is unavoidable upfront work
- **Lyrics come from your files**: sidecar files like .lrc and embedded lyrics are supported, but it won't fetch lyrics from the web for you
- **The usual self-hosting costs**: backups, upgrades and disk space are on you — include the data folder in your backup routine

In short: if you own a local music collection, Navidrome is the easiest self-hosted way to listen to it — free, lightweight, with a mature client ecosystem, and your songs can never be delisted again.

Website: https://www.navidrome.org
Repository: https://github.com/navidrome/navidrome

## FAQ

### Is Navidrome free?

Yes — free and open source under GPL-3.0, with no paid tier or feature gates. Your only costs are the disk holding your music and a machine to run it on; Raspberry Pi-class hardware is enough.

### How do I install Navidrome?

Docker Compose is the recommended route: use the official navidrome/navidrome image, map port 4533, mount your data and music folders, and set `user` to your own UID:GID. Then open port 4533 in a browser and create the admin account. Official binaries for Linux, macOS and Windows are also available.

### How do I listen on my phone?

There's no official mobile app, but Navidrome is compatible with the OpenSubsonic API, so plenty of third-party iOS and Android clients work out of the box — just enter your server address and account. Several support offline caching too. The web UI itself is translated into many languages by the community.

## Related reading

- [Jellyfin Media Server: A Free Plex Alternative](/en/article/jellyfin-media-server/)
- [Immich Self-Hosted Photos: A Free Google Photos Alternative](/en/article/immich-photo-backup/)
- [Syncthing File Sync: No Cloud Drive Needed](/en/article/syncthing-file-sync/)
