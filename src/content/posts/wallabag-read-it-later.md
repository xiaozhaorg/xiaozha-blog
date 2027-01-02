---
title: "wallabag 自托管稍后读：Pocket 平替"
pubDatetime: "2027-01-02T13:55:00.000Z"
description: "wallabag 开源自托管稍后读，Pocket 平替：自动提取正文、标签搜索齐全，可导入 Pocket 存量，Docker 一键部署。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 阅读收藏
  - Pocket平替
draft: false
ogImage: "/images/wallabag-read-it-later-real.webp"
coverAlt: "wallabag 自托管稍后读的示意图"
enSlug: "wallabag-read-it-later"
---

> **一句话结论**：wallabag 是开源免费的自托管稍后读应用，保存网页时自动提取干净正文，文章存进你自己的服务器，Pocket 关停后它是最稳的接棒者之一。**适合谁**：习惯囤文章慢慢看、想把阅读存档握在自己手里、有一台小服务器或 NAS 的人。

| 项目 | 内容 |
|---|---|
| 平台 | Web + 官方 Android / iOS App + 浏览器扩展 wallabagger（Firefox / Chromium 系） |
| 价格 | 自托管免费；官方托管 wallabag.it 有 14 天免费试用，之后付费订阅 |
| 开源协议 | MIT |
| 部署方式 | 官方 Docker 镜像 wallabag/wallabag + MariaDB + Redis（容器内 80 端口） |

Pocket 关停之后，很多人攒了多年的稍后读列表一下子没了家。浏览器收藏夹倒是能存链接，但它只存一个地址：原网页改版、删帖、加付费墙，你收藏的东西就跟着没了；而且打开还是满屏广告弹窗，根本不是为「读」设计的。wallabag 解决的正是这两件事——它保存的是文章本身，不是链接。

![wallabag 已归档文章列表](/images/wallabag-read-it-later-shot1.webp)

*图：wallabag 的文章列表，每篇都标注了预计阅读时长（来源：wallabag 官网）*

## 好用在哪

**存下来的是正文，不是链接。** 点一下扩展或在 App 里分享链接，wallabag 会在服务器端抓取页面、提取正文、去掉广告和弹窗，存成一篇干净的文章。原站之后删不删帖都无所谓，你的存档一直在。列表里每篇都标了预计阅读时长，碎片时间挑一篇刚好读完的，很顺手。

**整理能力比 Pocket 还细。** 标签、批注高亮、全文搜索都有，还能按阅读时长、域名、语言等条件筛选，未读 / 星标 / 归档三段式管理。可以设自动打标签规则，比如某个域名的文章自动归到某个标签下，囤得越多越省事。

**存量能整包搬过来。** 官方支持从 Pocket、Omnivore、Instapaper、Pinboard 导入，老列表不用一篇篇重存。导出的路也留好了：EPUB、MOBI、PDF、JSON、CSV、XML、TXT 都能导出，还能生成 RSS 订阅、同步到电子阅读器，或者用 API 接自己的工作流。数据进得来、出得去，不锁死。

**多端齐全。** 官方有 Android 和 iOS App，浏览器端有 wallabagger 扩展（Firefox 和 Chromium 系都能装），界面支持简体中文（社区翻译）。电脑上存、手机上读，和 Pocket 时代的习惯基本一致。

## 怎么上手

不想折腾的直接用官方托管 wallabag.it，注册有 14 天免费试用，之后是付费订阅，省了运维。

想自己托管，用官方 Docker 镜像，配一个 MariaDB 和一个 Redis。compose 里这几个环境变量是关键：

```yaml
services:
  wallabag:
    image: wallabag/wallabag
    restart: unless-stopped
    ports:
      - "8080:80"
    environment:
      - SYMFONY__ENV__DOMAIN_NAME=https://read.example.com
      - SYMFONY__ENV__SECRET=换成你自己的随机串
      - SYMFONY__ENV__DATABASE_DRIVER=pdo_mysql
      - SYMFONY__ENV__DATABASE_HOST=db
      - SYMFONY__ENV__DATABASE_NAME=wallabag
      - SYMFONY__ENV__DATABASE_USER=wallabag
      - SYMFONY__ENV__DATABASE_PASSWORD=数据库密码
  db:
    image: mariadb
    restart: unless-stopped
    environment:
      - MYSQL_DATABASE=wallabag
      - MYSQL_USER=wallabag
      - MYSQL_PASSWORD=数据库密码
      - MYSQL_ROOT_PASSWORD=root密码
  redis:
    image: redis:alpine
    restart: unless-stopped
```

两个最容易踩的坑：一是 `SYMFONY__ENV__DOMAIN_NAME` 必须和你实际访问的地址完全一致（包括 https），写错了样式和链接全乱；二是首次启动会建一个默认账号 `wallabag` / `wallabag`，登录后第一件事改密码，别把默认口令挂在公网上。完整参数看官方文档 doc.wallabag.org。

## 边界和不适合谁

- **正文提取不是万能的**：付费墙文章、强依赖 JS 渲染的页面、结构古怪的站点，提取可能失败或缺图，个别文章还是得回原站看
- **自托管要自己运维**：升级、备份、HTTPS 证书都得自己管，它是 PHP/Symfony 应用，比单文件小工具重一些
- **移动端体验不如 Pocket 原生**：App 能用、能离线，但流畅度和细节打磨和当年的 Pocket 有差距
- **只想随手存链接的人没必要**：一年存不了几篇的话，浏览器收藏夹加个阅读模式就够了，不值得为它养一台服务

一句话总结：Pocket 的存量想保住、以后囤的文章想自己说了算，wallabag 是目前最成熟的开源答案；2013 年做到现在，项目很稳。

官网：https://wallabag.org
仓库：https://github.com/wallabag/wallabag

## 常见问题

### wallabag 免费吗？

自托管完全免费，MIT 协议开源，不限文章数和用户数。不想自建可以用官方托管 wallabag.it，14 天免费试用，之后付费订阅。

### wallabag 怎么安装？

推荐 Docker：官方镜像 wallabag/wallabag 配 MariaDB 和 Redis，`docker compose up -d` 启动，容器内 80 端口映射出来即可。记得把 `SYMFONY__ENV__DOMAIN_NAME` 设成实际访问地址，首次登录改掉默认账号密码。

### wallabag 有中文吗？能替代 Pocket 吗？

界面支持简体中文（社区翻译，在设置里切换）。替代 Pocket 没问题：正文提取、标签、搜索、多端 App 和扩展都有，还能把 Pocket 的存量直接导入；差距主要在移动端体验和个别页面的提取成功率。

## 相关推荐

- [Karakeep 自托管书签：AI 自动打标签](/article/karakeep-bookmarks/)
- [FreshRSS 自托管阅读器：订阅自己管](/article/freshrss-self-hosted-reader/)
- [RSSHub 自托管订阅源：万物皆可 RSS](/article/rsshub-everything-rssible/)
