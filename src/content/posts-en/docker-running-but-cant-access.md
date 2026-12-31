---
title: "Docker Container Running but Browser Can't Open It?"
pubDatetime: "2026-12-07T00:00:00.000Z"
description: "Container shows Up but localhost:8080 refuses to connect? Walk the chain: status, port mapping, publish address, firewall."
author: "Xiaozha"
tags: ["Docker", "Tutorial", "Self-Hosted"]
draft: false
ogImage: "/images/docker-running-but-cant-access-en-real.webp"
coverAlt: "A running Docker container with a broken port gate on the path between it and the browser"
zhSlug: "docker-running-but-cant-access"
---

> **Bottom line**: A running container doesn't mean the port is reachable — check status, port mapping, publish address, firewall, and the app's listen address in that order; nine times out of ten the port was never published. **Who it's for**: anyone whose self-hosted service refuses connections in the browser.

| Item | Details |
|---|---|
| Use case | Container is Up but `localhost:port` won't open |
| Price | Free (Docker itself) |
| Tools | `docker ps`, `docker port`, `docker logs`, `curl` |
| Most common cause | Port not published with `-p`, or mapping reversed |

"The container is Up. Why won't `localhost:8080` open in the browser?"

It's right there in `docker ps`, status green. You refresh three times. Still spinning. Then: "This site can't be reached."

You restart the container, delete and recreate it, even reinstall Docker. Still connection refused.

Stop reinstalling.

**A running container doesn't mean the port is reachable.** There are several gates between your browser and the container. If any one of them is closed, all you see is "can't open."

This guide shows you the order to check them in, and the exact command for each step.

## Is the container actually running? Don't trust the green light

First, don't just ask "is it there." Ask "is it running **steadily**?"

```bash
docker ps
```

Watch the `STATUS` column.

| What you see | What it means | Next step |
|---|---|---|
| `Up 3 hours` | Really running, keep going | Step two |
| `Up 2 seconds` | Crashing and restarting in a loop | Check the logs |
| Not in the list | It's not running | `docker ps -a` — was it Exited? |

If the status is off, the logs tell you why:

```bash
docker logs <container-name>
```

A good share of "can't open" cases are really "the container never stayed up." The app threw an error on start, exited, and `docker ps` flashed by before you read it.

Lock this down before moving on.

## Is the port mapped? This is where nine out of ten problems live

This is the most common trap.

A container has its own network. Your host — where the browser runs — **can't see the container's ports by default**. To reach it from outside, you have to publish a port with `-p` at creation time.

Check whether there's a mapping:

```bash
docker ps
```

Look at the `PORTS` column.

- Something like `0.0.0.0:8080->80/tcp`: mapped, go on.
- **Empty**: here's your problem. The container can run all day and no one can reach it.

Check more precisely:

```bash
docker port <container-name>
```

It tells you which host port the container's port 80 was mapped to.

No mapping? Recreate the container with `-p`:

```bash
docker run -d -p 8080:80 nginx
```

`-p 8080:80` means: **host 8080 → container 80**. The left number is the port you type in the browser; the right one is where the service actually listens inside.

✅ Plenty of people swap the two, then wonder why `localhost:80` won't open.

> Note: you can't change a port mapping with `docker restart`. Delete and re-`run` the container (or, with Compose, edit `docker-compose.yml` and run `docker compose up -d`).

## Mapped but still closed? See which address you published to

If `PORTS` shows a mapping but the browser still won't connect, look at which address it's bound to.

The same `-p` behaves very differently depending on how you write it:

| Flag | Who can reach it | Typical use |
|---|---|---|
| `-p 8080:80` | Everyone (published to `0.0.0.0`) | Public service, LAN sharing |
| `-p 127.0.0.1:8080:80` | Only the host itself | Local debugging, keep it private |

Docker's own docs put it plainly: if you include the loopback address `127.0.0.1` when publishing a port, **only the Docker host can access that port**.

So if you wrote:

```bash
docker run -d -p 127.0.0.1:8080:80 nginx
```

and then typed `http://server-ip:8080` from another machine — of course it fails. That port only answers to the server itself.

