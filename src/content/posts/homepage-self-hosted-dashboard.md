---
title: "自托管服务记不住地址：Homepage 一页全管"
pubDatetime: "2027-01-02T01:52:00.000Z"
description: "Homepage 开源免费自托管导航面板，一页聚合所有服务入口、容器状态和上百种服务小部件，YAML 配置、Docker 部署。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 导航面板
  - Docker
draft: false
ogImage: "/images/homepage-self-hosted-dashboard-real.webp"
coverAlt: "Homepage 自托管导航面板的示意图"
enSlug: "homepage-self-hosted-dashboard"
---

> **一句话结论**：Homepage 是开源免费的自托管导航面板，把你所有服务的入口、运行状态和关键数据聚合到一页，打开浏览器就知道家里那堆服务活得怎么样。**适合谁**：自托管服务越装越多、IP 加端口记不住、想给家人一个统一入口的人。

| 项目 | 内容 |
|---|---|
| 平台 | Docker（AMD64 / ARM64 镜像），或源码运行 |
| 价格 | 免费开源，无付费版 |
| 开源协议 | GPL-3.0 |
| 部署方式 | Docker Compose（默认端口 3000），YAML 配置 |

自托管玩到后面都会遇到同一个问题：服务装了十几个，每个一个 IP 加端口，浏览器书签存了一排，换台电脑就全抓瞎；家人想看个照片、听个歌，你还得把地址一个个发过去。更别说想确认哪个容器挂了，还得挨个点开看。Homepage 解决的就是这个「入口和状态」问题：一页放下所有服务链接，还能直接显示每个服务的数据——下载进度、媒体库数量、容器是不是在跑，扫一眼就清楚。

![Homepage 导航面板界面](/images/homepage-self-hosted-dashboard-shot1.webp)

*图：Homepage 面板示例，服务卡片带状态与数据小部件（来源：Homepage 官网演示图）*

## 好用在哪

**小部件是真数据，不是摆设。** 官方支持上百种服务集成，Jellyfin、Plex、qBittorrent、Portainer 这类常见自托管应用都能把关键数据直接显示在卡片上，比如正在下载多少、媒体库有多少部、容器跑了几个。不用点进每个服务，面板上就看完了。顶部还能放天气、时间、搜索、系统状态等信息小部件。

**Docker 自动发现。** 给容器打上标签，Homepage 就能自动把服务加到面板上并显示容器状态和资源占用，新装一个服务不用再手动改配置。当然也可以纯靠 YAML 文件手写配置，两种方式能混用。

**API 密钥不暴露给浏览器。** 所有对后端服务的请求都由 Homepage 服务端代理转发，密钥不会出现在前端页面里。这一点对要填各种服务 API Key 的面板来说很重要。

**好看且能改。** 主题、布局、自定义 CSS/JS 都支持，界面支持 40 多种语言（含中文）。它本质上是给自己和家人看的首页，颜值过关才有人愿意天天打开。

## 安装上手

官方推荐 Docker Compose：

```yaml
services:
  homepage:
    image: ghcr.io/gethomepage/homepage:latest
    container_name: homepage
    environment:
      HOMEPAGE_ALLOWED_HOSTS: 192.168.1.10:3000 # 改成你访问面板用的地址:端口
      PUID: 1000
      PGID: 1000
    ports:
      - 3000:3000
    volumes:
      - ./config:/app/config
      - /var/run/docker.sock:/var/run/docker.sock:ro # 可选，Docker 集成用
    restart: unless-stopped
```

`docker compose up -d` 后打开 `http://服务器IP:3000`。两个容易踩的坑：一是 `HOMEPAGE_ALLOWED_HOSTS` 必须填你实际访问面板的域名或 IP（带端口），填错会直接打不开，这是官方文档专门提醒的必填项；二是 `config` 目录要先建好，服务和书签都写在里面的 YAML 文件里，改完刷新页面就生效。

## 边界和不适合谁

- **它只是面板，不管理服务**：Homepage 负责展示入口和状态，启停容器、改配置还得去 Portainer 或命令行，别指望它替代管理工具
- **配置靠写 YAML**：没有图形化后台，服务多了 YAML 会变长；不喜欢改配置文件的人会觉得烦（Docker 标签自动发现能缓解一部分）
- **安全要自己兜底**：官方明确提醒，如果面板能从不可信网络访问，必须放在带认证和 HTTPS 的反向代理或 VPN 后面，因为小部件里可能有家庭服务的敏感信息；它也提供可选的内置登录，但默认别裸奔公网
- **服务少用不上**：只跑一两个服务的人，浏览器书签就够了，面板的价值随服务数量增长

一句话总结：自托管服务超过五六个，Homepage 就是那个让你从「记端口」毕业的面板——免费、集成多、家人也能用。

官网：https://gethomepage.dev
仓库：https://github.com/gethomepage/homepage

## 常见问题

### Homepage 免费吗？

免费且开源（GPL-3.0），没有付费版。一台能跑 Docker 的 NAS 或小主机就够，镜像同时提供 AMD64 和 ARM64 版本，树莓派也能跑。

### Homepage 怎么安装？

推荐 Docker Compose：用官方镜像 ghcr.io/gethomepage/homepage，映射 3000 端口，挂载 config 目录，并把 HOMEPAGE_ALLOWED_HOSTS 填成你访问面板的地址。启动后在 config 里的 YAML 文件中添加服务和书签，刷新页面即可。

### Homepage 有中文吗？和书签页有什么区别？

界面支持 40 多种语言，含中文。普通书签页只有链接，Homepage 的卡片还能显示服务的实时数据和容器状态，比如下载进度、媒体库数量、服务是否在线，相当于入口加状态看板二合一。

## 相关推荐

- [Docker 命令记不住：Portainer 网页点选管理](/article/portainer-docker-ui/)
- [Beszel 服务器监控：一个面板看全部](/article/beszel-lightweight-server-monitoring/)
- [Uptime Kuma：免费自建网站监控](/article/uptime-kuma-monitor/)
