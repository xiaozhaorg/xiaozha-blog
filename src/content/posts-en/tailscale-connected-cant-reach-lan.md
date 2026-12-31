---
title: "Tailscale Connected but LAN Unreachable? Fix It"
pubDatetime: "2026-12-06T00:00:00.000Z"
description: "Tailscale shows connected but your home NAS won't ping? Why it happens and three ways to bring LAN devices in."
author: "Xiaozha"
tags: ["Tailscale", "Tutorial", "Self-Hosted"]
draft: false
ogImage: "/images/tailscale-connected-cant-reach-lan-en-real.webp"
coverAlt: "Two devices linked in a virtual network, with a wall between them and a NAS and printer on the LAN behind it"
zhSlug: "tailscale-connected-cant-reach-lan"
---

> **Bottom line**: A green Tailscale light only means devices with the client can reach each other; reaching a NAS or printer without the client takes a subnet router on an always-on machine at home. **Who it's for**: anyone who connects to Tailscale away from home but still can't ping devices on their home LAN.

| Item | Details |
| --- | --- |
| Platform | Windows / macOS / Linux / iOS / Android, and more |
| Price | Free Personal plan; paid plans on the official site |
| License | Client BSD-3-Clause; coordination server is closed source |
| Deployment | Official client plus an account; subnet routing needs one always-on device at home |

"Tailscale says connected. Why can't I reach my NAS at home?"

The machine is listed as online, the light is green. You type `192.168.1.100`, wait, and it times out.

You try another IP. Nothing. You restart the client, log in again, even reinstall it — the light stays green, and not a single LAN device answers.

Stop blaming the client. Nothing is broken. You're just reaching for the device the wrong way.

This guide explains why a connected client still can't see your LAN, and how to bring those devices into your Tailscale network.

## What does Tailscale actually connect?

This is the root of the whole problem.

What Tailscale does is pull **the devices that have it installed** into one virtual network, and give each one a `100.x.y.z` address. Your phone, laptop, and home mini PC — as long as they're all installed and signed into the same account — can reach each other at those `100.x` addresses.

Notice the key phrase: **devices that have the client installed**.

Your home NAS, printer, camera, and old router usually can't run Tailscale. They're not in that virtual network and don't have a `100.x` address.

So when you type `192.168.1.100` from outside, that request has nowhere to go. Tailscale knows `100.x`, not your home subnet.

In short: **green means you joined the Tailscale group. It does not mean you can walk into the LAN behind it.**

To reach a device without a client, someone has to guide the way. That someone is a **subnet router**.

## Why can't you reach the LAN even when connected?

Before touching subnet routing, clear these quick traps. Often the problem isn't routing at all.

**One: you're using the wrong address.**

If both devices run Tailscale, don't use `192.168.x.x` — use the other device's `100.x` address. Open that device in the client, copy its Tailscale IP, and connect to that.

```bash
tailscale status
```

This lists every device you can access and its `100.x` address.

**Two: you're using an exit node, which blocks local LAN access.**

The official docs call this out: when you use an exit node, the local LAN is untrusted by default and you can't reach private LAN IPs.

Two fixes, pick one:

```bash
tailscale up --exit-node-allow-lan-access=true
```

Or flip the **Exit Node LAN access** option in the client.

Only enable LAN access on networks you trust. Your home is fine. Public Wi-Fi at a coffee shop is not.

**Three: the other device is offline or its key expired.**

If it shows as offline in the client, check whether it's powered off or asleep. Then check the Machines page in the admin console for an expired key. Re-authenticate if needed.

**Four: a firewall is blocking it.**

Check both the local firewall and the network firewall on the other machine. Temporarily disable it to test — if the connection works, it's a rule problem, so add an allow rule.

## What is a subnet router, and how do you set one up?

If you've ruled all that out and you're genuinely reaching a NAS or printer that can't run Tailscale, you need a subnet router.

The idea is simple: pick one home device that *can* run Tailscale — a mini PC, a Raspberry Pi, any always-on Linux box — and make it the gateway. When someone outside asks for a LAN IP, the traffic lands on this machine first, which then forwards it to the device on the LAN.

It's the guide who leads Tailscale peers to devices that have no Tailscale address of their own.

### Step A: enable IP forwarding (Linux)

To forward traffic, the machine needs IP forwarding turned on at the system level.

On systems with a `/etc/sysctl.d` directory:

```bash
echo 'net.ipv4.ip_forward = 1' | sudo tee -a /etc/sysctl.d/99-tailscale.conf
echo 'net.ipv6.conf.all.forwarding = 1' | sudo tee -a /etc/sysctl.d/99-tailscale.conf
sudo sysctl -p /etc/sysctl.d/99-tailscale.conf
```

