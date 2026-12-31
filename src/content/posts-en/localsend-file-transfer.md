---
title: "LocalSend: Send Files Between Phone and PC in One Tap"
pubDatetime: "2026-12-28T04:40:00.000Z"
description: "LocalSend is the open-source AirDrop alternative: same Wi-Fi, tap the device, done. No account, no cloud, all platforms."
author: 小吒
tags:
  - open source
  - file transfer
  - productivity
  - local network
draft: false
ogImage: "/images/localsend-file-transfer-en-real.webp"
coverAlt: "LocalSend transferring files between phone and computer"
zhSlug: "localsend-file-transfer"
---

> **In one line**: a free, open-source way to send files between phone and computer on the same Wi-Fi — tap the device name and it goes, no account, no cloud, no compression. **Who it's for**: anyone moving photos and videos between phone and computer, especially in mixed Apple/Android households.

| Item | Details |
|---|---|
| Platforms | Windows / macOS / Linux / Android / iOS |
| Price | Free and open source |
| License | Apache-2.0 |
| Install | App store or package manager on each platform; no server needed |

You shoot a video on your phone and want it on your computer for editing. Send it through a chat app and it gets compressed. Plug in a cable, if you can find the cable. Upload it to a cloud drive and you wait twice, once up and once down.

LocalSend fixes exactly this. It is an open-source, cross-platform file transfer app, positioned by its makers as an open-source alternative to AirDrop. Put your phone and computer on the same Wi-Fi, open the app on both, tap the other device's name, and the file is on its way.

![LocalSend desktop interface with nearby devices](/images/localsend-file-transfer-shot1.webp)
*LocalSend on desktop. Source: official website*

## Why it is good

**Every platform.** Windows, macOS, Linux, Android and iOS all have clients. iPhone to a Windows laptop, Android to a Mac — no tool-switching. The more mixed your devices, the more it saves you.

![LocalSend mobile interface](/images/localsend-file-transfer-shot2.webp)
*LocalSend on mobile. Source: official website*

**No account, no cloud.** There is no sign-up and no server. Files stay inside your local network, sent over HTTPS with a certificate generated on each device on the fly. For ID photos or contract scans, you do not have to wonder whose server they passed through.

**Original files, any size.** Chat apps compress your photos; LocalSend sends the original. Whole folders work too, with the directory structure preserved. You can also send a piece of text or a link directly, which is handy for verification codes and URLs.

**Speed is your Wi-Fi.** Transfers go straight across the local network instead of out to the internet and back. On a decent router, a multi-gigabyte video takes a moment, far less than uploading to a cloud drive and downloading it again.

## Two things to get right when installing

First, **install from an app store or package manager**. LocalSend has no built-in auto-update, and the project recommends store or package-manager installs so you do not end up on an ancient version. Winget on Windows, the App Store on Mac and iPhone, Play Store or F-Droid on Android, Flathub on Linux. Manual installers for every platform are also on the GitHub Releases page.

Second, **allow it through the firewall on first launch**. Device discovery needs port 53317 (TCP and UDP) open on your local network. Click "deny" and the two devices simply never see each other, which is where most "it doesn't work" reports come from. On Linux with ufw, `sudo ufw allow 53317` does it.

There are minimum system versions too: Windows 10, macOS 11, iOS 13 and Android 7.0 or newer. Older devices can still run older releases; the repository documents which version is the last one for each legacy system.

## Its limits are clear

LocalSend only works **on the same local network**. Away from home, on mobile data, or on different Wi-Fi networks, it cannot transfer anything. That is the price of no cloud and no account, and what you get in return is speed and privacy.

So split the jobs: at home with devices in reach, LocalSend for instant transfers; sharing with other people, sending over distance, or long-term storage still belongs in a cloud drive. The two do not compete.

One more caveat: office and campus networks often enable client isolation, so devices cannot see each other at all. LocalSend cannot help there. Try a different network instead of fighting it.

## Who it is for

- Anyone constantly moving photos, videos and documents between phone and computer
- Mixed Apple/Android households that AirDrop does not cover
- People who would rather not route private files through someone else's cloud

If you only send the occasional photo and everything you own is Apple, AirDrop is already enough.

## FAQ

### Is LocalSend free? How do I install it?
Yes, fully free and open source (Apache-2.0). Install it from your platform's app store or package manager — Winget on Windows, Play Store or F-Droid on Android. It has no built-in auto-update, so store installs age better.

### Can it transfer over different networks?
No, it only works on the same local network — that is the price of no cloud and no account. For sending over distance or long-term storage, a cloud drive is still the tool; the two complement each other.

### Why can't my devices see each other?
Check the firewall first: allow LocalSend through on first launch, opening port 53317 (TCP and UDP). Office and campus networks with client isolation also hide devices from each other — try a different network.

## Get it

- Website: [localsend.org](https://localsend.org)
- Repository: [github.com/localsend/localsend](https://github.com/localsend/localsend) (Apache-2.0)
- Download: search LocalSend in your platform's app store, or grab an installer from the Releases page

I wrote about [NectarLink](/en/article/nectarlink-phone-pc-link) before, which syncs notifications, verification codes and clipboard in one heavier package. If all you want is to move files quietly, LocalSend is the lighter tool. Installing both is fine; pick per situation.

## Related

- [Syncthing: Sync Folders Without a Cloud Drive](/en/article/syncthing-file-sync/)
- [NectarLink: Phone Notifications and Files on Your PC](/en/article/nectarlink-phone-pc-link/)
- [OpenList: Unify 45 Cloud Drives in One Page](/en/article/openlist-multi-drive-hub/)
