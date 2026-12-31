---
title: "FreshRSS 自托管阅读器：订阅自己管"
pubDatetime: "2026-12-29T03:00:00.000Z"
description: "FreshRSS 开源自托管 RSS 阅读器，把订阅的博客收进自己的服务器，没有算法推荐，手机 App 也能同步。"
author: 小吒
tags:
  - 开源工具
  - RSS
  - 自托管
  - 效率工具
draft: false
ogImage: "/images/freshrss-self-hosted-reader-real.webp"
coverAlt: "FreshRSS 把多个订阅源汇到一个阅读界面示意图"
enSlug: "freshrss-self-hosted-reader"
---

> **一句话结论**：FreshRSS 是把 RSS 阅读器装进自己服务器的开源方案，订阅、已读状态和标签都在自己机器上，没有算法推荐也没有订阅数上限。**适合谁**：订阅了一堆博客资讯、受够算法信息流、家里有 NAS 或小服务器的人。

| 项目 | 内容 |
|---|---|
| 平台 | 自托管 Web 服务，手机/桌面有第三方客户端 |
| 价格 | 免费开源 |
| 开源协议 | GNU AGPL 3 |
| 部署方式 | Docker 自动化安装，或 PHP 8.2+ 手动部署 |

关注的博客、资讯站、播客散在十几个书签里，想看有没有更新，得挨个点开。点开一圈，八成没更新，剩下的更新了你也不知道。算法推荐的信息流倒是省事，代价是它喂什么你看什么，你真正想追的作者反而被埋在下面。

站里之前写的 [NewsNow](/article/newsnow-hot-news-aggregator) 解决的是「今天全网在聊什么」。如果你要的是「我自己选的这些源，有更新第一时间告诉我」，那是 RSS 的活，而 FreshRSS 是把 RSS 阅读器装进你自己服务器的开源方案。

## 它好用在哪

FreshRSS 是个自托管的 RSS 聚合器，官方的自我介绍是轻量、好用、功能强、可定制。它跑在你自己的服务器或 NAS 上，把你订阅的博客、资讯站、播客更新全部抓回来，汇成一个按时间排的阅读列表。看没看过、收藏了哪篇、打了什么标签，数据都在你自己的机器上，没有第三方拿你的阅读习惯做推荐，也没有免费版订阅数上限这种东西。


!FreshRSS 阅读界面：左侧订阅分类，右侧按时间排的文章列表

*FreshRSS 的主阅读界面（图源：官方网站 freshrss.org）*

几个值得说的细节：

- **多用户**：一台实例可以给全家人或小团队用，各自订阅互不干扰；还有匿名阅读模式，可以把一部分内容公开只读分享
- **没有 RSS 的网站也能订**：它内置基于 XPath 的网页抓取，目标站不提供 RSS/Atom，也能自己写规则把页面变成订阅源；JSON 文档同样支持
- **更新够及时**：支持 WebSub 的源（比如 WordPress、Blogger、Medium）一发新文章就能推送过来，不用等下一轮轮询
- **能再分享出去**：选好的文章集合可以重新发布成 HTML、RSS 或 OPML，等于自己攒一个精选源给别人订

界面有 20 多种语言，简体中文翻译完成度很高，日常使用不用对着英文菜单猜。

## 手机上怎么看

自托管工具最怕只有网页版，FreshRSS 这点做得不错：它提供 Google Reader API 和 Fever API 两种接口，官方推荐前者，后者功能有限、效率和安全性都差一些。安卓上有 Capy Reader、Read You 这类开源客户端，iOS 上有 Reeder、Readkit 等，桌面端也有 RSS Guard、NewsFlash。手机上刷完，电脑上打开就是已读状态，同步的是你自己的服务器，不是某个公司的云。

## 部署要注意什么

官方提供 Docker 自动化安装，这是最省事的路子；也可以手动装在 PHP 环境里，要求 PHP 8.2 以上，数据库用 SQLite 就够个人用了，订阅多、用户多再上 PostgreSQL、MariaDB 或 MySQL。它对机器要求很低，官方甚至拿树莓派一代测过，普通 NAS 和小服务器跑起来毫无压力。

两个容易踩的坑，官方文档都特意提醒了：

- **只把 `./p/` 目录暴露给 Web**。`./data/` 里是你的全部个人数据，整个目录挂到网上等于把订阅列表和阅读记录公开
- **备份和更新自己负责**。自托管的自由和代价是一体的：服务器挂了阅读器就挂了，数据丢了没人帮你恢复。好在要备份的就是数据目录，定期打包一份并不麻烦；新版本一年发布几次，跟不跟随你

## 适合谁，不适合谁

适合：订阅了一堆博客和资讯站、受够了算法信息流、家里有 NAS 或手里有台小服务器的人。配一次，之后就是打开看，没有广告，没有推荐，没有「你可能感兴趣」。

不适合：只想随便刷刷新闻的人，那用热榜聚合或现成的资讯 App 更省事；也完全不想碰服务器的人，云端 RSS 服务虽然要交订阅数据给人家，但确实零维护。FreshRSS 的门槛不在使用，在部署和维护这二十分钟，你愿不愿意花。

## 常见问题

### FreshRSS 免费吗？

免费，GNU AGPL 3 开源，自己部署在服务器或 NAS 上，没有订阅数上限这类付费墙，成本就是那台机器本身。

### FreshRSS 怎么安装？

官方推荐 Docker 自动化安装；也可以手动装在 PHP 8.2 以上环境里，个人用 SQLite 就够，订阅和用户多了再换 PostgreSQL、MariaDB 或 MySQL。

### FreshRSS 有中文界面吗？

有。界面支持 20 多种语言，简体中文翻译完成度很高，日常使用不用对着英文菜单猜。

## 相关推荐

- [NewsNow 热榜聚合：八个平台一页刷完](/article/newsnow-hot-news-aggregator/)
- [Karakeep 自托管书签：AI 自动打标签](/article/karakeep-bookmarks/)
- [Memos 自托管笔记：碎碎念的时间线](/article/memos-self-hosted-notes/)

## 想要的话

- 官网：[freshrss.org](https://freshrss.org)，有在线 Demo 可以先试
- 仓库：[github.com/FreshRSS/FreshRSS](https://github.com/FreshRSS/FreshRSS)（GNU AGPL 3 开源）
- 文档：[freshrss.github.io/FreshRSS](https://freshrss.github.io/FreshRSS/en/)，安装和移动端客户端列表都在里面
