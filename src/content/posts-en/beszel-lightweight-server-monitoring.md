---
title: "Beszel: Lightweight Monitoring for Small Servers"
pubDatetime: "2026-12-31T03:30:00.000Z"
description: "Beszel is lightweight open-source server monitoring: one panel for CPU, memory, disk, and Docker across your machines."
author: 小吒
tags:
  - open source
  - self-hosted
  - server monitoring
  - Docker
draft: false
ogImage: "/images/beszel-lightweight-server-monitoring-en-real.webp"
coverAlt: "Beszel dashboard showing CPU, memory, and container usage charts for several servers at once"
zhSlug: "beszel-lightweight-server-monitoring"
---

> **One-line verdict**: Beszel is lightweight open-source server monitoring — a hub panel plus agents puts CPU, memory, disk, and container usage for a handful of small servers on one screen, with alerts before things break. **Who it's for**: individuals and small teams with single-digit machine counts who don't want to operate a Prometheus stack.

| Item | Details |
|---|---|
| Platform | Linux servers / NAS / Raspberry Pi; hub and agents run in Docker |
| Price | Free and open source |
| License | MIT |
| Deployment | Docker hub (port 8090 by default); the panel generates agent configs to copy to each machine |

Self-host for a while and machines accumulate: a VPS running your site, a small box at home handling downloads and photos, maybe a Raspberry Pi. Then one weekend the site won't load, and you discover the disk filled up three days ago.

The "proper" answer is Prometheus + Grafana + node_exporter, but that stack eats an afternoon just in configuration, and querying means learning PromQL. For a personal setup the actual need is much simpler: how much CPU, memory, disk, and network each machine is using now, what the last few days looked like, which container is hogging resources, and a heads-up before something breaks. Beszel is an open-source tool (MIT licensed) built exactly for that.

## How it works

There are only two pieces: a **hub** (the web panel) and an **agent** on each machine. The hub runs in Docker on port 8090 by default:

```yaml
services:
  beszel:
    image: henrygd/beszel:latest
    container_name: beszel
    restart: unless-stopped
    ports:
      - 8090:8090
    volumes:
      - ./beszel_data:/beszel_data
```

Open the panel and create the first account right away, before anyone else finds the address. Then choose "Add System" and the hub generates the agent's compose file for you, public key and token already filled in — copy it to the target machine and start it. Agents connect two ways: outbound to the hub over WebSocket (the monitored machine needs no inbound ports at all, ideal for a box at home), or the hub dials the agent over SSH on port 45876.

![Beszel dashboard overview: CPU, memory, disk, and network usage for many servers on one screen](/images/beszel-lightweight-server-monitoring-shot1.webp)

*Beszel All Systems overview panel (source: official site beszel.dev)*

What you get is more complete than you'd expect: CPU, memory, disk usage and I/O, network throughput, load average, temperatures, battery, even S.M.A.R.T. drive health. Mount the Docker socket read-only and every container gets CPU, memory, and network history too — "which container ate all the RAM" becomes a ten-second question. Alerts can threshold on CPU, memory, disk, bandwidth, temperature, and more, delivered through common notification services. Multi-user support, OAuth login, and automatic backups to disk or S3-compatible storage are built in.

![Beszel single-system detail page: CPU, memory, disk, network, and container history charts](/images/beszel-lightweight-server-monitoring-shot2.webp)

*Per-machine detail page with metrics and container history (source: official site beszel.dev)*

It divides the work neatly with [Uptime Kuma](/en/article/uptime-kuma-monitor), covered here earlier: Kuma answers "is the service alive," Beszel answers "why is this machine about to fall over." One watches the surface, the other the internals.

## Limits, and who should skip it

- **It's not a Prometheus replacement**: no custom metric scraping, no logs or tracing, and nothing like PromQL's query power. Teams with a mature monitoring stack shouldn't switch; Beszel wins on "running in ten minutes" for individuals and small teams
- **The Docker socket is sensitive even read-only**: the agent needs `/var/run/docker.sock` mounted to see containers. Beszel is open source and auditable, so this is fine — but know what you're granting, and don't hand that mount to random images
- **Don't expose the hub naked**: the panel holds the full picture of every machine you own. Put it behind a reverse proxy with HTTPS, or keep it on your LAN/Tailscale only, and use an HTTPS hub address for agents connecting back
- **Sensor metrics depend on hardware**: temperatures, GPU, and S.M.A.R.T. data simply don't exist on many cloud servers, so empty panels there are normal, not a broken install. Rootless Docker/Podman also collects less

In short: if your machine count is in single digits and you don't want to operate a second system just to watch the first, Beszel is the lowest-effort answer right now — install it today, get warned before the disk fills.

Website: https://beszel.dev
Repository: https://github.com/henrygd/beszel

## FAQ

### Is Beszel free?

Yes — it's MIT-licensed open source, and both the hub and agents are self-hosted with no paid feature wall. The only cost is the machine running the hub, which an existing home server or VPS can handle easily.

### How do I install Beszel?

Start the hub with a short Docker Compose file on port 8090, create the first account, then click "Add System" — the panel generates an agent config with keys and token included, which you copy to each machine. When agents connect back to the hub, monitored machines need no inbound ports open.

### How is Beszel different from Prometheus or Uptime Kuma?

Beszel watches machine resources and health and wins on ten-minute setup; Prometheus is a full monitoring system with custom scraping and queries, powerful but heavier to operate. Uptime Kuma only answers whether a service is alive, so it complements Beszel rather than replacing it.

## Related reading

- [Uptime Kuma: Free Self-Hosted Monitoring](/en/article/uptime-kuma-monitor/)
- [Umami Analytics: Open Source, Zero-Cost Hosting](/en/article/umami-zero-cost-analytics/)
- [Ubuntu Server Setup: 10 First Steps](/en/article/ubuntu-server-setup/)
