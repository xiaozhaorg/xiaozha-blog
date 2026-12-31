---
title: "Karakeep 自托管书签：AI 自动打标签"
pubDatetime: "2026-12-29T00:35:00.000Z"
description: "Karakeep 是开源自托管书签/稍后读工具，AI 自动打标签和摘要，全文搜索连正文和图片文字都能搜。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 书签管理
  - 效率工具
draft: false
ogImage: "/images/karakeep-bookmarks-real.webp"
coverAlt: "Karakeep 自托管书签与 AI 自动打标签示意图"
enSlug: "karakeep-bookmarks"
---

> **一句话结论**：开源自托管书签/稍后读工具，存进去 AI 自动打标签和摘要，全文搜索连正文、PDF、图片文字都能搜。**适合谁**：收藏成瘾存完就忘的人、Pocket/Omnivore 老用户、已有 NAS 或服务器的自托管玩家。

| 项目 | 说明 |
|---|---|
| 平台 | Web / Chrome·Firefox·Safari 扩展 / iOS / Android |
| 价格 | 自托管免费；官方托管版 Karakeep Cloud 见官网；AI 打标签接在线 API 按量付费 |
| 开源协议 | AGPL-3.0 |
| 部署方式 | Docker Compose（默认 3000 端口），完整版含 Meilisearch 与无头 Chrome |

浏览器收藏夹攒了几百条，文件夹套文件夹。真要找上个月看过的那篇文章，只记得大概讲了什么，标题死活想不起来，翻半天最后放弃，重新去搜索引擎碰运气。

问题不在收藏这个动作，在收藏完没人整理。Karakeep（原名 Hoarder，2025 年改的名）就是冲着这个来的：开源、自托管的书签/稍后读工具，你只管往里扔，整理的事交给它。

![Karakeep 主界面，保存的链接、标签与列表](/images/karakeep-bookmarks-shot1.webp)
*Karakeep 主界面。图源：官方仓库*

## 扔进去，它自己整理

链接、简单笔记、图片、PDF 都能收。存链接时它会自动抓标题、描述和预览图，不用你手动改名。两个核心能力：

- **AI 自动打标签和摘要**：存进去的内容由大模型读一遍，自动生成标签，还能给摘要。标签不用你想、不怕你想不全，之后按标签翻或者搜索都行。模型可以接 OpenAI 这类在线 API，也可以接本地跑的 [Ollama](/article/ollama-local-llm)，内容不出自己的机器。AI 是可选项，不配也能当普通书签用，只是少了自动整理
- **全文搜索**：搜的不只是标题，正文内容、PDF、甚至图片里 OCR 识别出来的文字都能搜到，还支持语义搜索。只记得「好像讲过 Docker 备份」这种模糊印象，也能把文章捞出来

其他实用的：书签可以分列表、列表能和别人协作；能划重点高亮；能整页存档，原文哪天删了你这儿还有一份；RSS 源可以自动往里收；从 Pocket、Omnivore、浏览器收藏夹迁移有现成的导入工具，老收藏不用从零开始。

## 怎么收、怎么看

入口给得很全：Chrome、Firefox、Safari 都有浏览器扩展，看到好文章点一下就存了；手机有 iOS 和安卓 App，分享菜单里直接扔进来，还支持离线阅读。也就是说，刷手机时收藏、坐到电脑前慢慢看，这个稍后读的闭环是完整的。

## 部署：Docker 一把梭，但不是小玩具

官方主推 Docker Compose 部署，下载 compose 文件、填几个环境变量（随机密钥之类）、`docker compose up -d`，浏览器打开 3000 端口就能用。家里有 NAS 或一台小服务器的人，照着文档走不难。

但要有心理准备：它不是一个单文件小工具。完整版除了主程序，还带 Meilisearch 搜索引擎和一个无头 Chrome（负责抓网页内容和截图），吃内存比普通自托管应用多。官方也提供精简安装，砍掉这些依赖，但代价是搜索直接没了、网页抓取质量打折——而搜索恰恰是它最值钱的功能，不建议砍。

另外两个现实问题：一是 AI 打标签要么花钱接在线 API（按量计费，存得多费用跟着涨），要么自己跑本地模型（费电费显卡，标签质量看模型大小）；二是自托管的老规矩，服务器宕机、数据备份、版本升级都得你自己管，收藏攒了几年丢了可没人赔。

实在不想折腾服务器，官方也有托管版 Karakeep Cloud，数据放人家那儿，省心但就失去了自托管的意义，看你更在意哪个。

## 适合谁

- 收藏成瘾、存完就忘、找的时候全靠运气的人
- Pocket、Omnivore 的老用户，想找个数据在自己手里的替代品
- 已经在玩自托管，有 NAS 或服务器常开的人

收藏总共没几十条的，浏览器自带收藏夹加个搜索就够了，别为这点量养一台服务器。想要深度笔记、双向链接的，它也替代不了正经笔记软件——它管的是「收进来、找得到」，不是「写出来」。

## 常见问题

### Karakeep 免费吗？
自托管版开源免费（AGPL-3.0），成本是你自己的服务器。但 AI 打标签若接 OpenAI 等在线 API 要按量付费，存得越多费用越高；接本地 Ollama 则不花钱，费的是电和显卡。

### 不配 AI 能用吗？
能，AI 是可选项。不配也能当普通书签/稍后读用，全文搜索、列表、存档都在，只是少了自动打标签和摘要——而自动整理恰恰是它最省事的地方。

### 能从 Pocket、浏览器收藏夹迁移吗？
能，有现成的导入工具，支持 Pocket、Omnivore 和浏览器收藏夹，老收藏不用从零开始。迁移前建议先在演示站或自己的实例上小批量试一遍。

## 想要的话

- 官网：[karakeep.com](https://karakeep.com)，有在线演示可以先逛逛
- 仓库：[github.com/karakeep-app/karakeep](https://github.com/karakeep-app/karakeep)（AGPL-3.0 开源）
- 文档：[docs.karakeep.com](https://docs.karakeep.com)，Docker 部署步骤在里面

## 相关推荐

- [FreshRSS 自托管阅读器：订阅自己管](/article/freshrss-self-hosted-reader/)
- [Memos 自托管笔记：碎碎念的时间线](/article/memos-self-hosted-notes/)
- [Inkstone 自托管笔记：不用服务器](/article/inkstone-markdown-notebook/)