✅ To reach it from another computer or the public internet, drop the `127.0.0.1` and let Docker publish to `0.0.0.0`.

## Works locally, not from another machine? Likely the firewall or security group

If `curl localhost:8080` works on the server, but your laptop can't open `http://server-ip:8080`, the container is fine — the **path is blocked**.

Two usual suspects:

**Cloud security groups.** Machines on Alibaba Cloud, Tencent Cloud, or AWS often open only port 22 by default. You need to add an inbound rule in the console for the port you published (say 8080).

**The system firewall.** `ufw` or `firewalld` on Linux can both get in the way. Here's the catch: Docker's docs state that traffic goes through the `nat` table and is diverted **before** it reaches the `INPUT`/`OUTPUT` chains ufw uses — effectively bypassing ufw. So adding a ufw rule won't manage container ports the way you'd expect. Use the cloud security group as the reliable fix.

Start with the security group — it's the one beginners miss most.

## Does the app inside only listen on 127.0.0.1? Nothing outside will ever get in

This last one is subtle.

Even with `-p 8080:80` mapped correctly, if the app inside the container listens only on `127.0.0.1`, outside traffic still won't reach it.

Because Docker sends forwarded traffic to the container's network interface (`eth0`). A service listening only on `127.0.0.1` never sees it.

Fix: make the app listen on `0.0.0.0`.

- Node: `app.listen(80, '0.0.0.0')`
- Python: `uvicorn main:app --host 0.0.0.0 --port 80`
- Nginx and most official images: already `0.0.0.0` by default, nothing to change

If you built the image or wrote the service yourself, check this one.

## Three steps, in order

Don't guess. Go from the inside out:

Container status `docker ps` steady? ↓ Port mapping `docker port` present and correct? ↓ Publish address + security group blocking from outside?

- **Status unstable** → check `docker logs`, fix the app's startup
- **No mapping** → recreate with `-p host-port:container-port`
- **Mapped to 127.0.0.1** → drop it, publish to `0.0.0.0`
- **Works locally, not externally** → check the cloud security group and system firewall
- **All above correct, still dead** → check whether the app inside listens on `0.0.0.0`

Most "container is running but won't open" cases are solved at step two.

## The takeaway

A running container and a reachable port are two different things. Between them sit status, mapping, publish address, firewall, and the app's listen address.

One rule to remember: **first `curl localhost:port` on the server to confirm the container itself responds, then `curl http://server-ip:port` from outside.** Whichever step breaks is obvious — far more useful than blind restarts.

## Resources

- [Docker docs: Port publishing and mapping](https://docs.docker.com/engine/network/port-publishing/)
- [Docker docs: docker port](https://docs.docker.com/reference/cli/docker/container/port/)
- [Docker docs: Packet filtering and firewalls](https://docs.docker.com/engine/network/packet-filtering-firewalls/)
- Related: [Docker Compose: from zero to real projects](/en/article/docker-compose-tutorial/)

Stuck somewhere else? Drop your `docker ps` output in a comment and let's look at it together.

## FAQ

### Container is Up but the port won't open — what first?

Run `docker ps` and check the `PORTS` column for something like `0.0.0.0:8080->80/tcp`. Empty means the port was never published — the most common cause. Recreate with `-p host-port:container-port`, or edit your Compose file and run `docker compose up -d`.

### What's the difference between `-p 8080:80` and `-p 80:8080`?

Left is the host port (what you type in the browser), right is the port the service listens on inside the container. Reverse them and nothing answers on the port you open. Read it outside-in: outside 8080 forwards to inside 80.

### curl works locally but not from outside — now what?

The container and mapping are fine; the path is blocked further out. On cloud servers check the security group allows the port (often only 22 is open by default), then the OS firewall. Also make sure you didn't publish to `127.0.0.1`, which only allows the host itself.

## Related

- [Docker Compose Tutorial: Container Orchestration in 5 Min](/en/article/docker-compose-tutorial/)
- [2026 Docker Registry Mirrors: Fix Slow Pulls in China](/en/article/docker-mirror-2026/)
- [Ubuntu Server Setup: 10 First Steps](/en/article/ubuntu-server-setup/)
