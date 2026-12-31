---
title: "Vikunja: Self-Hosted Tasks, a Todoist Alternative"
pubDatetime: "2026-12-31T06:05:00.000Z"
description: "Vikunja is open-source self-hosted task management: list, Kanban, Gantt and table views, reminders and CalDAV in one Docker container."
author: 小吒
tags:
  - open source
  - self-hosted
  - productivity
  - Docker
draft: false
ogImage: "/images/vikunja-self-hosted-task-manager-en-real.webp"
coverAlt: "Vikunja showing the same tasks in list, Kanban, Gantt, and table views"
zhSlug: "vikunja-self-hosted-task-manager"
---

> **Bottom line**: Vikunja is open-source, self-hosted task management — list, board, Gantt, and table views over the same tasks, a free Todoist/Trello alternative with data on your own server. **Who it's for**: individuals and small teams with a small server who don't want to pay rent on a to-do list.

| Item | Details |
|---|---|
| Platform | Web; tasks sync via CalDAV to calendar/to-do clients |
| Price | Self-hosting free, unlimited users; official hosted Personal €4/month |
| License | AGPLv3 |
| Deployment | Single Docker container, SQLite by default, port 3456 |

To-do apps are prime subscription bait: the free tier caps your projects, reminders cost extra, board view costs extra — and once your whole work and life are inside, renewing becomes a fixed yearly expense. Not to mention your entire plan — what you're doing, where it's stuck, when it's due — sitting on someone else's server.

Vikunja is an open-source (AGPLv3), self-hosted to-do and project manager with a blunt tagline: "the task manager you actually own." It aims to replace both Todoist's lists and Trello's boards, the self-hosted edition has no user limit, and the project states plainly that self-hosting stays free.

![Vikunja task overview](/images/vikunja-self-hosted-task-manager-shot1.webp)

*Vikunja task overview (source: official site vikunja.io)*

## What's good about it

The core idea is **one set of tasks, four ways to look at them**: the classic list view for quick capture and checking off; a Kanban board for dragging tasks through columns like To Do / Doing / Done; a Gantt chart that lays tasks out by start and end date for planning; and a table view that spreads every attribute out for scanning. Switching views never means migrating data, because it's the same tasks underneath.

The tasks themselves have everything you'd expect: due dates, reminders, repeating tasks, subtasks, labels, priorities, attachments, assignees, and relations between tasks — say, A is blocked by B, even across different projects. Projects can nest into subprojects, be shared with a user or a whole team, or be shared by link so someone can view or edit without creating an account. Saved filters let you keep combinations like "due this week and marked important" one click away.

Two details stand out. First, **Quick Add Magic**: mention a date, label, or assignee right in the task title as you type, and Vikunja parses it into the proper field — no opening the task afterwards to fill things in. Second, **CalDAV**: tasks sync into the calendar and to-do clients you already use, so there's no need for a dedicated phone app. Moving over is covered too, with official importers for Todoist, Trello, and Microsoft To-Do.

## Installing it

The official Docker image is a single container, defaulting to SQLite, which is plenty for an individual or a small team:

```bash
mkdir $PWD/files $PWD/db
chown 1000 $PWD/files $PWD/db
docker run -p 3456:3456 \
  -e VIKUNJA_SERVICE_PUBLICURL=http://localhost:3456/ \
  -v $PWD/files:/app/vikunja/files \
  -v $PWD/db:/db \
  vikunja/vikunja
```

Two gotchas worth knowing up front. First, `VIKUNJA_SERVICE_PUBLICURL` must be the exact address you'll open it at — scheme, host, and port included — or the frontend's API calls break; the official docs stress this repeatedly. Second, the container runs as UID 1000, so wrong permissions on the mounted folders will stop it starting, hence the `chown 1000` above. For real use, put it behind a reverse proxy with HTTPS and include both the `files` and `db` folders in your backups — losing task data hurts more than downtime.

It pairs nicely with [Memos](/en/article/memos-self-hosted-notes), covered here earlier: Memos captures what you thought of, Vikunja tracks what you have to do and how far it's gotten. One for ideas, one for execution.

## Limits, and who should skip it

- **No mature native mobile experience**: you'll mostly use the web UI and CalDAV clients. If you lean heavily on phone-app push reminders and offline capture, commercial tools are still smoother today
- **It only does task management**: no docs, wiki, or databases in the Notion style. If you want an all-in-one workspace it'll feel sparse — but that focus is exactly why it stays light
- **Self-hosting means you run it**: upgrades, backups, HTTPS, and uptime are on you. There's an official hosted version too (Personal at €4/month) if you'd rather skip the server work
- **Close open registration**: if your instance faces the internet, disable sign-ups after creating your own account — don't leave the door open for strangers

In short: if you already have a small server and don't want to pay rent on your to-do list every year, Vikunja is the most complete open-source answer right now — lists, boards, and Gantt charts in one place, with the data entirely yours.

Website: https://vikunja.io
Repository: https://github.com/go-vikunja/vikunja

## FAQ

### Is Vikunja free?

Self-hosting is completely free — the project says it will stay free with no user limits. If you'd rather not run a server, the official hosted Personal plan is €4/month.

### How do I install Vikunja?

One Docker container with SQLite by default, on port 3456. Set `VIKUNJA_SERVICE_PUBLICURL` to the address you actually open, give the mounted folders to UID 1000, and put HTTPS in front for real use.

### Can I migrate from Todoist or Trello?

Yes — there are official importers for Todoist, Trello, and Microsoft To-Do. Day to day, CalDAV syncs tasks into your existing calendar client, so no dedicated app is required.

## Related reading

- [Memos: A Self-Hosted Timeline for Quick Notes](/en/article/memos-self-hosted-notes/)
- [Karakeep Self-Hosted Bookmarks With AI Tagging](/en/article/karakeep-bookmarks/)
- [Actual Budget: Keep Your Budget on Your Devices](/en/article/actual-budget-local-first/)
