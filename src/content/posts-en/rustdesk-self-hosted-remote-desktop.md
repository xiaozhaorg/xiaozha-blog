---
title: "RustDesk: Free Remote Desktop You Can Self-Host"
pubDatetime: "2026-12-31T02:00:00.000Z"
description: "RustDesk is a free open-source remote desktop and TeamViewer alternative. Self-host the ID and relay servers with Docker."
author: 小吒
tags:
  - open source
  - productivity
  - self-hosted
  - remote desktop
draft: false
ogImage: "/images/rustdesk-self-hosted-remote-desktop-en-real.webp"
coverAlt: "RustDesk connecting two computers through a self-hosted relay server for remote desktop control"
zhSlug: "rustdesk-self-hosted-remote-desktop"
---

> **Bottom line**: RustDesk is a free, open-source remote desktop — connect with an ID and one-time password, and self-host the relay if you want. **Who it's for**: helping family with their PCs or reaching your own machine without commercial-use warnings and ads.

| Item | Details |
|---|---|
| Platform | Windows / macOS / Linux / Android / iOS |
| Price | Open-source edition free; Pro is paid |
| License | AGPL-3.0 |
| Deployment | Clients work out of the box; relay self-hostable via Docker |


The annoying part of remote desktop was never whether it connects — it's everything before that. TeamViewer flags you for "commercial use," other tools want logins and show ads, and Microsoft's built-in option wants a Pro edition of Windows plus network fiddling. If all you want is to install something on your parents' PC or reach the machine you left on at home, that's a lot of gates to pass.

RustDesk is the best-regarded open-source alternative of the last few years. It's written in Rust, and both client and server are open source. The big win is that it works out of the box: install the client on both ends, type in the other side's ID and one-time password, and you're in — no account registration. There are desktop builds for Windows, macOS, and Linux, and phone clients that can control a computer.

![RustDesk connection manager](/images/rustdesk-self-hosted-remote-desktop-shot1.webp)

*The RustDesk connection manager (source: official rustdesk/rustdesk repository)*

## Why it's pleasant day to day

- **Everything you expect is there**: remote control, two-way file transfer, clipboard sync, multi-monitor switching. Installing software for someone no longer means switching to a chat app to send the installer
- **Unattended access**: set a permanent password on your own machine at home and connect from anywhere without phoning anyone to ask what the password is
- **Direct when possible**: it first tries to punch a direct connection between the two devices for low latency, and only falls back to a relay when that fails

It pairs nicely with [LocalSend](/en/article/localsend-file-transfer), covered here earlier: LocalSend for moving files on the same network, RustDesk for operating a whole computer across networks.

## Level two: host your own relay

By default, RustDesk uses the project's public relay servers to introduce your devices to each other. If that bothers you — a work machine, say, or you just don't want connections passing through someone else's box — you can run the server yourself. There's an official Docker image, and the server is just two small processes: `hbbs` handles ID registration and rendezvous, `hbbr` handles relaying. The cheapest VPS you can rent is plenty:

```bash
wget rustdesk.com/oss.yml -O compose.yml
sudo docker compose up -d
```

Open TCP 21115–21117 and UDP 21116 in the firewall — note that 21116 needs both TCP and UDP, which is the step everyone misses. Then take the public key from `id_ed25519.pub` in the data directory, enter it with your server address under Settings → Network → ID/Relay server in each client, and every connection from then on goes through your own server. Leave 21118/21119 (web client ports) closed if you don't use them; every unopened port is one less thing exposed.

## Limits, and who should skip it

- **The open-source server has no accounts or web console**: device management, synced address books, and permission groups are paid Pro features. For personal and family use the OSS version is plenty; a company managing dozens of machines should budget for Pro or accept configuring each device by hand
- **A self-hosted relay eats your bandwidth**: when direct connection fails, the whole screen stream flows through your server, and a small VPS pipe will feel it. Try the public relay for a week first and self-host only if you actually need to
- **Don't set a weak unattended password**: remote desktop means handing over the entire computer, so make the permanent password long and random. And never give your ID and password to strangers — "support asks you to install remote software" is a classic scam opener, and RustDesk gets used for it too
- **macOS permissions are manual**: screen recording and accessibility access have to be granted one by one in system settings. If the first connection fails on a Mac, it's almost certainly stuck there, not broken

In short: for personal remote access and family tech support, RustDesk just works — free, open source, no ads. If you care about the path your connections take, spend ten more minutes putting the relay on your own server.

Website: https://rustdesk.com
Repository: https://github.com/rustdesk/rustdesk

## FAQ

### Is RustDesk free?

The open-source edition is free and plenty for personal and family use. Device management, address-book sync and permission groups are in the paid Pro edition.

### How do I install RustDesk?

Install the client on both ends and connect with the ID and one-time password — no account needed. On macOS, grant screen-recording and accessibility permissions first.

### Is RustDesk a TeamViewer alternative?

Yes, without commercial-use detection or ads. The trade-off: the open-source edition has no account system or web console, so managing dozens of machines means Pro or per-device setup.

## Related reading

- [LocalSend: Send Files Between Phone and PC in One Tap](/en/article/localsend-file-transfer/)
- [NectarLink: Phone Notifications and Files on Your PC](/en/article/nectarlink-phone-pc-link/)
- [Syncthing: Sync Folders Without a Cloud Drive](/en/article/syncthing-file-sync/)
