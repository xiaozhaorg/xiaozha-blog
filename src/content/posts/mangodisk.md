---
title: "MangoDisk：C 盘满了先看清是谁在吃空间"
pubDatetime: "2026-12-08T04:00:00.000Z"
description: "MangoDisk 把磁盘占用画成矩形树图，按缓存、大文件和重复文件分类，清理前先告诉你能释放多少，免费无广告。"
author: 小吒
tags:
  - 工具
  - 开源
  - 效率
draft: false
ogImage: "/images/mangodisk-real.webp"
coverAlt: "MangoDisk 空间分析界面，矩形树图展示磁盘占用分布"
enSlug: "mangodisk"
---

> **一句话结论**：MangoDisk 先把磁盘占用画成矩形树图让你看清谁在吃空间，再按类别清理，清理前告诉你能释放多少，免费无广告。**适合谁**：C 盘/硬盘告急、又不敢让清理工具盲删的人。

| 项目 | 内容 |
|---|---|
| 平台 | macOS / Windows / Linux（Linux CLI 需源码构建） |
| 价格 | 核心功能免费，个人和商业用途都免费；托管 AI 解释需 supporter |
| 开源协议 | GPL-3.0 |
| 部署方式 | 官网/Releases 下载桌面版；macOS 可 Homebrew 装 CLI |

C 盘红了半个月。

系统更新弹窗说空间不足，你想清理，又不敢乱删——工作文件混在里面，删错了找不回来。打开资源管理器一个个文件夹翻，翻半天也不知道哪个目录才是大头。

装了清理工具更纠结：它说能清 20G，你不知道这 20G 到底是什么，敢不敢让它删。

**MangoDisk** 的思路是先把空间占用画出来让你看，再谈清理。macOS、Windows、Linux 三端，GPL-3.0，免费无广告，个人和商业用途核心功能都免费。这篇按 README 讲清楚它怎么找空间、能清什么。

## 先看清楚：空间到底被谁吃了

它把磁盘占用做成**矩形树图**和**旭日图**两种视图，能调目录深度，点最大的文件夹一路钻下去。哪个目录占了多少，一眼看见。

更实用的是**扫描历史对比**：开启后，它能对比同一块盘或同一文件夹的两次扫描，告诉你哪里涨了、哪里缩了。清理完再扫一次，直接看到腾出了多少。这个功能是判断"清理到底有没有用"的关键——比看一个干巴巴的数字靠谱。

!MangoDisk 总览界面，设备状态与可清理空间

*MangoDisk 总览：先看清空间被谁吃了（图源：官方仓库）*

## 再动手：它按类别帮你分好

找到大头之后，清理按类别走，每类都能先看清单再决定：

- ✅ **深度清理**：系统/用户缓存、应用缓存和日志、浏览器数据（Chrome/Edge/Firefox/Brave/Arc/Opera）、开发工具和 Xcode 缓存、Docker 构建缓存
- ✅ **构建产物**：Node.js、Rust、Gradle、Swift、Python、.NET、Godot、CMake 项目的可重建依赖和构建目录
- ✅ **AI 工具和模型**：ChatGPT、Codex、Claude 的缓存和旧日志；Ollama、LM Studio、Hugging Face、ComfyUI 的本地模型占了多少，自己挑着删
- ✅ **大文件**：从旧安装包到视频压缩包，不用自己翻目录
- ✅ **重复文件**：按**内容**比对，文件名不一样也能找出完全相同的副本，每组自动保留至少一份
- ✅ **隐私清理**：浏览和搜索历史、Cookie、最近项目、剪贴板
- ✅ **应用卸载**：连缓存、设置、残留文件一起清，但对可能含个人文件的位置格外谨慎

对每个条目它还有个 **AI 解释**功能——不确定某项是干什么的、删了会有什么影响，点一下让它根据描述和扫描结果说明白。覆盖深度清理、隐私清理、启动项、系统优化和维护。

项目自己的定位词是 **Safety-first**：推荐项可以先看，也可以逐条核；清理前直接显示能释放多少；删除的模型以后要用得重新下载，这一点它明说。

![MangoDisk 磁盘空间分析界面](/images/mangodisk-shot2.webp)

*磁盘空间分析视图（图源：官方仓库）*

## 不想点界面？命令行也能跑

CLI 跟桌面版共用同一套清理引擎。macOS 用 Homebrew 装：

```
brew install harry0703/tap/mangodisk-cli
```

几个常用命令：

```
mangodisk clean                          # 只读扫描，不改动任何东西
mangodisk clean --apply                  # 应用桌面版那套智能推荐
mangodisk clean --apply --selection all --dry-run   # 预览全部可选项，不删除
mangodisk clean --format json --no-progress        # 输出机器可读 JSON
```

**默认只读**是这里最值得说的设计——`mangodisk clean` 光扫不删，想删得显式加 `--apply`，非交互环境还要加 `--yes` 确认。想Automate 又怕脚本误删的，这种默认值让人放心。

Linux 目前没有预编译的独立 CLI，得自己从源码构建。

## 它的边界

- **清理的是可重建的数据。** 缓存、构建产物、模型文件都删得掉，但模型要重新下载，这点 README 提醒了。
- **Linux 是三端里最弱的。** 桌面版能跑，但 CLI 预编译包还没提供。
- **AI 解释依赖托管 AI。** 核心功能免费，但用它的托管 AI 解释需要成为 supporter。
- **它不管 "Windows 系统文件" 那种深度清理。** 定位是可重建缓存和应用残留，不是替代磁盘整理或系统修复工具。

## 资源

- 项目仓库：https://github.com/harry0703/MangoDisk
- 官网：https://mangodisk.app/
- 中文 README：https://github.com/harry0703/MangoDisk/blob/main/README.zh-CN.md
- Releases 下载：https://github.com/harry0703/MangoDisk/releases

数据来自官方 README，核对日期 2026-12-08。GPL-3.0，请自便——个人和商业用途核心功能都免费。

先跑一次 `mangodisk clean` 只读扫描，看看它报出来的数字跟你心里的估计差多少。差得越多，越说明该清了。

## 常见问题

### MangoDisk 免费吗？

核心功能免费无广告，个人和商业用途都免费（GPL-3.0）。只有托管 AI 解释需要成为 supporter，不影响扫描和清理本身。

### MangoDisk 怎么安装？

桌面版去官网或 GitHub Releases 下载对应系统版本；macOS 命令行版用 `brew install harry0703/tap/mangodisk-cli`。Linux 没有预编译 CLI，要从源码构建。

### MangoDisk 支持中文吗？

项目提供中文 README，界面语言以官方版本为准（见官网）。清理前每类都能先看清单、显示可释放空间，不确定就先只读扫描。

## 相关推荐

- [22个免费软件平替付费工具合集](/article/free-software-collection/)
- [自托管开源应用 22 个：告别订阅拿回数据](/article/self-host-apps/)
- [Stirling PDF 自托管工具箱：文件不外传](/article/stirling-pdf-toolbox/)
