---
title: "Actual Budget: Keep Your Budget on Your Devices"
pubDatetime: "2026-12-30T13:55:00.000Z"
description: "Actual Budget is free, open-source envelope budgeting: data stays on your devices, works offline, syncs via your own server. No subscription."
author: 小吒
tags:
  - open source
  - self-hosted
  - productivity
  - budgeting
draft: false
ogImage: "/images/actual-budget-local-first-en-real.webp"
coverAlt: "Actual Budget dividing monthly income into budget envelopes, with data staying on your own devices"
zhSlug: "actual-budget-local-first"
---

> **Bottom line**: Actual Budget is a free, open-source envelope-budgeting app — your budget lives on your own devices, works offline, and needs no account or subscription. **Who it's for**: anyone who wants to budget seriously without handing their transaction history to a cloud service.

| Item | Details |
|---|---|
| Platforms | Windows / macOS / Linux desktop; web app on phones |
| Price | Free and open source (optional PikaPods hosting for a small monthly fee) |
| License | MIT |
| Deployment | Install the desktop app, or self-host the Docker sync server |

Budgeting has an awkward bargain at its core: to find out where your money goes, you first hand your entire transaction history to some company's cloud — and pay a monthly subscription for the privilege, with your own history held hostage if you stop. Financial data is about the last thing you should casually outsource.

Actual Budget takes the opposite route. It's a free, open-source budgeting app with no account to create and no subscription to pay: your budget lives on your own devices and works offline. The project says over 140,000 people use it, and the community ships a new release every month.

![Actual Budget main budget view](/images/actual-budget-local-first-shot1.webp)

*Actual Budget's main budget view: money assigned to category envelopes month by month (source: official site, actualbudget.org)*

## The difference: envelope budgeting

Most finance apps are rear-view mirrors — spend, record, sigh at the month-end report. Actual uses envelope budgeting: you take only the money **already in your accounts** and divide it between categories — rent, groceries, transport, savings — so every unit has a job. Whatever an envelope doesn't spend rolls over to next month. Overspend one category and you move money from another, and that act of moving is the decision, made now instead of discovered later.

The method isn't new — it's what YNAB charges a subscription for. Actual implements the same approach as free open source, with built-in importers for migrating from YNAB so switchers don't start from zero. If you'd rather plan against expected income, there's a tracking budget mode too.

Day to day, you can add transactions by hand or import bank files (CSV, QIF, OFX, QFX and CAMT are all supported), rules rename payees and categorize automatically, splits and transfers edit in the same table, and every change can be undone. Net worth and cash flow reports come ready-made, custom reports and dashboards are buildable, and schedules show upcoming bills and income before they land.

## Two ways to run it: single device first, sync later

Actual has a client and a server, and it's worth deciding which you need:

- **Desktop app, one device**: Windows, macOS and Linux builds install and just work, with the budget stored on that one computer. The fastest way to test whether the method fits you
- **Your own sync server**: phone access, multi-device sync, bank sync and the API all need a server. The official Docker image starts with one command:

```bash
docker run --pull=always --restart=unless-stopped -d \
  -p 5006:5006 -v /your/data/path:/data \
  --name my_actual_budget actualbudget/actual-server:latest
```

Then open `http://your-server-ip:5006` in a browser; on your phone, adding the page to the home screen gives you an installable web app that works offline. Sync can use end-to-end encryption, so even your own server can't read the budget. If you'd rather not run a server at all, the project recommends PikaPods hosting for a small monthly fee, no command line involved.

One warning: there's a browser-only version that stores data in your browser, and the project itself says not to use it long-term — clear your browser data once and the budget is gone. For the long run, use the desktop app or a real server.

## Limits, and who should skip it

- **Bank sync depends on where you live**: supported providers cover North America, Europe and a few other regions. If your bank isn't covered, you're on manual entry plus file import — know that before you start
- **No polished native phone app**: mobile means the web app on your home screen. Usable, but not as smooth as a native app; if you only ever budget on your phone, you may feel the difference
- **Envelope budgeting asks something of you**: you assign money up front and actively move it when plans change. If you just want a month-end spending chart, this is overkill — a plain expense tracker is less work
- **Your data, your backups**: the server's `/data` directory belongs in your backup plan, and a forgotten end-to-end encryption password is unrecoverable by anyone

It pairs well with [Wallos](/en/article/wallos-subscription-tracker), covered here earlier: Wallos watches which subscriptions quietly charge you, Actual decides how this month's money gets divided. One tracks the leaks, the other runs the whole budget.

In short: if you want to budget seriously without handing your financial data and a monthly fee to a cloud service, Actual Budget is the most complete open-source answer going. Try the desktop app for a week; if envelope budgeting clicks, add the sync server.

Website: https://actualbudget.org
Repository: https://github.com/actualbudget/actual

## FAQ

### Is Actual Budget free? Is it a YNAB alternative?

Yes — free and open source, no subscription. It uses the same envelope-budgeting method as YNAB and even ships a YNAB import tool, so existing users can migrate their budget instead of starting over.

### How do I install Actual Budget?

For a single computer, just install the Windows/macOS/Linux desktop app. For phone entry and multi-device sync, run the official Docker sync server (port 5006 by default) and add the web app to your phone's home screen; if you'd rather not touch a command line, the project recommends PikaPods hosting.

### Where does my data live, and does it work offline?

On your own devices, and yes, it works offline. With a self-hosted sync server you can enable end-to-end encryption so even the server can't read your budget. The trade-off: backups are on you, and a forgotten encryption password is unrecoverable.

## Related reading

- [Wallos: Self-Hosted Subscription Tracking](/en/article/wallos-subscription-tracker/)
- [22 Self-Hosted Open Source Apps Worth Running](/en/article/self-host-apps/)
- [Paperless-ngx: Scan It In, Search It Later](/en/article/paperless-ngx-documents/)
