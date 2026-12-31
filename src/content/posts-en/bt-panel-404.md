---
title: "BT Panel 404 Error: Port Taken by Nginx"
pubDatetime: "2026-04-17T00:00:00.000Z"
description: "BT Panel returns 404 because Nginx took its port. A real case: change the panel port and open the firewall to fix it."
author: "Xiaozha"
tags: ["Tutorial", "Self-Hosting"]
draft: false
ogImage: "/images/bt-panel-404-en-real.webp"
coverAlt: "Racks of neatly arranged server cabinets and network equipment in a data center"
zhSlug: "bt-panel-404"
---

> **Bottom line**: A BT Panel 404 with broken HTTPS is not always the security entrance or firewall — here the panel port was taken by Nginx, and moving the panel to a new port plus opening it in the firewall fixed it. **Who it's for**: Anyone whose panel suddenly will not open after the usual checks pass.

| Item | Details |
|---|---|
| Symptoms | HTTP returns 404, HTTPS says it cannot provide a secure connection |
| Root cause | The BT Panel port was occupied by the Nginx process |
| Fix | Move the panel to a new port (e.g. 8888) and open it in the firewall |
| Commands | `bt 14` for port/entrance, `ss -tlnp` for port occupancy |

A WordPress site suddenly went white screen. I went into BT Panel to investigate — and the panel itself wouldn't open.

HTTPS gave "This site can't provide a secure connection." HTTP gave a plain 404 Not Found.

Search online and every answer says the same thing: port not open, or wrong security entry path. Run `bt 14` to check, they say. But I'd already verified — IP, port, and entry path were all correct.

Here's the real cause from this case, and the fix. It wasn't the port config — the port was taken.

## Rule Out the Usual Answers First

First, I checked each common answer in turn:

- Port open? Yes
- Security entry right? Checked with `bt 14` — correct
- Typo in the IP or port? Verified repeatedly

None of the common answers fit, which means the problem is elsewhere. Don't keep spinning on this layer.

## The Real Cause: Nginx Took the Port

With web searches going nowhere, I switched to an SSH terminal with an AI assistant to inspect the server directly. That's when I found it: **the BT Panel port was occupied by another process.**

Which process? **Nginx.**

The panel service and Nginx were fighting over the same port. Nginx held it, so the panel couldn't start — and from outside that shows up as a 404 or a failed connection.

## The Fix

Two steps:

**1. Give BT Panel a different port.** I switched mine to `8888`.

**2. Open the new port in the firewall.** Allow 8888 in the server management console.

That was it — the panel came back.

## Next Time, Check in This Order

- First check whether the port is taken (`ss -tlnp` or `lsof -i:PORT`) — don't rush to change the security entry
- Find out who's holding it — Nginx, Apache, or something else
- Move to a free port, and remember to open it in the firewall

Port conflicts are misleading on the surface — 404, connection refused — but the root cause is often one command away.

## FAQ

### BT Panel shows 404 — what should I check first?

Do not keep changing the security entrance. Check in order: is the port open, is the entrance correct (`bt 14` shows both), and is the panel port occupied by another process (`ss -tlnp` or `lsof -i:<port>`). In this case Nginx had taken the port.

### What if the BT Panel port is occupied?

Move the panel to a free port (8888 in this post), then open that new port in your server provider's firewall. Both steps together bring the panel back.

### I changed the panel port and it still will not connect. Why?

Usually the new port was not opened in the cloud security group/firewall, or it collides with another service. Changing the port and opening the firewall must happen together.

Official site/docs: [BT Panel](https://www.bt.cn/) · [BT Panel docs](https://docs.bt.cn/)

## Related

- [Docker Container Running but Browser Can't Open It?](/en/article/docker-running-but-cant-access/)
- [Ubuntu Server Setup: 10 First Steps](/en/article/ubuntu-server-setup/)
- [Fail2ban Not Blocking Attacks? Blame the Reverse Proxy](/en/article/fail2ban-reverse-proxy/)
