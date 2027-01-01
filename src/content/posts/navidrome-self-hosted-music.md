---
title: "Navidrome 自托管音乐库：自己的 Spotify"
pubDatetime: "2027-01-01T13:55:00.000Z"
description: "Navidrome 开源免费自托管音乐服务器，网页和手机 App 随时听自己的曲库，支持实时转码与多用户。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 影音娱乐
  - 音乐
draft: false
ogImage: "/images/navidrome-self-hosted-music-real.webp"
coverAlt: "Navidrome 自托管音乐库的示意图"
enSlug: "navidrome-self-hosted-music"
---

> **一句话结论**：Navidrome 是开源免费的自托管音乐服务器，把你硬盘里的歌变成一个随时能听的私人流媒体，网页和手机 App 都能播。**适合谁**：攒了一堆本地音乐文件、受够了各平台版权下架和会员涨价，想把曲库握在自己手里的人。

| 项目 | 内容 |
|---|---|
| 平台 | Linux / macOS / Windows 服务器，含树莓派（官方提供二进制与 Docker 镜像） |
| 价格 | 免费开源，无付费版 |
| 开源协议 | GPL-3.0 |
| 部署方式 | Docker Compose（默认端口 4533），或单二进制 |

流媒体音乐最大的问题不是贵，是不属于你：昨天还在收藏里的歌，今天因为版权到期就灰了；换个平台，歌单和听歌记录全部清零。如果你本来就有一批本地文件——早年抓的 CD、买的数字专辑、FLAC 收藏——它们躺在 NAS 里吃灰其实挺可惜。Navidrome 做的事很简单：扫描你的音乐文件夹，生成一个带封面、歌单、收藏、播放记录的音乐站，你在任何设备打开浏览器或 App 就能听，官方自己的说法就是「你的私人 Spotify」。

![Navidrome 网页播放器界面](/images/navidrome-self-hosted-music-shot1.webp)

*图：Navidrome 网页端播放界面（来源：Navidrome 官方仓库截图）*

## 好用在哪

**轻到离谱。** 它用 Go 写成，单二进制自带数据库，官方说在树莓派这类资源受限的设备上也能跑得很好。家里 NAS、闲置小主机、便宜的云服务器都够用，不需要为听歌再养一台大机器。

**大曲库不怵。** 官方称测试过约 90 万首歌的曲库（三分之二 FLAC、三分之一 MP3）。它读文件里的元数据来组织专辑、艺人，合辑（Various Artists）和多碟套装都有专门处理，文件扔进目录后会自动监控变化、导入新歌，不用手动点扫描。

**手机端生态现成。** Navidrome 兼容 OpenSubsonic API，这是自托管音乐圈的事实标准，意味着 iOS 和 Android 上有一大批现成的第三方客户端能直接连，不用等官方出 App。每个用户有自己的播放次数、歌单和收藏，家人共用一台服务器也不会互相污染记录。最近官方还加了多曲库支持，音乐和有声书、自己和家人的库可以分开并单独设权限。

**转码省流量。** 在外面用移动网络听 FLAC 太费流量时，它可以边播边转码成低码率（支持 Opus），转码策略能按用户、按播放器分别设置。回家连上 Wi-Fi，又能听原文件。

## 安装上手

官方推荐 Docker Compose，新建 `docker-compose.yml`：

```yaml
services:
  navidrome:
    image: navidrome/navidrome:latest
    user: 1000:1000 # 改成你自己的 UID:GID
    ports:
      - "4533:4533"
    restart: unless-stopped
    volumes:
      - "/path/to/data:/data"
      - "/path/to/your/music/folder:/music:ro"
```

`docker compose up -d` 后打开 `http://服务器IP:4533`，创建管理员账号，等它扫完曲库就能听了。两个最常见的坑官方文档专门提醒过：一是 `/data` 目录要对容器用户可写，否则数据库建不起来、容器直接退出；二是音乐目录要可读，否则界面能开但曲库是空的。注意官方镜像不认 `PUID/PGID` 这类变量，权限就靠 `user` 这一行对齐。想在外网听，建议在前面套反向代理上 HTTPS，或者走 Tailscale 这类组网，不要把 4533 端口裸奔到公网。

## 边界和不适合谁

- **它不提供音乐**：Navidrome 只是播放你已有的文件，没有曲库、没有推荐算法帮你发现新歌。手里没有本地音乐的人，装它等于装了个空壳
- **元数据决定体验**：专辑封面、艺人、曲序都来自文件标签，标签一团糟的曲库扫出来也会一团糟，整理标签是绕不过的前期工作
- **歌词靠文件**：支持 .lrc 等外挂歌词文件和内嵌歌词，但不会自动帮你去网上抓，缺歌词就得自己补
- **自托管的常规代价**：备份、升级、磁盘空间都归你管，数据目录记得纳入备份

一句话总结：有本地曲库的人，Navidrome 是目前最省心的自托管听歌方案——免费、轻量、客户端生态成熟，装好之后你的歌再也不会被下架。

官网：https://www.navidrome.org
仓库：https://github.com/navidrome/navidrome

## 常见问题

### Navidrome 免费吗？

免费且开源（GPL-3.0），没有付费版和功能阉割。成本只有放音乐文件的硬盘和一台能跑它的设备，树莓派级别的硬件就够。

### Navidrome 怎么安装？

推荐 Docker Compose：用官方镜像 navidrome/navidrome，映射 4533 端口，把数据目录和音乐目录挂进去，`user` 对齐你自己的 UID:GID。启动后浏览器打开 4533 端口创建管理员账号即可。也可以下载官方二进制在 Linux、macOS、Windows 上直接运行。

### Navidrome 有中文吗？手机上怎么听？

网页界面支持多语言翻译（社区维护，含中文）。手机端没有官方 App，但它兼容 OpenSubsonic API，iOS 和 Android 上都有现成的第三方客户端，填上服务器地址和账号就能连，支持离线缓存的客户端也不少。

## 相关推荐

- [Jellyfin 影音库指南：Plex 免费平替](/article/jellyfin-media-server/)
- [Immich 自建相册：Google Photos 免费平替](/article/immich-photo-backup/)
- [Syncthing 文件同步：不用网盘自动对齐](/article/syncthing-file-sync/)
