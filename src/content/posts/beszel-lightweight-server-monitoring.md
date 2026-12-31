---
title: "Beszel 服务器监控：一个面板看全部"
pubDatetime: "2026-12-31T03:30:00.000Z"
description: "Beszel 轻量开源服务器监控，几台小服务器的 CPU 内存硬盘一个面板看完，不用上 Prometheus 全家桶。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 服务器监控
  - Docker
draft: false
ogImage: "/images/beszel-lightweight-server-monitoring-real.webp"
coverAlt: "Beszel 面板同时展示多台服务器 CPU、内存和容器占用曲线的示意图"
enSlug: "beszel-lightweight-server-monitoring"
---

> **一句话结论**：Beszel 是轻量开源服务器监控，Hub 面板加 Agent 采集，几台小服务器的 CPU、内存、磁盘、容器占用一个面板看完，还能提前告警。**适合谁**：机器数量在个位数、不想运维 Prometheus 全家桶的个人和小团队。

| 项目 | 内容 |
|---|---|
| 平台 | Linux 服务器 / NAS / 树莓派等，Hub 与 Agent 均跑 Docker |
| 价格 | 免费开源 |
| 开源协议 | MIT |
| 部署方式 | Docker 起 Hub（默认 8090 端口），面板生成 Agent 配置复制到各机器 |

自托管玩到一定阶段，手里总会攒下几台机器：一台云服务器跑网站，一台家里的小主机跑下载和相册，可能还有个树莓派。然后某个周末网站打不开了，你才发现磁盘三天前就满了。

正经的监控方案是 Prometheus + Grafana + node_exporter，但那套东西光配置就能耗掉一个下午，查询还得学 PromQL。对个人玩家来说需求其实很朴素：几台机器的 CPU、内存、磁盘、网络现在多少、过去几天什么走势、哪个容器在吃资源、快出事了能不能提前喊一声。Beszel 就是冲着这个需求来的开源工具，MIT 协议。

## 它怎么工作

结构只有两部分：一个 **Hub**（网页面板）和每台机器上一个 **Agent**（采集端）。Hub 用 Docker 起，默认 8090 端口：

```yaml
services:
  beszel:
    image: henrygd/beszel:latest
    container_name: beszel
    restart: unless-stopped
    ports:
      - 8090:8090
    volumes:
      - ./beszel_data:/beszel_data
```

起来后打开面板创建第一个账号（这一步要趁没人知道地址时赶紧做），然后在面板里「添加系统」，它会直接生成好 Agent 的 compose 配置，连公钥和令牌都填好了，复制到目标机器上跑起来就行。Agent 有两种连接方式：主动连回 Hub 的 WebSocket（被监控的机器不用开任何入站端口，适合家里的机器），或者 Hub 通过 SSH 方式连 Agent 的 45876 端口。

![Beszel 面板总览：多台服务器的 CPU、内存、磁盘和网络占用一屏看完](/images/beszel-lightweight-server-monitoring-shot1.webp)

*Beszel 的 All Systems 总览面板（图源：官方网站 beszel.dev）*

能看到的东西比想象中全：CPU、内存、磁盘用量和 IO、网络吞吐、负载、温度、电池，甚至硬盘的 S.M.A.R.T. 健康状态；挂上 Docker socket（只读）后，每个容器的 CPU、内存、网络历史曲线也都有——「到底是哪个容器把内存吃光的」这种问题一眼就能定位。告警可以按 CPU、内存、磁盘、带宽、温度等指标设阈值，通知走常见的推送服务。多用户、OAuth 登录、自动备份到本地或 S3 兼容存储也都内置了。

![Beszel 单机详情页：CPU、内存、磁盘、网络与容器历史曲线](/images/beszel-lightweight-server-monitoring-shot2.webp)

*单台机器的详情页，指标和容器曲线齐全（图源：官方网站 beszel.dev）*

它和站里写过的 [Uptime Kuma](/article/uptime-kuma-monitor) 正好分工：Kuma 回答「服务还活着吗」，Beszel 回答「机器为什么快不行了」。一个盯外表，一个看内脏。

## 边界和不适合谁

- **它不是 Prometheus 的替代品**：没有自定义指标采集、没有日志和链路追踪、查询能力也远不如 PromQL。已经有成熟监控体系的团队不用换；它赢在个人和小团队的「十分钟上线」
- **Docker socket 只读也敏感**：Agent 挂载 `/var/run/docker.sock` 才能看容器数据，哪怕只读，这个权限也不该随便给来路不明的镜像——Beszel 是开源可查的，这点没问题，但心里要有数
- **Hub 别裸奔公网**：面板里是所有机器的家底，前面套一层反向代理加 HTTPS，或者干脆只走内网/Tailscale 访问；Agent 回连也优先用 HTTPS 地址
- **温度、GPU、S.M.A.R.T. 等指标看硬件脸色**：云服务器上很多传感器根本不存在，面板里没数据是正常的，不是装坏了；无根 Docker/Podman 下能采集的也更少

一句话总结：机器数量在个位数、又不想为监控本身再运维一套系统的人，Beszel 是目前最省心的答案——装完当天就能在磁盘爆掉之前收到告警。

官网：https://beszel.dev
仓库：https://github.com/henrygd/beszel

## 常见问题

### Beszel 免费吗？

免费，MIT 协议开源，Hub 和 Agent 都自己部署，没有付费版功能墙。成本就是跑 Hub 的那台机器本身，家里的小主机或已有云服务器顺手就能带。

### Beszel 怎么安装？

Hub 用 Docker 一条 compose 起在 8090 端口，打开面板建好第一个账号后点「添加系统」，面板会生成带公钥和令牌的 Agent 配置，复制到被监控机器上跑起来即可。Agent 主动连回 Hub 时，被监控的机器不用开任何入站端口。

### Beszel 和 Prometheus、Uptime Kuma 有什么区别？

Beszel 盯的是机器本身的资源占用和健康状态，胜在十分钟上线；Prometheus 是可自定义采集和查询的完整监控体系，能力强但运维重。Uptime Kuma 则只回答服务还活着没有，和 Beszel 正好互补，可以一起用。

## 相关推荐

- [Uptime Kuma：免费自建网站监控](/article/uptime-kuma-monitor/)
- [Umami 网站统计：开源无 Cookie 零成本部署](/article/umami-zero-cost-analytics/)
- [Ubuntu Server 初始化：新服务器必做 10 件事](/article/ubuntu-server-setup/)
