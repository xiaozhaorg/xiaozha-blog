---
title: "Still Sending Files to Your PC via Chat Apps? LocalSend Is One Tap"
pubDatetime: "2026-12-28T04:40:00.000Z"
description: "Moving photos, videos and installers from phone to computer usually means compression, a lost cable, or waiting on a cloud upload. LocalSend is the open-source AirDrop: same Wi-Fi, tap the device name, done. No account, no cloud, and it works across Windows, Mac, Android and iPhone."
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

You shoot a video on your phone and want it on your computer for editing. Send it through a chat app and it gets compressed. Plug in a cable, if you can find the cable. Upload it to a cloud drive and you wait twice, once up and once down.

LocalSend fixes exactly this. It is an open-source, cross-platform file transfer app, positioned by its makers as an open-source alternative to AirDrop. Put your phone and computer on the same Wi-Fi, open the app on both, tap the other device's name, and the file is on its way.

## Why it is good

**Every platform.** Windows, macOS, Linux, Android and iOS all have clients. iPhone to a Windows laptop, Android to a Mac — no tool-switching. The more mixed your devices, the more it saves you.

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

## Get it

- Website: [localsend.org](https://localsend.org)
- Repository: [github.com/localsend/localsend](https://github.com/localsend/localsend) (Apache-2.0)
- Download: search LocalSend in your platform's app store, or grab an installer from the Releases page

I wrote about [NectarLink](/en/article/nectarlink-phone-pc-link) before, which syncs notifications, verification codes and clipboard in one heavier package. If all you want is to move files quietly, LocalSend is the lighter tool. Installing both is fine; pick per situation.
