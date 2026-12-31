---
title: "手里几台小服务器，监控非得上 Prometheus 全家桶？Beszel 一个面板全看完"
pubDatetime: "2026-12-31T03:30:00.000Z"
description: "Beszel 是开源的轻量服务器监控：一个 Hub 面板加每台机器一个小 Agent，就能看 CPU、内存、磁盘、网络和每个 Docker 容器的历史曲线，还能设阈值告警。不用配 Prometheus，不用写 PromQL，Docker 一条命令起。"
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

能看到的东西比想象中全：CPU、内存、磁盘用量和 IO、网络吞吐、负载、温度、电池，甚至硬盘的 S.M.A.R.T. 健康状态；挂上 Docker socket（只读）后，每个容器的 CPU、内存、网络历史曲线也都有——「到底是哪个容器把内存吃光的」这种问题一眼就能定位。告警可以按 CPU、内存、磁盘、带宽、温度等指标设阈值，通知走常见的推送服务。多用户、OAuth 登录、自动备份到本地或 S3 兼容存储也都内置了。

它和站里写过的 [Uptime Kuma](/article/uptime-kuma-monitor) 正好分工：Kuma 回答「服务还活着吗」，Beszel 回答「机器为什么快不行了」。一个盯外表，一个看内脏。

## 边界和不适合谁

- **它不是 Prometheus 的替代品**：没有自定义指标采集、没有日志和链路追踪、查询能力也远不如 PromQL。已经有成熟监控体系的团队不用换；它赢在个人和小团队的「十分钟上线」
- **Docker socket 只读也敏感**：Agent 挂载 `/var/run/docker.sock` 才能看容器数据，哪怕只读，这个权限也不该随便给来路不明的镜像——Beszel 是开源可查的，这点没问题，但心里要有数
- **Hub 别裸奔公网**：面板里是所有机器的家底，前面套一层反向代理加 HTTPS，或者干脆只走内网/Tailscale 访问；Agent 回连也优先用 HTTPS 地址
- **温度、GPU、S.M.A.R.T. 等指标看硬件脸色**：云服务器上很多传感器根本不存在，面板里没数据是正常的，不是装坏了；无根 Docker/Podman 下能采集的也更少

一句话总结：机器数量在个位数、又不想为监控本身再运维一套系统的人，Beszel 是目前最省心的答案——装完当天就能在磁盘爆掉之前收到告警。

官网：https://beszel.dev
仓库：https://github.com/henrygd/beszel