On older systems without that directory:

```bash
echo 'net.ipv4.ip_forward = 1' | sudo tee -a /etc/sysctl.conf
echo 'net.ipv6.conf.all.forwarding = 1' | sudo tee -a /etc/sysctl.conf
sudo sysctl -p /etc/sysctl.conf
```

If you use `firewalld`, the docs note a known issue where you also need to allow masquerading:

```bash
firewall-cmd --permanent --add-masquerade
```

### Step B: advertise the subnet you want to share

Tell Tailscale which subnet this machine can reach. Say your home LAN is `192.168.1.0/24`:

```bash
sudo tailscale set --advertise-routes=192.168.1.0/24
```

Use CIDR notation. If you don't know your subnet, check your router's admin page or run `ip route`. Separate multiple subnets with commas.

### Step C: approve the route in the admin console

This is the step everyone misses. Running the command isn't enough — you have to approve the route in the admin console.

Open the [Machines page](https://console.tailscale.com/admin/machines) and find that machine. It will now carry a **Subnets** badge. Open it, check the subnet you advertised under **Subnets**, and click **Save**.

Skip this and everything above did nothing.

### Step D: confirm access permissions

Once the subnet router is in, your account still needs permission to reach that subnet. Check the policy in [Access controls](https://console.tailscale.com/admin/acls) and make sure `192.168.1.0/24` is allowed.

## Still stuck? Check these three things

**One: did the route actually take effect?**

On the device you're connecting from, run:

```bash
tailscale status
tailscale ping 100.x.y.z
```

`tailscale ping` tells you whether the connection is direct to the peer (direct) or through a relay (relay). Add `--verbose` for more detail.

**Two: exit node plus local LAN again.**

Back to that switch: `--exit-node-allow-lan-access=true`. Exit node on and this off means the LAN stays unreachable.

**Three: SNAT disabled on a Linux subnet router.**

By default Tailscale applies SNAT to traffic through a subnet router. If you manually set `--snat-subnet-routes=false`, the far device receives your request but doesn't know how to route the reply back — it looks like "connects but no response."

That flag only works on Linux. Unless you know exactly why you're disabling it, leave it alone.

## When not to bother with a subnet router?

If it's just one or two devices and they *can* run Tailscale — say a single home computer — install the client and use its `100.x` address. That's the simplest path: end-to-end encryption, low latency, no IP forwarding to configure.

A subnet router is for a pile of devices that can't run the client: NAS, printers, cameras, old hardware, a whole office network. Setting one up just to reach a computer that could run Tailscale is taking the long way round.

One more thing: devices behind a subnet router don't count toward your plan's device limit, but they are fully connected to your tailnet. Advertise only the subnet you actually need — don't expose a whole large range for convenience.

## Bottom line

"Connected" only means you joined the Tailscale network. It doesn't mean you can step into the LAN behind it.

To reach a device running the client, use its `100.x` address. To reach a NAS or printer without a client, set up a subnet router: enable IP forwarding, advertise the subnet, approve it in the console. Three steps and you're through.

Keep the order. Rule out cheap problems like exit nodes and wrong addresses before touching subnet routing.

## References

- [Tailscale docs: Subnet routers](https://tailscale.com/docs/features/subnet-routers)
- [Tailscale docs: Can't connect to local area network](https://tailscale.com/docs/reference/troubleshooting/connectivity/connect-lan-failure)
- [Tailscale docs: Can't connect to other tailnet devices](https://tailscale.com/docs/reference/troubleshooting/connectivity/connect-device-failure)
- Related: [Tailscale vs Cloudflare Tunnel: which remote access should you choose?](/en/article/tailscale-vs-cloudflare-tunnel/)

## FAQ

### How do I set up a subnet router?

Pick an always-on Linux machine at home with Tailscale installed, enable IP forwarding, then advertise the subnet with `tailscale set --advertise-routes=192.168.1.0/24`. Finally approve the route in the admin console under Machines — all three steps are required.

### Is Tailscale free?

Personal use has a free plan, and features like subnet routing work on it. Teams and advanced permissions are paid; check the official pricing page for current limits and prices.

### Does every device need the Tailscale client?

Devices that can run the client should — reaching them by their `100.x` address is the simplest path. A NAS, printer, or camera that can't run it doesn't need to; the subnet router carries traffic to them.

## Related reading

- [Tailscale vs Cloudflare Tunnel: Which to Choose](/en/article/tailscale-vs-cloudflare-tunnel/)
- [Cloudflare Tunnel: Expose Your NAS, No Public IP](/en/article/cloudflare-tunnel/)
- [RustDesk: Free Remote Desktop You Can Self-Host](/en/article/rustdesk-self-hosted-remote-desktop/)
