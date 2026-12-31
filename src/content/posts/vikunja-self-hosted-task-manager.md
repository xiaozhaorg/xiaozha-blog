---
title: "Vikunja 自托管任务管理：Todoist 平替"
pubDatetime: "2026-12-31T06:05:00.000Z"
description: "Vikunja 开源自托管任务管理，列表看板甘特图四视图，Todoist 和 Trello 的免费平替，数据在自己服务器。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 效率工具
  - Docker
draft: false
ogImage: "/images/vikunja-self-hosted-task-manager-real.webp"
coverAlt: "Vikunja 把同一批任务以列表、看板、甘特图和表格四种视图展示的示意图"
enSlug: "vikunja-self-hosted-task-manager"
---

> **一句话结论**：Vikunja 是开源自托管任务管理，列表、看板、甘特图、表格四视图共用同一批任务，Todoist 和 Trello 的免费平替，数据在自己服务器。**适合谁**：有台小服务器、不想为待办清单年年续费的个人和小团队。

| 项目 | 内容 |
|---|---|
| 平台 | Web（浏览器访问），任务可经 CalDAV 同步到日历/待办客户端 |
| 价格 | 自托管免费且不限用户数；官方托管个人版每月 4 欧元 |
| 开源协议 | AGPLv3 |
| 部署方式 | Docker 单容器，默认 SQLite，端口 3456 |

待办工具是最容易被订阅绑架的一类软件：免费版限制项目数、提醒要付费、看板视图要付费，等你把工作和生活全塞进去之后，每年续费就成了固定支出。更别说你的全部计划——在做什么、卡在哪、什么时候到期——都躺在别人服务器上。

Vikunja 是个开源（AGPLv3）的自托管待办与项目管理工具，口号很直白：「你真正拥有的任务管理器」。它想同时替代 Todoist 的清单和 Trello 的看板，而且自托管版不限制用户数，官方也明确说自托管会一直免费。

![Vikunja 任务总览界面](/images/vikunja-self-hosted-task-manager-shot1.webp)

*Vikunja 任务总览（图源：官方网站 vikunja.io）*

## 好用在哪

核心设计是**同一批任务，四种看法**：经典的列表视图适合快速记和勾选；看板视图把任务拖进「待办 / 进行中 / 完成」这类列里，适合盯流程；甘特图按起止日期排时间线，适合排期；表格视图把所有属性摊开，适合批量扫一遍找问题。切换视图不用迁移数据，因为底下是同一份任务。

任务本身该有的都有：截止日期、提醒、重复任务、子任务、标签、优先级、附件、指派给某个人，还有任务之间的关系（比如 A 被 B 阻塞，哪怕不在同一个项目里）。项目可以嵌套子项目，也可以分享给某个用户、整个团队，或者生成一个分享链接——对方不用注册账号就能看或编辑。保存筛选器则可以把「本周到期且标了重要」这类组合存下来反复用。

两个细节很加分。一是 **Quick Add Magic**：创建任务时在标题里顺手写上日期、标签、指派人，它会自动解析成对应字段，不用建完再点开逐个填。二是 **CalDAV**：任务能同步到你已经在用的日历/待办客户端里，不用为了它在手机上再装一个专用 App。想从旧工具搬家也有现成导入器，官方支持 Todoist、Trello 和 Microsoft To-Do。

## 怎么装

官方 Docker 镜像一个容器搞定，默认用 SQLite，个人或小团队够用了：

```bash
mkdir $PWD/files $PWD/db
chown 1000 $PWD/files $PWD/db
docker run -p 3456:3456 \
  -e VIKUNJA_SERVICE_PUBLICURL=http://localhost:3456/ \
  -v $PWD/files:/app/vikunja/files \
  -v $PWD/db:/db \
  vikunja/vikunja
```

两个坑提前说清：一是 `VIKUNJA_SERVICE_PUBLICURL` 必须填你实际打开它的地址（协议、域名、端口都算），填错了前端调接口会出问题，这也是官方文档反复强调的一点；二是容器以 UID 1000 运行，挂载目录权限不对会起不来，所以上面先 `chown 1000`。正式用记得在前面套反向代理上 HTTPS，并把 `files` 和 `db` 两个目录纳入备份——任务数据丢了可比服务挂了难受。

它和站里写过的 [Memos](/article/memos-self-hosted-notes) 正好互补：Memos 记「想到了什么」，Vikunja 管「要做什么、做到哪了」。一个管灵感，一个管执行。

## 边界和不适合谁

- **没有原生移动端的成熟体验**：主要靠网页版和 CalDAV 客户端。如果你极度依赖手机 App 的推送提醒和离线录入，商业工具现阶段还是更顺手
- **它只做任务管理**：没有文档、知识库、数据库这些 Notion 式的东西。想要一站式工作台的人会觉得它「功能太少」，但这正是它轻的原因
- **自托管的代价是自己运维**：升级、备份、HTTPS、可用性都归你。官方也提供托管版（个人版每月 4 欧元），不想折腾服务器可以直接用官方的
- **公开注册要关**：实例暴露在公网时，建好自己的账号后记得关掉开放注册，别给陌生人留门

一句话总结：已经有台小服务器、又不想为待办清单年年交租的人，Vikunja 是目前完成度最高的开源答案——清单、看板、甘特图一次到位，数据还完全归自己。

官网：https://vikunja.io
仓库：https://github.com/go-vikunja/vikunja

## 常见问题

### Vikunja 免费吗？

自托管完全免费，官方明确说自托管会一直免费且不限制用户数。不想运维服务器可以用官方托管版，个人版每月 4 欧元。

### Vikunja 怎么安装？

Docker 一个容器即可，默认 SQLite，映射 3456 端口。注意 `VIKUNJA_SERVICE_PUBLICURL` 要填实际访问地址，挂载目录权限给 UID 1000，正式用套反向代理上 HTTPS。

### 能从 Todoist / Trello 迁移吗？

能。官方提供 Todoist、Trello 和 Microsoft To-Do 的导入器；日常使用还能用 CalDAV 把任务同步到已有日历客户端，不用再装专用 App。

## 相关推荐

- [Memos 自托管笔记：碎碎念的时间线](/article/memos-self-hosted-notes/)
- [Karakeep 自托管书签：AI 自动打标签](/article/karakeep-bookmarks/)
- [Actual Budget 记账：预算留在自己设备](/article/actual-budget-local-first/)
