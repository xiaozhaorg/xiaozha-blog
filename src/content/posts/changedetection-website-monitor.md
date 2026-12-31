---
title: "changedetection.io：网页变化自动通知"
pubDatetime: "2026-12-30T06:05:00.000Z"
description: "changedetection.io 开源自托管网页监控，价格补货页面更新一有变化就通知你，支持 CSS/XPath 只盯局部。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - 监控
  - 效率工具
draft: false
ogImage: "/images/changedetection-website-monitor-real.webp"
coverAlt: "changedetection.io 定时抓取网页并对比前后差异示意图"
enSlug: "changedetection-website-monitor"
---

> **一句话结论**：changedetection.io 是免费开源的网页变化监控，定时抓取、逐字对比、有变化就通知，还能只盯价格那一块。**适合谁**：等降价补货、盯公告报名页面、监控自己网站被篡改的人。

| 项目 | 内容 |
|---|---|
| 平台 | 自托管服务器/NAS，另有 pip 与 Windows 版 |
| 价格 | 免费开源，官方托管订阅版 8.99 美元/月 |
| 开源协议 | Apache-2.0 |
| 部署方式 | 一条 Docker 命令，数据存 volume |

有些页面你只能「盯」着：想买的东西等降价或补货，某个公告、招生、报名页面不知道哪天更新，软件的发布页想第一时间知道新版本。手动刷新靠的是记性，记性最不靠谱。

changedetection.io 就是干这个的：一个免费开源（Apache-2.0）的网页变化监控工具。你把 URL 加进去、设好检查间隔，它定时抓取页面，和上一次的快照逐字对比，有变化就通知你——改了哪一行、哪个词，一眼能看到，不用自己对着两个版本找不同。

## 它比「定时刷新」强在哪

- **只盯你关心的部分**：整页监控很容易被轮播图、时间戳、推荐位触发误报。它支持用 CSS 选择器、XPath 把监控范围缩小到某个元素（比如价格那一块），还能设「触发文本」和「忽略文本」，只在出现特定关键词时才通知
- **通知渠道很全**：邮件、Telegram、Discord、Slack、Webhook 等都支持，底层走 Apprise，渠道列表很长；变化时还能附上页面截图
- **不只是网页**：JSON API 的响应、PDF 文件的文本变化也能监控，比如盯一个接口返回的版本号，或者一份政策 PDF 有没有悄悄改字
- **价格和补货有专门模式**：针对商品页有「补货与价格检测」选项，能提取页面里的价格元数据，设上下限和涨跌百分比，跌破你的心理价才提醒，价格走势还能画成图
- **JS 渲染的页面也能处理**：普通抓取拿不到内容的页面，可以接 Playwright/Chrome 抓取器；甚至能预先执行点击、填表、登录等「浏览器步骤」，再开始检测

它和站里写过的 [Uptime Kuma](/article/uptime-kuma-monitor) 正好互补：Uptime Kuma 回答「网站还活着吗」，changedetection.io 回答「网站内容变了吗」。一个管存活，一个管变化。

!changedetection.io 差异对比界面：新增内容标绿、删除内容标红

*changedetection.io 的变化对比视图（图源：官方仓库）*

## 安装：一条 Docker 命令

官方给的独立运行方式很简单，数据存在一个 volume 里：

```bash
docker run -d --restart always \
  -p "127.0.0.1:5000:5000" \
  -v datastore-volume:/datastore \
  --name changedetection.io \
  docker.io/dgtlmoon/changedetection.io
```

启动后打开 `http://127.0.0.1:5000` 就能用。注意官方示例把端口绑在 `127.0.0.1` 上，这不是随手写的：新实例默认没有登录密码，先在设置里设好密码，再考虑用反向代理或内网穿透对外开放，别把一个裸奔的管理界面直接挂到公网上。不想用 Docker 的话，它也有 pip 安装方式和 Windows 版，官方仓库里都有说明。

加监控时建议从「整页」开始跑一两天，看看误报来自哪，再逐步收窄到具体元素、加忽略规则——一上来就写复杂选择器，反而容易漏掉真变化。检查间隔也别贪快：公告类页面一天几次足够，抢补货的才需要分钟级，太频繁既给对方站点添堵，也容易被限流。

## 边界和不适合谁

- **强反爬站点会吃瘪**：带验证码、设备指纹校验的电商和票务站，抓取可能直接被拦；它支持给每个监控配代理，但这属于进阶玩法，不保证成功
- **它不是秒级实时**：本质是定时轮询，间隔设多短就多「实时」，抢限量款那种拼手速的场景指望不上
- **只想用、不想维护的人**：官方有托管订阅版（仓库里标价 8.99 美元/月，含浏览器抓取），省掉自己维护的功夫；自托管版功能不阉割，区别主要在基础设施和代理
- **监控自己网站被篡改**也是它的正经用途之一：把首页纳入监控，内容被意外改动时能第一时间收到通知

一句话总结：凡是「这个页面什么时候变」的问题，都不该靠人肉刷新。changedetection.io 把这件事变成一个跑在自己服务器上的小哨兵，免费、开源、通知方式随你挑。

官网：https://changedetection.io
仓库：https://github.com/dgtlmoon/changedetection.io

## 常见问题

### changedetection.io 免费吗？

自托管版免费开源（Apache-2.0），功能不阉割。官方另有 8.99 美元/月的托管订阅版，含浏览器抓取和代理，省掉自己维护的功夫。

### changedetection.io 怎么安装？

一条 Docker 命令即可，数据存在 volume 里，启动后打开 `http://127.0.0.1:5000`。新实例默认没有登录密码，先在设置里设好密码，再考虑用反向代理或内网穿透对外开放。

### 只想盯价格变化，误报太多怎么办？

用 CSS 选择器或 XPath 把监控范围缩小到价格元素，再配触发文本、忽略文本；商品页还有专门的补货与价格检测模式，可设价格上下限和涨跌百分比，跌破心理价才提醒。

## 相关推荐

- [Uptime Kuma：免费自建网站监控](/article/uptime-kuma-monitor/)
- [Beszel 服务器监控：一个面板看全部](/article/beszel-lightweight-server-monitoring/)
- [Gotify 自托管推送：服务器告警直达手机](/article/gotify-self-hosted-push/)
