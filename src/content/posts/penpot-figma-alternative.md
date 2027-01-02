---
title: "Penpot 开源设计工具：Figma 平替"
pubDatetime: "2027-01-02T06:07:00.000Z"
description: "Penpot 开源免费设计工具，Figma 平替：可自托管、实时协作，布局直接对应 CSS，云端免费版够小团队用。"
author: 小吒
tags:
  - 开源工具
  - 设计工具
  - 自托管
  - Figma平替
draft: false
ogImage: "/images/penpot-figma-alternative-real.webp"
coverAlt: "Penpot 开源设计工具的示意图"
enSlug: "penpot-figma-alternative"
---

> **一句话结论**：Penpot 是开源免费的在线设计与原型工具，功能对标 Figma，还能整套部署到自己的服务器上，设计文件不被任何一家公司绑住。**适合谁**：小团队、独立开发者、做网站和 App 界面的人，以及不想为设计工具按人头付费、又在意数据放哪的团队。

| 项目 | 内容 |
|---|---|
| 平台 | 浏览器使用（Windows / macOS / Linux 均可），无官方桌面客户端 |
| 价格 | 云端免费版可用（最多 8 名团队成员、10GB 存储）；付费版 $7/编辑者/月起；自托管免费 |
| 开源协议 | MPL-2.0 |
| 部署方式 | 官方云端，或 Docker Compose / Kubernetes 自托管（默认端口 9001） |

用 Figma 做界面确实顺手，但免费版的限制越来越紧，团队人一多就得按编辑者付费；更别说设计文件全放在别人服务器上，哪天政策变了、账号出问题，自己的设计稿都拿不回来。Penpot 就是冲着这个问题来的：它把 Figma 那套画板、组件、原型、实时协作搬进了开源世界，你可以直接用它的云端，也可以把整套服务装到自己的服务器上，文件和数据都在自己手里。

![Penpot 设计界面](/images/penpot-figma-alternative-shot1.webp)

*图：Penpot 编辑器界面，左侧图层与设计令牌，右侧是检查面板（来源：Penpot 官网）*

## 好用在哪

**布局就是真 CSS。** 这是 Penpot 和 Figma 最大的区别。它的 Flex Layout 对应 CSS Flexbox，Grid Layout 对应 CSS Grid，你在画布上排的版，逻辑和前端代码是一套。开发拿到稿子不用猜间距怎么算，点开右侧 Inspect 面板，SVG、CSS、HTML 代码直接能看能抄，设计和开发之间的「翻译损耗」小很多。

**设计系统是原生的。** 组件、变体、共享库都有，设计令牌（Design Tokens）更是内置的一等公民：颜色、字号、间距定义成令牌，改一处全站生效，还能导出给代码用。做长期维护的产品界面，这套比手动对齐颜色值靠谱得多。

**协作和原型齐全。** 多人实时编辑、评论、把页面连成可点击的原型、分享链接给别人看，这些 Figma 的日常功能 Penpot 都有。还有插件系统和 API，社区模板库也能直接拿来改。

**文件不锁死。** Penpot 基于 SVG、CSS、HTML、JSON 这些开放标准，导出 PNG、JPG、PDF、SVG 都没问题。就算哪天不用了，设计资产也能带走，不像闭源工具那样只能留在平台里。

## 怎么上手

最快的方式是直接用官方云端：打开 design.penpot.app 注册就能画，免费版包含全部设计和原型功能，限制只在团队人数（8 人）、存储（10GB）和版本历史（7 天）上，个人和小团队完全够用。

想自己托管，官方提供现成的 Docker Compose 文件：

```bash
mkdir -p ~/penpot && cd ~/penpot
curl -o docker-compose.yaml https://raw.githubusercontent.com/penpot/penpot/main/docker/images/docker-compose.yaml
docker compose -p penpot -f docker-compose.yaml up -d
```

启动后打开 `http://服务器IP:9001` 就能用。自托管版没有人数和文件数限制，功能和云端一致。两个提醒：一是官方 Compose 里带了默认密钥和数据库密码，对外开放前务必改掉，并关掉公开注册或套上反向代理加 HTTPS；二是它由前端、后端、导出服务、PostgreSQL、Valkey 等多个容器组成，比一般小工具吃资源，官方建议为 10 名编辑者预留 50–100GB 存储，小团队可以适当缩减，但别拿太弱的机器硬扛。

## 边界和不适合谁

- **生态比 Figma 小**：插件数量、社区模板、教程都远不如 Figma 丰富，深度依赖 Figma 插件工作流的团队迁移成本不低
- **文件互通有限**：Figma 的 .fig 文件不能直接打开，存量设计稿多的话要靠导出 SVG 等方式搬运，复杂文件容易丢细节
- **没有桌面客户端**：全靠浏览器，大文件在性能一般的电脑上会卡，离线场景也用不了
- **自托管要自己运维**：升级、备份、SMTP 邮件配置都得自己管，官方建议小步升级，别跨大版本跳

一句话总结：个人和小团队做 UI 设计，Penpot 免费版就够打；对数据主权有要求的团队，自托管这条路是 Figma 给不了的。

官网：https://penpot.app
仓库：https://github.com/penpot/penpot

## 常见问题

### Penpot 免费吗？

免费。云端 Professional 版 $0，包含全部设计与原型功能，最多 8 名团队成员、10GB 存储、7 天版本历史；付费版从 $7/编辑者/月起（全队封顶 $175/月）。自托管版完全免费且不限人数，核心功能开源（MPL-2.0）。

### Penpot 怎么安装？

不用装也能用：浏览器打开 design.penpot.app 注册即用。自托管则下载官方 docker-compose.yaml，`docker compose -p penpot -f docker-compose.yaml up -d` 启动，访问 9001 端口；也有 Kubernetes 的官方 Helm Chart 可选。

### Penpot 有中文吗？能替代 Figma 吗？

界面支持简体中文（社区翻译，在个人设置里切换语言）。日常 UI 设计、原型、设计系统都能替代 Figma，尤其适合小团队和自托管需求；但插件生态和存量 .fig 文件迁移是它的短板，深度 Figma 用户要先评估。

## 相关推荐

- [画流程图别装软件：Excalidraw 打开就画](/article/excalidraw-hand-drawn-whiteboard/)
- [IT-Tools 开源工具箱：86 个小工具一次装齐](/article/it-tools-dev-toolbox/)
- [Vikunja 自托管任务管理：Todoist 平替](/article/vikunja-self-hosted-task-manager/)
