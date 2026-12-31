---
title: "SearXNG 自建搜索引擎：不被画像"
pubDatetime: "2026-12-30T03:00:00.000Z"
description: "SearXNG 开源元搜索引擎，自己搭一个聚合多家结果，搜索记录不被画像，Docker 部署。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 搜索
  - 隐私
draft: false
ogImage: "/images/searxng-private-search-real.webp"
coverAlt: "SearXNG 把查询分发给多个搜索引擎再合并结果示意图"
enSlug: "searxng-private-search"
---

> **一句话结论**：SearXNG 是自建的元搜索引擎，聚合多家结果、没有账号画像，搜索入口握在自己手里。**适合谁**：不想让搜索记录变成广告画像、有一台小服务器或 NAS 的人。

| 项目 | 内容 |
|---|---|
| 平台 | Linux 服务器 / NAS，Docker 部署 |
| 价格 | 免费开源 |
| 开源协议 | AGPL-3.0 |
| 部署方式 | 官方 Compose 模板，默认 8080 端口 |


你有没有发现，搜过一次「露营帐篷」，接下来几天到处都是帐篷广告？搜索引擎记住的不只是你搜了什么，还有你的账号、设备、位置和点击习惯，慢慢拼出一张画像。换个号称隐私的搜索引擎，本质上还是把记录交给另一家公司保管。

SearXNG 的答案更彻底：搜索入口自己搭。它是一个免费开源的元搜索引擎（metasearch engine），自己不爬全网建索引，而是把你的查询同时发给多个搜索服务和数据库，把返回的结果合并、去重后呈现在一个页面上。项目官方的说法很直接：用户不被追踪，也不被画像。

## 元搜索好在哪

- **一个入口，多个来源**：通用搜索引擎、学术数据库、代码仓库、媒体站点等都可以作为上游，结果汇总在一页，不用在几个搜索引擎之间来回切
- **没有账号画像**：你的实例不要求登录，也没有广告系统在旁边记你的偏好；查询以实例的身份发给上游，而不是绑着你的个人账号
- **自己说了算**：启用哪些引擎、默认语言、结果排序偏好，都在自己的配置文件里改，不用接受某家公司的默认设置
- **能当 API 用**：除了网页界面，它还能返回 JSON 结果，脚本和自动化工具可以直接拿它当搜索接口——这是很多自托管玩家真正爱它的原因

和站里写过的 [FreshRSS](/article/freshrss-self-hosted-reader) 是一对好搭档：FreshRSS 管你主动订阅的信息流，SearXNG 管你主动发起的查询，两个入口都握在自己手里。

## 安装：官方 Compose 模板

官方现在推荐用主仓库里 `container/` 目录的 Compose 模板部署（老的 searxng-docker 仓库已被取代，别再照旧教程装）：

```bash
mkdir -p ./searxng/core-config/
cd ./searxng/
curl -fsSL \
  -O https://raw.githubusercontent.com/searxng/searxng/master/container/docker-compose.yml \
  -O https://raw.githubusercontent.com/searxng/searxng/master/container/.env.example
cp -i .env.example .env
docker compose up -d
```

模板会起两个容器：SearXNG 本体（默认 8080 端口）和一个 Valkey（给限流器用）。配置在 `core-config/settings.yml` 里改。项目是 AGPL-3.0 开源，免费使用。

## 边界：隐私是相对的，稳定性也要自己兜

先把丑话说清楚，免得预期错位：

第一，**上游依然看得到查询内容**。SearXNG 隐藏的是「谁在搜」——上游看到的是你实例的 IP 和查询文本，而不是你的账号画像。但如果你在自己实例上搜自己的名字加身份证号，那还是你自己把信息送出去了。

第二，**上游会反制**。搜索引擎不喜欢机器人流量，数据中心 IP 尤其容易被弹验证码甚至封禁，表现就是某些引擎没结果、搜索变慢。个人自用、频率不高时一般没事；要是把实例公开给一堆人用，被封几乎是迟早的事。

第三，**它本身没有登录认证**。谁能打开页面谁就能搜。所以别把 8080 端口直接暴露到公网：绑本地地址、套反向代理，或者只在内网和 VPN 里用。官方文档也提醒，公开实例要考虑反向代理和限流器（limiter）。

最后，它是滚动发布的项目，上游引擎一改版，对应的适配就可能失效，需要保持更新——这也是自托管的常态：自由和维护是一起来的。

## 适合谁

- 不想让搜索记录变成广告画像，又有台小服务器或 NAS 的人
- 需要给脚本、自动化流程配一个自有搜索 API 的人
- 喜欢把信息入口（订阅、搜索、收藏）都收回自己手里的自托管玩家

反过来，如果你就想要开箱即用、结果质量拉满、零维护的搜索，主流搜索引擎依然更省心；SearXNG 的结果质量取决于上游，个性化排序更是没有——这正是它的取舍。

## 想要的话

- 官网：[searxng.org](https://searxng.org)
- 仓库：[github.com/searxng/searxng](https://github.com/searxng/searxng)（AGPL-3.0 开源）
- 文档：[docs.searxng.org](https://docs.searxng.org)（安装、配置、限流器都在这里）

## 常见问题

### SearXNG 免费吗？

免费开源（AGPL-3.0），成本是跑它的那台小服务器。官方 Compose 模板一条命令就能起。

### SearXNG 怎么安装？

用主仓库 `container/` 目录的官方 Compose 模板部署，别照旧教程用已被取代的 searxng-docker 仓库；起来后改 `core-config/settings.yml` 配置引擎。

### SearXNG 有中文搜索吗？

有，默认语言和启用的引擎都在配置文件里自己定，可以把中文搜索引擎加为上游，结果质量取决于上游本身。

## 相关推荐

- [FreshRSS 自托管阅读器：订阅自己管](/article/freshrss-self-hosted-reader/)
- [Karakeep 自托管书签：AI 自动打标签](/article/karakeep-bookmarks/)
- [Memos 自托管笔记：碎碎念的时间线](/article/memos-self-hosted-notes/)
