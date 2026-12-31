---
title: "Vaultwarden: Self-Hosted Password Manager"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Vaultwarden is lightweight self-hosted Bitwarden. Docker deployment, Cloudflare Tunnel exposure, and client setup."
author: "Xiaozha"
tags: ["Self-Hosting", "Open Source", "Tutorial"]
draft: false
ogImage: "/images/bitwarden-self-host-en-real.webp"
coverAlt: "Blue tech lighting over cloud computing and server room racks"
zhSlug: "bitwarden-self-host"
---

> **Bottom line**: Vaultwarden is a lightweight Rust reimplementation of the Bitwarden server. It works with all official clients, deploys with Docker, keeps your vault on your own disk, and charges nothing for premium features. **Who it's for**: Anyone who does not want their password vault on someone else's server and can maintain a small box.

| Item | Details |
|---|---|
| Platforms | Any Docker host or Raspberry Pi; clients for iOS/Android/desktop/browser |
| Price | Free and open source |
| License | AGPL-3.0 |
| Deployment | Docker Compose + Cloudflare Tunnel for public access |

1Password costs $36 a year?

Vaultwarden, self-hosted, is completely free — and your data stays fully under your control.

## Why Pick It Over Official Bitwarden?

- Completely free and open source
- Compatible with Bitwarden clients
- Low resource usage (about 10 MB of RAM)
- One-click deployment with Docker
- Full control over your passwords

## Docker Deployment with `docker-compose.yml`

Deploy Vaultwarden with Docker using a `docker-compose.yml` file, then bring the stack up.

## Exposing It with Cloudflare Tunnel

Expose your self-hosted Vaultwarden instance to the internet securely with a Cloudflare Tunnel.

## Client Configuration

Download the Bitwarden client, enter your domain as the server address, and you're good to go.

## How Do You Harden Security?

- Enable 2FA
- Disable public registration (set `SIGNUPS_ALLOWED=false` after creating your account)
- Back up the `data` directory regularly
- Set up fail2ban to prevent brute-force attacks

## How Do You Migrate from 1Password?

- Export your data from 1Password as a CSV
- Import it in the Bitwarden web vault
- Once you've verified everything, delete your 1Password data

## FAQ

### Is Vaultwarden free? How is it different from official Bitwarden?

Free and open source. The official self-hosted server is heavy; Vaultwarden is a Rust implementation using only tens of MB of RAM, with TOTP, attachments and emergency access included, and it still uses the official clients.

### How do I install Vaultwarden?

Start the container with one docker-compose file, register the first account in the web vault (that account is the admin), immediately set `SIGNUPS_ALLOWED` to `false`, then expose it through a Cloudflare Tunnel with your domain instead of opening ports directly.

### Can I recover a forgotten master password?

No. Vaultwarden is zero-knowledge — the server only holds encrypted data and the master password is the only key. Write the master password and recovery code down somewhere physically safe, and back up the data directory regularly.

Official repo: [Vaultwarden on GitHub](https://github.com/dani-garcia/vaultwarden)

## Related

- [NodeWarden: Bitwarden Server on Cloudflare](/en/article/nodewarden-cloudflare-password-manager/)
- [Cloudflare Tunnel: Expose Your NAS, No Public IP](/en/article/cloudflare-tunnel/)
- [Self-Hosted Backup Guide: The 3-2-1 Rule](/en/article/selfhost-backup-strategy/)
