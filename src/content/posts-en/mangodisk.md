---
title: "MangoDisk: See What Is Eating Your C Drive"
pubDatetime: "2026-12-08T04:00:00.000Z"
description: "MangoDisk maps disk usage as a treemap and lists caches, large files and duplicates before you delete anything. Free, no ads."
author: "Xiaozha"
tags: ["Tool", "Open Source", "Productivity"]
draft: false
ogImage: "/images/mangodisk-en-real.webp"
coverAlt: "MangoDisk analysis view showing disk usage as a treemap"
zhSlug: "mangodisk"
---

> **Bottom line**: MangoDisk draws your disk usage as a treemap so you see who's eating the space first, then cleans by category and tells you how much you'll free before deleting — free and ad-free. **Who it's for**: Anyone with a full drive who doesn't trust cleaners to delete blindly.

| Item | Details |
|---|---|
| Platform | macOS / Windows / Linux (Linux CLI builds from source) |
| Price | Core features free for personal and commercial use; hosted AI explanations need supporter status |
| License | GPL-3.0 |
| Install | Desktop app from the site/Releases; macOS CLI via Homebrew |

Your C drive has been red for two weeks.

Windows pops up "not enough space" for an update. You want to clean, but you don't dare delete blindly — work files are mixed in, and a wrong click means they're gone. You open File Explorer and start clicking through folders, without any idea which one is the actual culprit.

Then you install a cleaner and get more conflicted: it says it can free 20 GB, but you have no idea what those 20 GB *are*.

**MangoDisk** flips the order: it shows you where the space went first, then talks about cleaning. macOS, Windows, and Linux; GPL-3.0; free and ad-free; core features free for personal and commercial use. Here's how it finds space and what it can remove, per the README.

## See First: Who's Eating the Space?

It renders disk usage as a **treemap** and a **sunburst chart**, lets you set folder depth, and drills down into the largest folders and files. You can see at a glance which directory is the hog.

More useful is **scan history comparison**: turn it on and MangoDisk compares two scans of the same drive or folder, showing what grew and what shrank. Scan again after cleaning and see exactly how much you freed. That's a far better measure of "did this actually help" than a bare number.

![MangoDisk overview with device status and cleanable space](/images/mangodisk-shot1.webp)

*MangoDisk overview: see who is eating the space first (source: official repo)*

## Then Act: It Sorts Things Into Categories

Once you know where the bulk is, cleanup goes by category, with a review step for each:

- ✅ **Deep cleanup:** system and user caches, app caches and logs, browser data (Chrome/Edge/Firefox/Brave/Arc/Opera), developer tool and Xcode caches, Docker build caches
- ✅ **Build artifacts:** regenerable dependencies and build directories from Node.js, Rust, Gradle, Swift, Python, .NET, Godot, CMake projects
- ✅ **AI tools and models:** caches and old logs from ChatGPT, Codex, Claude; how much space local models in Ollama, LM Studio, Hugging Face, and ComfyUI use — pick which to remove
- ✅ **Large files:** from old installers to videos and archives, without digging through folders
- ✅ **Duplicates:** compared by *content*, so different filenames still surface identical copies, with at least one kept per group
- ✅ **Privacy cleanup:** browsing and search history, cookies, recent items, clipboard contents
- ✅ **App uninstall:** removes apps along with caches, settings, and leftovers, with extra care around locations that might hold personal files

Each item also has an **AI explanation** — if you're unsure what something does or what deleting it affects, ask for a plain-language explanation based on its description and scan results. It covers Deep Cleanup, Privacy Cleanup, Startup Items, System Optimization, and System Maintenance.

The project's own word for itself is **safety-first**: recommended items can be previewed or reviewed one by one, the space you'll free is shown before you clean, and deleted models will need re-downloading — the README says so outright.

![MangoDisk disk space analysis view](/images/mangodisk-shot2.webp)

*Disk space analysis view (source: official repo)*

## No GUI? Use the CLI

The CLI shares the same cleanup engine as the desktop app. On macOS, install with Homebrew:

```
brew install harry0703/tap/mangodisk-cli
```

Useful commands:

```
mangodisk clean                          # read-only scan, changes nothing
mangodisk clean --apply                  # apply the same smart recommendations as the desktop app
mangodisk clean --apply --selection all --dry-run   # preview everything selectable, delete nothing
mangodisk clean --format json --no-progress        # machine-readable output
```

**Read-only by default** is the design worth calling out here — `mangodisk clean` just scans; deleting requires an explicit `--apply`, and non-interactive runs need `--yes`. If you want to automate cleanup without a script nuking something by accident, that default is reassuring.

Linux has no prebuilt standalone CLI yet; you'll need to build from source.

## The Limits

- **It cleans regenerable data.** Caches, build artifacts, and models are all removable, but models need re-downloading — the README flags this.
- **Linux is the weakest of the three.** The desktop app runs, but there's no prebuilt CLI package.
- **AI explanations rely on hosted AI.** Core features are free; using its hosted AI for explanations takes a supporter tier.
- **It isn't a Windows system-file deep cleaner.** It targets regenerable caches and app leftovers, not disk defrag or system repair.

## Resources

- Repository: https://github.com/harry0703/MangoDisk
- Website: https://mangodisk.app/
- Chinese README: https://github.com/harry0703/MangoDisk/blob/main/README.zh-CN.md
- Releases: https://github.com/harry0703/MangoDisk/releases

Data from the official README, checked 2026-12-08. GPL-3.0 — core features free for personal and commercial use.

Run `mangodisk clean` first for a read-only scan and compare its number with your guess. The bigger the gap, the more you needed this.

## FAQ

### Is MangoDisk free?

Core features are free and ad-free for personal and commercial use (GPL-3.0). Only the hosted AI explanations require supporter status; scanning and cleaning work regardless.

### How do I install MangoDisk?

Download the desktop app for your OS from the official site or GitHub Releases; on macOS the CLI is `brew install harry0703/tap/mangodisk-cli`. Linux has no prebuilt CLI — build from source.

### Does MangoDisk support Chinese?

The project ships a Chinese README; check the official site for current UI language support. Either way, every category shows its list and reclaimable space before you delete, and you can start with a read-only scan.

## Related

- [22 Free Apps That Replace Paid Tools](/en/article/free-software-collection/)
- [22 Self-Hosted Open Source Apps Worth Running](/en/article/self-host-apps/)
- [Stirling PDF: A Self-Hosted PDF Toolbox](/en/article/stirling-pdf-toolbox/)
