---
title: "Cloudflare Tunnel: Expose Your NAS, No Public IP"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Cloudflare Tunnel connects outward from your network. No public IP, no open ports, NAS online in minutes."
author: "Xiaozha"
tags: ["Cloudflare", "Self-Hosting", "Tutorial"]
draft: false
ogImage: "/images/cloudflare-tunnel-en-real.webp"
coverAlt: "Data center server rack with blinking network LEDs"
zhSlug: "cloudflare-tunnel"
---

> **Bottom line**: Cloudflare Tunnel dials out from your home network, so your NAS or Raspberry Pi is reachable from anywhere with no public IP and no port forwarding. **Who it's for**: anyone wanting remote access to a home NAS or Home Assistant.

| Item | Details |
|---|---|
| Platform | Windows / macOS / Linux (cloudflared client) |
| Price | Free (bring a domain hosted on Cloudflare) |
| License | cloudflared is Apache-2.0 |
| Deployment | Install cloudflared, log in, create a tunnel, write config.yml |

You want to reach your home NAS, Raspberry Pi, or Home Assistant from outside. Then you find out your ISP didn't give you a public IP. Dead end.

Port forwarding is the usual answer — but opening a hole in your router makes you uneasy.

Here's one clean fix: Cloudflare Tunnel. It connects outward from inside your network. No public IP, no inbound ports opened on your router.

## Why It Needs No Public IP and No Port Forwarding

The usual approach lets the outside world come *in* to find you. That's why you need a public IP and an open port on the router.

Cloudflare Tunnel flips it around. `cloudflared` running on your machine reaches out to Cloudflare's edge and opens an encrypted tunnel. When someone visits your domain, the traffic flows back through that tunnel that's already open.

Because you connect outward, your router opens nothing inbound. It doesn't matter whether your ISP gives you a public IP.

## How Do You Install cloudflared

One command per platform:

**Windows** — download the `.msi` from [GitHub Releases](https://github.com/cloudflare/cloudflared/releases), or use winget:

```powershell
winget install Cloudflare.cloudflared
```

**macOS**:

```bash
brew install cloudflared
```

**Linux (Debian/Ubuntu)**:

```bash
wget -q https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared-linux-amd64.deb
```

Check it worked:

```bash
cloudflared version
```

A version number means you're good.

## How Do You Log In and Create a Tunnel

Three steps, one command each:

```bash
# 1. Log in to Cloudflare (opens a browser for authorization)
cloudflared tunnel login

# 2. Create a named tunnel — pick any name
cloudflared tunnel create my-tunnel

# 3. Point a domain at the tunnel (creates a CNAME automatically)
cloudflared tunnel route dns my-tunnel tunnel.yourdomain.com
```

Step 3 adds a CNAME in Cloudflare's DNS pointing to `<UUID>.cfargotunnel.com`. You don't need to touch the dashboard.

## How Do You Write config.yml

Put the config at `~/.cloudflared/config.yml`:

```yaml
tunnel: my-tunnel
credentials-file: ~/.cloudflared/<UUID>.json

ingress:
  - hostname: tunnel.yourdomain.com
    service: http://localhost:8080
  - service: http_status:404
```

`ingress` rules match top to bottom. The first sends traffic for `tunnel.yourdomain.com` to port 8080 on your machine. The last is the fallback — everything else gets a 404.

To hang several services off one tunnel, just add more `hostname` + `service` pairs.

## How Do You Make It Start on Boot

`cloudflared tunnel run my-tunnel` works, but dies on reboot. Install it as a service:

```bash
# Linux (systemd)
sudo cloudflared service install

# Windows (admin PowerShell)
cloudflared service install
```

## What Is It Good For

- Remote access to your NAS (Synology, QNAP)
- Services running on a Raspberry Pi
- Home Assistant smart home
- Game servers
- A local dev service you want to show someone briefly

## What to Know Before You Start

Pros:

- No public IP, no port forwarding — the router opens nothing
- Free, with HTTPS handled at Cloudflare's edge
- One tunnel can serve multiple services

Caveats:

- You need your own domain, managed by Cloudflare
- Traffic routes through Cloudflare's edge, so domestic speed depends on the line
- The free tier has traffic and concurrency caps — check the terms for heavy use

## Resources

- cloudflared downloads: https://github.com/cloudflare/cloudflared/releases
- Cloudflare Tunnel docs: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/

## FAQ

### Does it really work without a public IP?

Yes. cloudflared dials out to Cloudflare's edge and builds an encrypted tunnel; public traffic flows back through it, so your router opens no inbound ports.

### Is it free? What do I need?

It's free. You need a domain hosted on Cloudflare and an always-on device at home; HTTPS is provided automatically.

### How is it different from Tailscale?

Tunnel publishes a service on a public hostname anyone can reach (add Access for auth); Tailscale is a private mesh only your devices join. Share publicly with Tunnel, keep it private with Tailscale.


## Related

- [Cloudflare Tunnel Tutorial: Free Tunneling Guide](/en/article/cloudflare-tunnel-tutorial/)
- [Tailscale vs Cloudflare Tunnel: Which to Choose](/en/article/tailscale-vs-cloudflare-tunnel/)
- [Cloudflare Tunnel Slow? Find the Bottleneck](/en/article/cloudflare-tunnel-slow/)
