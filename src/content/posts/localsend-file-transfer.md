---
title: "手机传文件给电脑，还在用微信文件传输助手？LocalSend 点一下就到"
pubDatetime: "2026-12-28T04:40:00.000Z"
description: "照片、视频、安装包从手机传到电脑，微信要压缩、数据线要找线、网盘要等上传。LocalSend 是开源版 AirDrop：同一 Wi-Fi 下点一下设备名就传，不注册、不上云，Windows、Mac、安卓、iPhone 全通。"
author: 小吒
tags:
  - 开源工具
  - 文件传输
  - 效率工具
  - 局域网
draft: false
ogImage: "/images/localsend-file-transfer-real.webp"
coverAlt: "LocalSend 手机与电脑互传文件示意图"
enSlug: "localsend-file-transfer"
---

手机拍了段视频，想传到电脑上剪。打开微信文件传输助手，先被压缩一轮；插数据线，线不知道塞哪个抽屉了；传网盘吧，上传等半天，下载再等半天。

这种小事最磨人。LocalSend 就是治这个的：一款开源的跨平台传文件工具，官方定位是 AirDrop 的开源替代。手机和电脑连同一个 Wi-Fi，两边打开它，点一下对方的设备名，文件就过去了。

## 它好用在哪

**不分系统。** Windows、macOS、Linux、Android、iOS 都有客户端，iPhone 传 Windows 笔记本、安卓传 Mac，都不用换工具。家里设备越杂，它越省事。

**不用注册，不上云。** 没有账号，没有服务器，文件只在你家局域网里跑。传输走 HTTPS 加密，证书是每台设备当场生成的。传身份证照片、合同扫描件这种东西，不用先掂量「传到别人服务器上安不安全」。

**不压缩，不限大小。** 微信传图会压画质，LocalSend 传的是原文件。整文件夹也能发，目录结构会保留。除了文件，还能直接发一段文字或链接，复制验证码、网址这种小事不用再开聊天窗口。

**速度看你家 Wi-Fi。** 局域网直传，不绕公网。路由器不拉胯的话，几个 G 的视频也就是一会儿的事，比先上传网盘再下载快得多。

## 装的时候注意两件事

第一，**从应用商店或包管理器装**。LocalSend 本身没有自动更新，官方建议走商店或包管理器，省得版本越用越旧。Windows 可以用 Winget，Mac 和 iPhone 去 App Store，安卓去 Play 商店或 F-Droid，Linux 有 Flathub。实在想手动装，GitHub Releases 里也有各平台安装包。

第二，**第一次打开，防火墙弹窗要点允许**。它靠局域网发现设备，需要放行 53317 端口（TCP 和 UDP）。点了拒绝的话，两台设备互相看不见，很多人卡在这一步还以为软件坏了。Linux 上用 ufw 的话，一条 `sudo ufw allow 53317` 搞定。

系统版本也有下限：Windows 10、macOS 11、iOS 13、Android 7.0 起。更老的设备不是不能用，得去下旧版本，官方在仓库里写明了每个老系统对应的最后版本。

## 它的边界也很清楚

LocalSend 只在**同一个局域网**里工作。人在外面、手机用流量、两台设备不在一个 Wi-Fi 下，它就传不了。这是它不上云、不注册的代价，换来的是快和干净。

所以我的用法是分工：人在家里、设备在手边，用 LocalSend 秒传；要异地分享、要给别人发、要长期存档，还是走网盘。两个工具不打架，各管一段。

还有个小提醒：公司网络、校园网经常开了客户端隔离，设备之间互相看不见，这种环境 LocalSend 也使不上劲，别跟它较劲，换个网络再试。

## 适合谁

- 经常在手机和电脑之间倒照片、视频、文档的人
- 家里苹果安卓混用，AirDrop 覆盖不全的人
- 不想把私人文件先传一遍云端的人

就偶尔传一张图、且设备都在苹果生态里的话，AirDrop 已经够了，不用多装一个。

## 想要的话

- 官网：[localsend.org](https://localsend.org)
- 仓库：[github.com/localsend/localsend](https://github.com/localsend/localsend)（Apache-2.0 开源）
- 下载：各平台应用商店搜 LocalSend，或去仓库 Releases 页

之前写过 [NectarLink](/article/nectarlink-phone-pc-link)，那是通知、验证码、剪贴板一起同步的重型方案；只想安安静静传个文件，LocalSend 更轻。两个都装也不冲突，看场景挑。
