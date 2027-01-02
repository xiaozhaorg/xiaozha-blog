---
title: "Homepage: One Dashboard for All Your Services"
pubDatetime: "2027-01-02T01:52:00.000Z"
description: "Homepage is a free, open-source self-hosted dashboard that gathers every service link, container status and 100+ service widgets onto one page, configured in YAML."
author: 小吒
tags:
  - open source
  - self-hosted
  - dashboard
  - Docker
draft: false
ogImage: "/images/homepage-self-hosted-dashboard-en-real.webp"
coverAlt: "Homepage self-hosted dashboard illustration"
zhSlug: "homepage-self-hosted-dashboard"
---

> **Bottom line**: Homepage is a free, open-source self-hosted dashboard that puts every service link, its running status and its key numbers on a single page. **Who it's for**: anyone whose self-hosted stack keeps growing, who can't remember IP-plus-port combos, and who wants one front door for the household.

| Item | Details |
|---|---|
| Platforms | Docker (AMD64 / ARM64 images) or from source |
| Price | Free and open source, no paid tier |
| License | GPL-3.0 |
| Deployment | Docker Compose (default port 3000), YAML configuration |

Every self-hoster hits the same wall eventually: a dozen services, each at its own IP and port, a row of browser bookmarks that vanish on another machine, and family members who need you to send them the address every time they want photos or music. Checking whether something is down means clicking through services one by one. Homepage fixes the "front door and status" problem: one page with all your links, plus live data on each card — download progress, library counts, whether a container is actually running.

![Homepage dashboard interface](/images/homepage-self-hosted-dashboard-shot1.webp)

*An example Homepage dashboard with service status and data widgets (source: official Homepage website demo image)*

## Why it's good

**Widgets show real data, not decoration.** Over 100 service integrations are supported, and common self-hosted apps like Jellyfin, Plex, qBittorrent and Portainer can surface their key numbers right on the card — what's downloading, how big the library is, how many containers are up. Information widgets for weather, time, search and system status sit at the top.

**Docker auto-discovery.** Label a container and Homepage adds it to the dashboard automatically, with container status and resource stats. New services show up without manual config edits, and you can mix this with hand-written YAML.

**API keys stay server-side.** All requests to backend services are proxied by Homepage, so your API keys never appear in the browser. That matters for a dashboard full of service credentials.

**It looks good and bends to your taste.** Themes, layouts, custom CSS/JS, and translations into more than 40 languages. Since this is the page you and your family open every day, looking decent is a feature, not a luxury.

## Getting started

The official recommendation is Docker Compose:

```yaml
services:
  homepage:
    image: ghcr.io/gethomepage/homepage:latest
    container_name: homepage
    environment:
      HOMEPAGE_ALLOWED_HOSTS: 192.168.1.10:3000 # change to the address:port you use to open the dashboard
      PUID: 1000
      PGID: 1000
    ports:
      - 3000:3000
    volumes:
      - ./config:/app/config
      - /var/run/docker.sock:/var/run/docker.sock:ro # optional, for Docker integration
    restart: unless-stopped
```

Run `docker compose up -d` and open `http://your-server-ip:3000`. Two classic pitfalls: `HOMEPAGE_ALLOWED_HOSTS` must contain the exact host (with port) you use to reach the dashboard or it simply won't load — the docs call this out as required — and the `config` folder must exist beforehand, since services and bookmarks live in YAML files inside it. Edits take effect on page refresh.

## Limits and who should skip it

- **It's a dashboard, not a manager**: Homepage shows links and status; starting, stopping and reconfiguring containers still belongs in Portainer or the command line
- **Configuration is YAML**: there's no graphical admin panel, and the files grow with your stack. Docker label discovery softens this, but if you hate editing config files, you'll feel it
- **Security is on you**: the project explicitly warns that if the dashboard is reachable from untrusted networks, it must sit behind a reverse proxy or VPN enforcing authentication and TLS, because widgets can expose household service data. Optional built-in login exists, but don't expose it raw to the internet
- **Overkill for tiny setups**: with one or two services, browser bookmarks are fine. The value scales with the number of services

In short: once you're past five or six self-hosted services, Homepage is how you graduate from memorizing ports — free, deeply integrated, and family-friendly.

Website: https://gethomepage.dev
Repository: https://github.com/gethomepage/homepage

## FAQ

### Is Homepage free?

Yes — free and open source under GPL-3.0, with no paid tier. Any NAS or mini PC that runs Docker is enough, and images are published for both AMD64 and ARM64, so a Raspberry Pi works too.

### How do I install Homepage?

Docker Compose is recommended: use the official ghcr.io/gethomepage/homepage image, map port 3000, mount a config folder, and set HOMEPAGE_ALLOWED_HOSTS to the address you use to open the dashboard. Then add services and bookmarks in the YAML files under config and refresh.

### How is this different from a bookmarks page?

A bookmarks page is just links. Homepage cards also show live service data and container status — download progress, library size, whether something is online — so it's a front door and a status board in one.

## Related reading

- [Portainer: Manage Docker from the Web UI](/en/article/portainer-docker-ui/)
- [Beszel Server Monitoring: Every Machine on One Panel](/en/article/beszel-lightweight-server-monitoring/)
- [Uptime Kuma: Free Self-Hosted Website Monitoring](/en/article/uptime-kuma-monitor/)
