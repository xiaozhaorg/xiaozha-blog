---
title: "winget Guide: Install Windows Apps by Command"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Install Windows software from the command line with winget: common commands, batch installs, automation, and winget vs Scoop."
author: "Xiaozha"
tags: ["Development Tools", "Tutorial"]
draft: false
ogImage: "/images/winget-windows-tools-en-real.webp"
coverAlt: "Close-up of densely packed chips and data cables on a green circuit board"
zhSlug: "winget-windows-tools"
---

> **Bottom line**: winget is Microsoft's official Windows package manager — install, uninstall, and upgrade software with one command, and migrate your whole app list to a new PC with `export`/`import`. **Who it's for**: Windows users who reinstall often, switch machines, or want scripted setups.

| Item | Details |
|---|---|
| Platform | Built into Windows 11; Windows 10 1709+ via App Installer |
| Price | Free, from Microsoft |
| License | MIT (microsoft/winget-cli) |
| Deployment | Built in, or install App Installer from the Microsoft Store |

macOS has Homebrew, Linux has apt — and now Windows has winget.

## Installing winget

winget ships built-in on Windows 11. On Windows 10 you need to install it manually:

- Install **App Installer** from the Microsoft Store
- Or download it from GitHub: https://github.com/microsoft/winget-cli/releases

![winget install running in PowerShell](/images/winget-windows-tools-shot1.webp)

*winget install in action (source: official repo microsoft/winget-cli demo)*

## What Are the Common Commands?

## How Do You Batch-Install a Dev Environment?

## How Do You Combine It with PowerShell?

## Which Packages Are Worth Installing?

| Software | Package ID |
| --- | --- |
| VS Code | Microsoft.VisualStudioCode |
| Chrome | Google.Chrome |
| 7-Zip | 7zip.7zip |
| Notion | Notion.Notion |
| Figma | Figma.Figma |
| Obsidian | Obsidian.Obsidian |
| Postman | Postman.Postman |

## winget or Scoop — Which to Pick?

| Aspect | winget | Scoop |
| --- | --- | --- |
| Software source | Microsoft official | Community |
| Install location | C:\Program Files | User directory |
| Permissions | Requires admin | Not required |
| Speed | Medium | Fast |

## FAQ

### How do I install winget?

Windows 11 includes it — `winget --version` in a terminal should print a version. On Windows 10, install App Installer from the Microsoft Store or grab the msixbundle from GitHub Releases; you need Windows 10 1709 or later.

### Is winget free?

Yes — it's Microsoft's official tool, open source under MIT. Whether the software you install costs money depends on each package; winget just downloads and silently installs it.

### winget or Scoop?

Use winget for regular apps (IDEs, browsers, office) — official source and export/import migration. Pick Scoop without admin rights or for portable CLI tools. They coexist fine; just don't install the same app in both.

## Resources

- [winget official docs](https://learn.microsoft.com/windows/package-manager/winget/)
- [winget-cli repo](https://github.com/microsoft/winget-cli)

## Related reading

- [20 Must-Have VS Code Extensions for 2026](/en/article/vscode-extensions-2026/)
- [22 Free Apps That Replace Paid Tools](/en/article/free-software-collection/)
- [Ubuntu Server Setup: 10 First Steps](/en/article/ubuntu-server-setup/)
