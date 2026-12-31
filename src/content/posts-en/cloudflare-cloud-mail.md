---
title: "Cloud Mail: Free Domain Email, No Server"
pubDatetime: "2026-06-28T00:00:00.000Z"
description: "Build a free domain email with Cloud Mail on Cloudflare. Multiple domains, unlimited addresses, Telegram push, no server needed."
author: "Xiaozha"
tags: ["Cloudflare", "Tutorial", "Free Tools"]
draft: false
ogImage: "/images/cloudflare-cloud-mail-en-real.webp"
coverAlt: "Blue storage array lights in a cloud server room"
zhSlug: "cloudflare-cloud-mail"
---

> **Bottom line**: Cloud Mail is an open-source domain email system on Cloudflare Workers — one domain gives you unlimited addresses, send/receive, and Telegram push, with no server to buy. **Who it's for**: individuals and small projects that want a professional `@yourdomain` mailbox.

| Item | Details |
|---|---|
| Platform | Cloudflare Workers + D1/KV/R2, webmail in the browser |
| Pricing | Free within Cloudflare's free tier; enough for personal use |
| License | MIT |
| Deployment | Fork the official repo and deploy to Workers, or try the hosted demo |

Want a professional `@yourdomain.com` email — but put off by buying a server and configuring a mail stack? Costly, and a pain to get right.

Here's a completely free, server-free option: **Cloud Mail**. Built on Cloudflare, it supports multiple domains, unlimited addresses, and can push new mail straight to Telegram. Can it actually work, how do you sign up, and can you bind your own domain? All in one place.

## What Exactly Is Cloud Mail?

Cloud Mail is a free email service built on Cloudflare Workers. It handles both sending and receiving through Cloudflare's global network, so you get fast, reliable mail delivery without running any infrastructure of your own.

### Key Features

| Feature | Details |
| --- | --- |
| **Completely free** | No payment required, zero cost to use |
| **No server needed** | Runs on Cloudflare Workers, no server to buy or maintain |
| **Unlimited email addresses** | Create as many mailboxes as you want under the same domain |
| **Multiple domain support** | Use several domains as your email suffix at the same time |
| **TG push** | New emails are automatically pushed to Telegram |
| **Email sending** | Supports sending mail, not just receiving it |

### Available Domain Suffixes

When registering, you can pick from the following domain suffixes:

- `@skymail.ink`
- `@snd.de5.net`
- `@sp.us.ci`
- `@wq.us.ci`
- `@eml.cc.cd`
- `@nexo.nyc.mn`
- `@022335.xyz`

## How Do You Sign Up for an Address?

### Step 1: Open the Registration Page

Open the Cloud Mail registration page and choose the domain suffix you like.

### Step 2: Fill in Your Registration Info

- **Email:** Enter the email prefix you want (e.g., `admin`, `hello`, `contact`)
- **Password:** Set a login password
- **Confirm password:** Enter the password again to confirm

### Step 3: Complete Registration

Click the "Register" button and wait for the system to create your mailbox.

![Cloud Mail webmail inbox interface](/images/cloudflare-cloud-mail-shot1.webp)

*The Cloud Mail inbox: switch between mailboxes on the left, message list on the right (source: project showcase in the official maillab/cloud-mail repo)*

## Once You're In, How Do You Use It?

### Log in to Your Mailbox

After registering, sign in to the Cloud Mail system using the email and password you set up.

### Send and Receive Mail

Once logged in, you can send and receive email through the web interface, which is clean and straightforward.

### Telegram Push

Link your Telegram account in the settings. When a new email arrives, a notification is automatically pushed to your Telegram chat window.

## Custom Domains (Advanced)

If you want to use your own domain as your email suffix (e.g., `@yourdomain.com`), you'll need to complete the following setup:

### Prerequisites

- You own a domain
- The domain is hosted on Cloudflare

### Configuration Steps

- Add an MX record in Cloudflare pointing to the Cloud Mail server
- Add an SPF record to authorize outgoing mail
- Add a DKIM record to verify email signatures
- Add your custom domain in Cloud Mail

## What Limits Should You Know About?

- **Free-tier limits:** The free plan may have traffic limits, so it's best suited to personal use or small projects.
- **Privacy and security:** When using a free service, be mindful of how sensitive your email content is.
- **Service stability:** Since it's built on Cloudflare Workers, it's generally quite stable, though it can be constrained by the free quota.
- **Backups:** For important emails, it's a good idea to export regular backups.

## Versus Self-Hosting and Paid Mail: Worth It?

| Solution | Cost | Setup Difficulty | Maintenance | Best For |
| --- | --- | --- | --- | --- |
| Cloud Mail | Free | Simple | None | Individuals and small projects |
| Self-hosted mail server | High | Complex | High | Enterprises and technically skilled users |
| Third-party paid email | Medium | Simple | Low | Enterprises and teams |

## Summary

Cloud Mail is a great free domain email solution for individuals and small projects. No server, zero cost, simple setup — plus multi-domain support and Telegram push notifications.

If you're looking for a lightweight email option, give Cloud Mail a try!

---

**Disclaimer:** This article is compiled from public tutorials. Free services may change at any time, so please refer to the latest official information.

- **Author:** [Xiaozha Blog](/about)
- **Link:** https://xiaozha.org/article/cloudflare-cloud-mail
- **License:** This article is licensed under CC BY-NC-SA 4.0. Please attribute the source when sharing.

## FAQ

### Is Cloud Mail free? Do I need a server?

Free, and no server — it runs on Cloudflare Workers with data in D1/KV and attachments in R2, all within the free tier. Free services can have usage limits, so export backups of important mail regularly.

### How do I use my own domain?

Host the domain on Cloudflare first, then follow the official docs to set up Email Routing/MX, SPF, and DKIM records and add the custom domain in Cloud Mail. To just try it, register with one of the demo suffixes.

### Versus self-hosting or paid email?

Cloud Mail is the cheapest, simplest, zero-maintenance option for individuals and small projects; teams that need deliverability guarantees should still prefer paid email or a properly maintained server.

## Related Articles

- [Build a Custom Email System on Your Domain: Complete Guide](/en/article/domain-email-system/)
- [Self-Host Temporary Email on Cloudflare Free](/en/article/cloudflare-temp-email/)
- [Free Domains in 2026: A Guide for Developers](/en/article/free-domain-2026/)

**Official repo**: [maillab/cloud-mail](https://github.com/maillab/cloud-mail) | [Deployment docs](https://docs.skymail.ink)
