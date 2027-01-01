---
title: "Forgejo 自托管 Git：GitHub 平替"
pubDatetime: "2027-01-01T06:05:00.000Z"
description: "Forgejo 开源免费自托管 Git 平台，含 Issue、PR、CI 与包仓库，Docker 部署，代码留在自己服务器。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 开发工具
  - Git
draft: false
ogImage: "/images/forgejo-self-hosted-git-real.webp"
coverAlt: "Forgejo 自托管 Git 平台的示意图"
enSlug: "forgejo-self-hosted-git"
---

> **一句话结论**：Forgejo 是开源免费的自托管 Git 平台，一个 Docker 容器就能在自己的服务器上跑起仓库、Issue、Pull Request、CI 和包仓库，功能对标 GitHub 的日常协作。**适合谁**：想把私有代码留在自己手里、又不想为 GitLab 的重量级部署买单的个人和小团队。

| 项目 | 内容 |
|---|---|
| 平台 | Linux 服务器（官方提供二进制与容器镜像；Windows 已不再支持） |
| 价格 | 免费开源，无付费版 |
| 开源协议 | GPL-3.0-or-later |
| 部署方式 | Docker Compose（默认 SQLite），或单二进制 |

代码全放 GitHub 上，日常确实省心，但总有几个时刻让人不踏实：公司内网项目不能上公网、私有仓库的访问权限想自己说了算、或者单纯不想把所有鸡蛋放在一家平台上。自己搭 Git 服务听起来很重——想想 GitLab 的资源占用——但其实有个轻得多的选择。

Forgejo 是 2022 年从 Gitea 分叉出来的社区项目，域名和商标由非营利组织 Codeberg e.V. 托管，不属于任何一家公司。Codeberg.org 这个公开代码托管站本身就跑在 Forgejo 上，算是它的大规模实战证明。它用 Go 写成，单个二进制就能跑，小服务器、NAS 甚至树莓派级别的硬件都能带动。

## 好用在哪

第一是**该有的协作功能都有**。仓库支持 HTTPS 和 SSH 两种克隆方式，Issue、Pull Request 代码评审、Wiki、Release 发布、项目看板一应俱全，组织和团队权限也能细粒度控制。从 GitHub 等平台迁移有现成的导入入口，历史记录能完整带过来，不用从零开始。

第二是**不止托管代码**。它内置包仓库，容器镜像、npm、PyPI、Maven、Cargo 等常见格式都能存，小团队不用再单独搭一个制品库。还有 Forgejo Actions 做 CI，工作流写法和 GitHub Actions 很像，现有的流水线经验基本能平移——不过要注意它并非完全兼容，细节要逐个验证。

第三是**运维负担小**。默认用 SQLite，个人和小团队不用先装数据库；用户量上来了再换 PostgreSQL 或 MySQL。配置就是一个 app.ini 文件，Docker 部署时也能用环境变量注入。备份本质上就是数据目录加数据库，没有一堆微服务要对齐版本。

![Forgejo 仓库页面：Code、Issues、Pull requests 等标签页与克隆地址（图片来源：Forgejo 官方文档）](/images/forgejo-self-hosted-git-shot1.webp)

## 怎么上手

官方推荐 Docker Compose，下面是官方文档的示例（镜像标签以官方文档为准，15 是长期支持线）：

```yaml
networks:
  forgejo:
    external: false
services:
  server:
    image: codeberg.org/forgejo/forgejo:15
    container_name: forgejo
    environment:
      - USER_UID=1000
      - USER_GID=1000
    restart: always
    networks:
      - forgejo
    volumes:
      - ./forgejo:/data
      - /etc/localtime:/etc/localtime:ro
    ports:
      - '3000:3000'
      - '222:22'
```

`docker compose up -d` 后打开 `http://服务器IP:3000` 走一遍初始化向导，创建管理员账号就能建仓库了。注意数据目录的属主要和 USER_UID/USER_GID 对上，否则容器起不来。正式对外用之前，记得在前面加反向代理上 HTTPS，并把 3000 端口只暴露给代理，不要裸奔在公网上；SSH 克隆走映射出来的 222 端口。想跑 CI 的话还要另外部署 Forgejo Runner，Actions 本身只负责调度。

## 边界和不适合谁

- **它没有 GitHub 的生态**：没有海量开源项目和社区流量，公开项目想被发现，还是 GitHub 更合适；Forgejo 定位是私有协作和自有代码
- **Actions 不是 GitHub Actions 的完全克隆**：语法相近但不保证每个现成 action 都能直接跑，复杂流水线迁移要预留调试时间，runner 也得自己维护
- **自托管意味着自己负责**：升级、安全补丁、备份、磁盘空间都是你的事；官方按季度发版，长期支持版更省心，别装完就不管
- **联邦功能还实验性**：和其它实例互通的 ForgeFed 还在开发中，不要当成现成功能规划

一句话总结：想要一个「自己的 GitHub」放私有代码、做小团队协作，Forgejo 是目前轻量和功能平衡得最好的开源选择，免费、无付费墙、社区治理。

官网：https://forgejo.org
仓库：https://codeberg.org/forgejo/forgejo

## 常见问题

### Forgejo 免费吗？

免费且开源（GPL-3.0-or-later），没有付费版、没有功能阉割。成本只有你自己的服务器，以及维护它花的时间。

### Forgejo 怎么安装？

推荐 Docker Compose：用官方镜像 codeberg.org/forgejo/forgejo，映射 3000（Web）和 222（SSH）端口，数据目录挂到本地，默认 SQLite 开箱即用。也可以下载官方 Linux 二进制直接跑。装好后浏览器打开 3000 端口完成初始化向导即可。

### Forgejo 有中文吗？

有，界面支持简体中文，在用户设置里切换语言即可，翻译由社区维护。仓库内容、Issue 等中文显示都没有问题。

## 相关推荐

- [Docker 命令记不住：Portainer 网页点选管理](/article/portainer-docker-ui/)
- [Docker Compose 入门教程：5分钟容器编排](/article/docker-compose-tutorial/)
- [Uptime Kuma：免费自建网站监控](/article/uptime-kuma-monitor/)
