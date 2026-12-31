---
title: "Syncthing: Sync Folders Without a Cloud Drive"
pubDatetime: "2026-12-29T02:00:00.000Z"
description: "Syncthing is open-source peer-to-peer sync: pick a folder and devices keep it identical. No account, no cloud — both ends must be online."
author: 小吒
tags:
  - open source
  - file sync
  - self-hosted
  - productivity
draft: false
ogImage: "/images/syncthing-file-sync-en-real.webp"
coverAlt: "Syncthing keeping a folder in sync across devices"
zhSlug: "syncthing-file-sync"
---

> **Bottom line**: Syncthing is open-source peer-to-peer file sync — pick a folder and your devices keep it identical automatically, no account, no cloud, no capacity cap; the catch is both ends must be online. **Who it's for**: desktop-plus-laptop owners, people auto-syncing phone photos to a PC or NAS, ideally with one always-on device as the hub.

| Item | Details |
|---|---|
| Platform | Official builds for Windows / macOS / Linux / NAS; community Syncthing-Fork on Android, third-party only on iPhone |
| Price | Free and open source; capacity is your own disk |
| License | MPL-2.0 |
| Setup | Install on each device, exchange device IDs, choose shared folders |

The spreadsheet you finished on your desktop is still yesterday's version on your laptop. Your computer's photo library is always missing the most recent shots from your phone. Moving things around with USB sticks and chat apps only makes it harder to tell which copy is current.

The previous post, [LocalSend](/en/article/localsend-file-transfer), covers sending one file on the spot. If what you want is "this folder is identical on all my devices, always", that is Syncthing's job: open-source peer-to-peer file synchronization that keeps a chosen folder aligned across devices in the background.

## How it works

There is no account and no cloud. Install Syncthing on each device and it generates a unique device ID. Add two devices to each other by swapping IDs (a QR code scan does it), pick a folder to share, and it handles the rest: edit a file here and it changes there within seconds; add photos here and they appear there.

All traffic is TLS-encrypted and goes directly between your devices, never through a third-party server. Your storage cap is your own disk. There is no membership tier and no "free space full" popup. The project started in 2013, is open source under MPL-2.0, and is still actively maintained more than a decade later, which matters for something you trust with your files.

The management UI is a local web page at 127.0.0.1:8384, where you can check sync status, add devices and choose folders. No command line required.

![Syncthing local management UI: folder sync status and remote devices](/images/syncthing-file-sync-shot1.webp)

*Syncthing's local management interface (source: official site syncthing.net)*

A few details worth knowing:

- **Send-only / receive-only folders**: back up your desktop to a laptop one-way, so an accidental delete on the laptop cannot propagate back
- **File versioning**: recover older versions after a bad edit or delete instead of relying on the recycle bin
- **Ignore patterns**: exclude node_modules, caches and anything else you do not want synced

## The phone situation, honestly

Desktop is well covered: official packages for Windows, macOS and Linux, and it runs happily on a NAS. Phones are messier:

- **Android**: the official app was archived at the end of 2024. The community-maintained Syncthing-Fork is the mainstream choice now, available on F-Droid. Exclude it from battery optimization or Android will kill it in the background and sync will stall
- **iPhone**: there is no official client. Community options like Synctrain exist, but iOS restricts background activity heavily, so sync is less reliable than on Android. If your main device is an iPhone, think it through before committing

## The big catch: both ends must be online

Syncthing has no cloud holding files for you. If your phone and computer are never on at the same time, files only flow when both are awake. For "always up to date everywhere" you want one always-on device as the hub, which makes NAS owners and anyone with a home mini-PC the ideal audience. Without one, it fits a "syncs when I get home to Wi-Fi" rhythm.

Also, unlearn one assumption: **sync is not backup**. An accidental delete or ransomware encryption syncs just as faithfully as everything else. Versioning can save you in a pinch, but important files still deserve a real backup.

## Who it is for

- Desktop-plus-laptop users whose work files never match
- Anyone who wants phone photos to land on their computer or NAS automatically, without a monthly fee
- People with an always-on device who will spend twenty minutes setting it up once and then forget it

For one-off transfers, LocalSend is enough. For remote access and share links, that is a cloud drive's job. The three tools divide the work cleanly; do not expect one of them to do everything.

## Get it

- Website: [syncthing.net](https://syncthing.net)
- Repository: [github.com/syncthing/syncthing](https://github.com/syncthing/syncthing) (MPL-2.0)
- Docs: [docs.syncthing.net](https://docs.syncthing.net), including the community client list for phones

## FAQ

### Is Syncthing free?

Yes — free and open source (MPL-2.0), no tiers or capacity caps, and files move device-to-device without a third-party server.

### Does it work on phones?

Android uses the community Syncthing-Fork (on F-Droid; exclude it from battery optimization). iPhone has no official client, and third-party apps are limited by iOS background rules, so sync is less reliable than on Android.

### Can it replace cloud storage and backups?

Not fully. There's no cloud staging, so nothing syncs while a device is offline; and sync is not backup — deletions and corruption sync too, so important data still needs a real backup.

## Related

- [LocalSend: Send Files Between Phone and PC in One Tap](/en/article/localsend-file-transfer/)
- [NectarLink: Phone Notifications and Files on Your PC](/en/article/nectarlink-phone-pc-link/)
- [22 Free Apps That Replace Paid Tools](/en/article/free-software-collection/)
