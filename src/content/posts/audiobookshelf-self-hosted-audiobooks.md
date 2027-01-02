---
title: "Audiobookshelf 自托管有声书：进度多端同步"
pubDatetime: "2027-01-02T01:45:00.000Z"
description: "Audiobookshelf 开源免费自托管有声书与播客服务器，手机电脑进度同步、支持离线下载和多用户，Docker 一键部署。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 影音娱乐
  - 有声书
draft: false
ogImage: "/images/audiobookshelf-self-hosted-audiobooks-real.webp"
coverAlt: "Audiobookshelf 自托管有声书服务器的示意图"
enSlug: "audiobookshelf-self-hosted-audiobooks"
---

> **一句话结论**：Audiobookshelf 是开源免费的自托管有声书与播客服务器，把硬盘里的音频变成带封面、章节和进度同步的私人听书站。**适合谁**：攒了有声书或播客文件、在手机和电脑之间来回切换、受够了各平台进度对不齐的人。

| 项目 | 内容 |
|---|---|
| 平台 | 服务器端 Docker（Linux / NAS 等）；网页端 + Android / iOS App（官方标注 beta） |
| 价格 | 免费开源，无付费版 |
| 开源协议 | GPL-3.0 |
| 部署方式 | Docker Compose（官方示例端口 13378） |

听有声书最烦的不是找资源，是进度：通勤路上手机听到第 12 章，回家想用电脑接着听，还得自己拖进度条找位置；换个播放器，记录直接清零。文件躺在 NAS 里，用普通文件管理器点开只能从头播，章节、倍速、睡眠定时全靠运气。Audiobookshelf 就是专门解决这件事的：它扫描你的音频目录，整理成带封面、作者、章节的书库，你在任何设备上打开，进度都接着上次的位置走。

![Audiobookshelf 书库界面](/images/audiobookshelf-self-hosted-audiobooks-shot1.webp)

*图：Audiobookshelf 网页端书库界面（来源：Audiobookshelf 官方仓库截图）*

## 好用在哪

**进度按人同步。** 它支持多用户，每个账号有自己的播放进度和权限，在手机上听到哪，电脑网页端就从哪继续。家里几个人共用一台服务器，各听各的，互不干扰。官方还提供 Android 和 iOS 配套 App（目前标注 beta），支持离线下载，地铁里没信号也能听。

**播客也能一起管。** 除了有声书，它还能搜索添加播客、自动下载新单集，不用再单独装一个播客客户端。已经订阅的节目和自己的书放在同一个库里，听的入口只有一个。

**元数据和章节省心。** 它能从多个来源抓取封面和书籍信息，有章节编辑器，还能把一堆零散音频合并成单个 m4b 文件、把元数据写回文件本身。目录里新增文件会自动被发现，不用每次手动点扫描。顺带还有基础的电子书支持（epub、pdf、cbr、cbz）和阅读器，能把书发送到 Kindle 这类设备。

**备份有现成的。** 官方带元数据备份和自动定时备份，书库信息丢了能恢复，不用自己写脚本。

## 安装上手

官方提供 Docker 镜像 `ghcr.io/advplyr/audiobookshelf`，示例 Compose 如下：

```yaml
services:
  audiobookshelf:
    image: ghcr.io/advplyr/audiobookshelf:latest
    ports:
      - 13378:80
    volumes:
      - ./audiobooks:/audiobooks
      - ./podcasts:/podcasts
      - ./metadata:/metadata
      - ./config:/config
    restart: unless-stopped
```

`docker compose up -d` 后打开 `http://服务器IP:13378`，创建管理员账号，把有声书放进 `audiobooks` 目录、播客放进 `podcasts` 目录即可。两个提醒：一是官方特别强调目录结构和文件夹命名对识别很重要，一本书一个文件夹、命名规整，识别率会高很多；二是如果套反向代理对外访问，它需要 WebSocket 连接，代理配置别漏了这一项。只在家里用，走局域网或 Tailscale 就够了，不要把端口直接暴露到公网。

## 边界和不适合谁

- **它不提供内容**：Audiobookshelf 只管理你已有的音频文件，没有书城、没有推荐。手里没有有声书文件的人装了也是空壳
- **App 还在 beta**：官方 Android / iOS App 标注为测试版，iOS 曾因 TestFlight 名额满暂停新用户加入；介意的话可以先用网页端（支持 PWA）
- **整理成本在前期**：文件夹命名混乱、元数据缺失的库，扫出来也会乱，前期规整目录躲不掉
- **自托管的常规代价**：备份、升级、磁盘空间都归你管，config 和 metadata 目录记得纳入备份

一句话总结：有本地有声书和播客文件的人，Audiobookshelf 是目前最对口的自托管方案——免费、多端进度同步、章节和元数据都照顾到了。

官网：https://www.audiobookshelf.org
仓库：https://github.com/advplyr/audiobookshelf

## 常见问题

### Audiobookshelf 免费吗？

免费且开源（GPL-3.0），服务器和配套 App 都开源，没有付费版。成本只有存放音频文件的硬盘和一台能跑 Docker 的设备，NAS 或闲置小主机都够。

### Audiobookshelf 怎么安装？

推荐 Docker Compose：用官方镜像 ghcr.io/advplyr/audiobookshelf，映射 13378 端口，把有声书、播客、metadata、config 四个目录挂进去。启动后浏览器打开 13378 端口创建管理员账号，再把文件放进对应目录即可。

### Audiobookshelf 有中文吗？手机上怎么听？

界面通过社区翻译支持多语言（含中文）。手机端有官方 Android / iOS App（beta，支持离线下载），也可以直接用网页端 PWA，进度都会和电脑端同步。

## 相关推荐

- [Navidrome 自托管音乐库：自己的 Spotify](/article/navidrome-self-hosted-music/)
- [Jellyfin 影音库指南：Plex 免费平替](/article/jellyfin-media-server/)
- [Immich 自建相册：Google Photos 免费平替](/article/immich-photo-backup/)
