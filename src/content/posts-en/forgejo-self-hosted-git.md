---
title: "Forgejo: Self-Hosted Git, a GitHub Alternative"
pubDatetime: "2027-01-01T06:05:00.000Z"
description: "Forgejo is a free, open-source self-hosted Git platform with issues, PRs, CI and a package registry. One Docker container on your own server."
author: 小吒
tags:
  - open source
  - self-hosted
  - dev tools
  - git
draft: false
ogImage: "/images/forgejo-self-hosted-git-en-real.webp"
coverAlt: "Forgejo self-hosted Git platform illustration"
zhSlug: "forgejo-self-hosted-git"
---

> **Bottom line**: Forgejo is a free, open-source, self-hosted Git platform. One Docker container gives you repositories, issues, pull requests, CI and a package registry on your own server — the everyday GitHub workflow, under your control. **Who it's for**: individuals and small teams who want private code on their own infrastructure without the weight of GitLab.

| Item | Details |
|---|---|
| Platform | Linux server (official binaries and container images; Windows no longer supported) |
| Price | Free and open source, no paid edition |
| License | GPL-3.0-or-later |
| Deployment | Docker Compose (SQLite by default) or a single binary |

Keeping all your code on GitHub is convenient, but there are moments it doesn't sit right: an internal project that can't live on the public internet, access rules you want to own outright, or simply not wanting every egg in one platform's basket. Running your own Git service sounds heavy — think GitLab's resource appetite — but there's a much lighter option.

Forgejo forked from Gitea in 2022 as a community project; its domains and trademarks are held by the non-profit Codeberg e.V., not a company. Codeberg.org, the public code-hosting site, runs on Forgejo itself, which is a solid large-scale proof. Written in Go as a single binary, it runs happily on a small server, a NAS, or Raspberry Pi-class hardware.

## Why it's good

First, **the collaboration basics are all there**. Repositories clone over HTTPS or SSH; issues, pull request reviews, wikis, releases and project boards are built in, with fine-grained organization and team permissions. Migration from GitHub and other platforms has a built-in importer that preserves history, so you're not starting from scratch.

Second, **it hosts more than code**. The built-in package registry covers container images, npm, PyPI, Maven, Cargo and other common formats, so a small team doesn't need a separate artifact store. Forgejo Actions provides CI with workflow syntax close to GitHub Actions — existing pipeline know-how mostly transfers, though it isn't fully compatible and details need checking.

Third, **operations stay simple**. SQLite is the default, so individuals and small teams skip database setup; move to PostgreSQL or MySQL when usage grows. Configuration is a single app.ini file, or environment variables under Docker. Backups are basically the data directory plus the database — no fleet of microservices to keep in version sync.

![A Forgejo repository page: Code, Issues and Pull requests tabs with clone URLs (image: Forgejo official documentation)](/images/forgejo-self-hosted-git-shot1.webp)

## Getting started

The official docs recommend Docker Compose (image tag per the official docs; 15 is the long-term support line):

```yaml
networks:
  forgejo:
    external: false
services:
  server:
    image: codeberg.org/forgejo/forgejo:15
    container_name: forgejo
    environment:
      - USER_UID=1000
      - USER_GID=1000
    restart: always
    networks:
      - forgejo
    volumes:
      - ./forgejo:/data
      - /etc/localtime:/etc/localtime:ro
    ports:
      - '3000:3000'
      - '222:22'
```

After `docker compose up -d`, open `http://your-server:3000` and walk through the setup wizard to create the admin account. Make sure the data directory is owned by the USER_UID/USER_GID you set, or the container won't start. Before exposing it publicly, put a reverse proxy with HTTPS in front and keep port 3000 reachable only by that proxy; SSH cloning uses the mapped port 222. For CI you'll also deploy a Forgejo Runner — Actions itself only schedules the work.

## Limits and who should skip it

- **No GitHub ecosystem**: no vast open-source community or discovery traffic. Public projects that want an audience still belong on GitHub; Forgejo is for private collaboration and your own code
- **Actions isn't a full GitHub Actions clone**: similar syntax, but not every existing action runs as-is. Budget debugging time for complex pipelines, and runners are yours to maintain
- **Self-hosting means self-maintaining**: upgrades, security patches, backups and disk space are on you. Releases are quarterly; the LTS line is the low-effort choice — just don't install and forget
- **Federation is still experimental**: ForgeFed inter-instance features are under development; don't plan around them yet

In short: if you want "your own GitHub" for private code and small-team collaboration, Forgejo is currently the best-balanced open-source option — free, no paywall, community-governed.

Website: https://forgejo.org
Repository: https://codeberg.org/forgejo/forgejo

## FAQ

### Is Forgejo free?

Yes — free and open source under GPL-3.0-or-later, with no paid edition and no feature gating. Your only costs are the server and the time to maintain it.

### How do I install Forgejo?

Docker Compose is recommended: use the official image codeberg.org/forgejo/forgejo, map ports 3000 (web) and 222 (SSH), mount a data directory, and SQLite works out of the box. Official Linux binaries are also available. Then open port 3000 in a browser to finish the setup wizard.

### Does Forgejo support Chinese?

Yes, the interface includes Simplified Chinese, selectable in user settings, with community-maintained translations. Chinese content in repositories and issues displays fine.

## Related reading

- [Portainer: Manage Docker From Your Browser](/en/article/portainer-docker-ui/)
- [Docker Compose Tutorial: Container Orchestration in 5 Min](/en/article/docker-compose-tutorial/)
- [Uptime Kuma: Free Self-Hosted Monitoring](/en/article/uptime-kuma-monitor/)
