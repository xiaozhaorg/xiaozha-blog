---
title: "NAS DIY Guide: Hardware to System Setup"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Build your own NAS: hardware lists, TrueNAS/Unraid/OMV comparison, ZFS pools, remote access and photo backup."
author: "Xiaozha"
tags: ["Self-Hosting", "Tutorial"]
draft: false
ogImage: "/images/nas-diy-guide-en-real.webp"
coverAlt: "Warm scene of team members collaborating around a desk"
zhSlug: "nas-diy-guide"
---

> **Bottom line**: A low-power mini PC around ¥2,000 plus TrueNAS Scale gives you a home data center for photos, media, and backups — no subscription fees. **Who it's for**: home users tired of cloud-drive throttling and photo subscriptions who want their data back on their own drives.

| Item | Details |
|---|---|
| Budget | Entry under ¥2,000 / advanced around ¥5,000 |
| Recommended OS | TrueNAS Scale (free); Synology if you want zero tinkering |
| Storage | ZFS pool, RAIDZ1 or Mirror |
| Remote access | Cloudflare Tunnel or Tailscale, never port forwarding |

Want a home data center of your very own?

This NAS DIY guide helps you get started from zero — hardware shopping, system setup, remote access, and a media library of your own, all covered step by step.

## 1. How Do You Pick the Hardware?

How much you spend depends on how many drives you need and how much headroom you want. For most people, one of these two configurations is the right starting point.

### Entry Level (under ¥2,000)

- **Motherboard:** J4125 / N100 (integrated)
- **Memory:** 8GB DDR4
- **Storage:** 2 × 4TB
- **Case:** 4-bay

### Advanced Level (around ¥5,000)

- **CPU:** i3-12100 / i5-12400
- **Memory:** 16GB DDR4
- **Storage:** 4 × 8TB
- **Case:** 6–8 bay

## 2. Which NAS OS Should You Choose?

Your operating system choice shapes everything that comes next. Here's a quick comparison of the most popular options:

| System | Highlights | Difficulty |
| --- | --- | --- |
| TrueNAS Scale | ZFS file system | Medium |
| Unraid | Flexible expansion | Medium |
| OpenMediaVault | Lightweight | Low |
| Synology | Easy to use | Low (paid hardware) |

- **TrueNAS Scale** is built around the ZFS file system, offering rock-solid data integrity and snapshots — but it has a steeper learning curve.
- **Unraid** stands out for flexible expansion, letting you mix and match drives of different sizes.
- **OpenMediaVault** is the lightweight choice for a simple, no-frills NAS.
- **Synology** is the most polished and easy to use, but you have to buy the hardware.

## 3. Installing TrueNAS

The installation is straightforward:

- Download the TrueNAS image and write it to a USB drive
- Boot from the drive and run the installer
- Configure the ZFS storage pool
- Create datasets
- Enable SMB/NFS shares

## 4. Remote Access: Cloudflare Tunnel

For remote access, the recommended approach is **Cloudflare Tunnel** — it's free and secure.

## 5. Building Your Media Library

The heart of any home NAS is its media library. Here's a proven stack:

- Jellyfin / Plex - media server
- qBittorrent - download tool
- Jellyseerr - TV show request management
- Immich - photo backup (a Google Photos alternative)

## 6. Essential Docker Apps

## FAQ

### How much does a DIY NAS cost?

Entry level is under ¥2,000 (N100 board + 8GB RAM + 2×4TB mirrored); advanced is around ¥5,000. Do not cheap out on drives — NAS drives are tuned for 24/7 use.

### TrueNAS, Unraid, or Synology?

TrueNAS Scale for data integrity (strong ZFS snapshots and checksums, free); Unraid if you want to add drives one by one (paid); Synology if you want zero tinkering.

### Does a NAS still need backups?

Yes. RAID/ZFS protects against drive failure, not deletion or ransomware. Schedule automatic snapshots and sync critical data off-site, following the 3-2-1 rule.

## Resources

- [TrueNAS official site](https://www.truenas.com/truenas-scale/)
- [OpenMediaVault official site](https://www.openmediavault.org/)

## Related

- [22 Self-Hosted Open Source Apps Worth Running](/en/article/self-host-apps/)
- [Immich Self-Hosted Photos: Google Photos Alternative](/en/article/immich-photo-backup/)
- [Jellyfin Media Server: Free Plex Alternative](/en/article/jellyfin-media-server/)

