---
title: "ArcMD Markdown 编辑器：长文不卡顿"
pubDatetime: "2026-12-24T09:00:00.000Z"
description: "ArcMD 是纯 Go 写的本地 Markdown 编辑器，不套 Electron，长文档打字不卡，附图片批注、知识卡片与 CLI。"
author: 小吒
tags:
  - 开源工具
  - Markdown
  - 编辑器
  - Go
  - 效率工具
draft: false
sourceUrl: "https://xiaozha.org/article/arcmd-native-markdown-editor"
ogImage: "/images/arcmd-native-markdown-editor-real.webp"
coverAlt: "ArcMD 本地 Markdown 编辑器界面示意图"
enSlug: "arcmd-native-markdown-editor"
---

> **一句话结论**：ArcMD 是纯 Go 加 MyGo 写的本地 Markdown 编辑器，不套 Electron 和 WebView，主打长文档打字不卡，还把性能测试口径一并公开。**适合谁**：写几万字长文、受够 Electron 编辑器迟滞的人。

| 项目 | 内容 |
|---|---|
| 平台 | macOS 13+ / Windows / Linux（README 支持列表含 Android） |
| 价格 | 免费开源 |
| 开源协议 | MIT |
| 部署方式 | Releases 安装包，或 Homebrew `brew install --cask ciao1019/tap/arcmd` |

文档写到几万字，光标开始慢半拍。你打完一个字，眼睛已经移到下一行，屏幕才补上。这种时候挺磨人的，尤其正顺着思路往下写。

ArcMD 是想治这个的。它是纯 Go 加 MyGo 写的本地 Markdown 编辑器，没有 Electron，也没有 WebView，界面取了 Arc 那套竖向侧栏和多彩 Space。官网在 [arcmd.wl.do](https://arcmd.wl.do/)，仓库在 [GitHub](https://github.com/Ciao1019/ArcMD)。到 2026-12-24 查是 2,130 个星、151 个 fork、59 个未关闭的 Issue，版本 0.9.5，2026-11-09 才建库，MIT 许可。HelloGitHub 上标的 4.4k 是旧快照。

![ArcMD 编辑器写作界面](/images/arcmd-native-markdown-editor-shot1.webp)

*ArcMD 写作界面：竖向侧栏加多彩 Space，正文排版与代码块同屏（图源：官方仓库 Ciao1019/ArcMD）*

## 它把「怎么测的」也一并贴了出来

README 里有一张性能表，用的样本是 100 万字符、549 个章节、500 张表格、9,912 个单元格的混合文档，连续执行 100 次操作，在三个独立新进程里取中位数。正文输入场景构建 P50 是 0.107 ms，加上事件处理 P50 是 0.114 ms，单次分配 0.030 MB。输入法连续候选更新 0.117 ms，滚动的 P50 是 0.340 ms、P95 是 2.143 ms。120 Hz 屏幕单帧预算约 8.3 ms。

数字看着漂亮，我更看重后面那段说明。测试机是 Apple M5 加 24 GiB 内存，macOS 26.5.1，Go 1.27.3，MyGo v1.0.0-beta.4，关了 CGO。通过无窗口宿主跑完整帧构建管线，测的是 CPU 场景构建耗时，不包含系统事件分发、GPU 光栅化呈现和显示器延迟，所以不直接等于端到端屏幕延迟。

这句话的分量比「120 Hz 丝滑」重得多。多数编辑器宣传页只给你一个漂亮数字，它把硬件、统计口径和不能说明什么一起摆出来，你至少知道这个 0.107 ms 能拿来跟谁比。真要判断自己电脑上顺不顺，还得拿自己的长文档试，别拿 M5 的数当承诺。

## 改图这件事，它想得比多数编辑器细

写文档时改成一张图，最怕的是悄悄把别处引用也带坏。ArcMD 的图片批注支持手绘线条、箭头、矩形、椭圆和文字，裁剪旋转之后选「保存副本」会保留原图和现有引用。

选覆盖的时候多了一步。如果改的是共享的本地 PNG 或 JPEG，它会先列引用清单。「仅覆盖当前引用」会生成新文件，只更新你正在编辑的这一处；「覆盖全部引用」才替换原文件，原图备份进「最近删除」。确认之后还会再检查一次引用，确认期间清单若变了会提醒你重新核对。卡片在其他地方被改动过，它会停止写回，保留外部修改。

这类细节用不上多夸，它说明作者真想过「一张图被多处引用时覆盖会出什么事」。我挑编辑器也看这个，功能多不难，敢在改文件前多问一句的少见。

## 卡片和命令行，按需取用

「资料库 → 知识卡片」里的卡片存在空间下的 `卡片/` 目录，每张都是独立 Markdown 文件。插进正文时选「引用嵌入」会跟着卡片更新，选「普通内容」就能独立改。两张小卡片在正文里拖到一起可以并排，封面裁切位置随卡片保存，同一张卡片的引用一起更新。

命令行那块是给爱脚本的人准备的。桌面端开着时，`arcmd` 通过本机 IPC 实时联动已打开的文档，并保留 ⌘Z 撤销栈；桌面端关掉就切换成纯 Go 离线直写，cron 和脚本都能用。语法是 Obsidian 风格的 key=value，比如 `arcmd daily:append content="完成架构评审" open`，官网文档列了 76 条命令。

这两块我建议先放一放。刚换编辑器先把长文写顺手，卡片和命令行等真有需求再碰。版本刚到 0.9.5，路线图还挂在 [issue #80](https://github.com/Ciao1019/ArcMD/issues/80)，59 个未关闭 Issue，别急着把全部笔记一次性搬进去。

## 装的时候按系统挑

[Releases](https://github.com/Ciao1019/ArcMD/releases) 提供 macOS、Windows、Linux 安装包，README 的支持列表里还写了 Android。macOS 桌面版要 13 或更高，用 Homebrew 装会同时链接 `arcmd` 命令行工具。

```sh
brew install --cask ciao1019/tap/arcmd
```

只要独立命令行工具，macOS 13 以上和 Linux 可以单独装，已经装了桌面版的不用重复装。

```sh
brew install ciao1019/tap/arcmd-cli
```

项目在 [github.com/Ciao1019/ArcMD](https://github.com/Ciao1019/ArcMD)，官网 [arcmd.wl.do](https://arcmd.wl.do/)，命令行文档在 [arcmd.wl.do/cli](https://arcmd.wl.do/cli/)，安装包去 [Releases](https://github.com/Ciao1019/ArcMD/releases)。上面这些数字核对于 2026-12-24。

## 常见问题

### ArcMD 免费吗？

免费开源，MIT 许可。macOS、Windows、Linux 安装包都在 GitHub Releases，macOS 桌面版要求 13 或更高版本。

### ArcMD 怎么安装？

macOS 用 Homebrew：`brew install --cask ciao1019/tap/arcmd`，会同时链接 `arcmd` 命令行工具；其他系统去 Releases 挑对应安装包。只要独立 CLI 的话，macOS 13+ 和 Linux 可单独装 `arcmd-cli`。

### ArcMD 能替代 Obsidian 吗？

定位不同：ArcMD 是本地 Markdown 编辑器，文件就是独立 .md，知识卡片也存在空间目录下，带 Obsidian 风格的 CLI 语法；但它版本还早（0.9.5），插件生态远不如 Obsidian。冲着长文不卡可以试，别急着把全部笔记一次性搬进去。

## 相关推荐

- [Inkstone 自托管笔记：不用服务器](/article/inkstone-markdown-notebook/)
- [Memos 自托管笔记：碎碎念的时间线](/article/memos-self-hosted-notes/)
- [Zed 编辑器体验：Rust 写的到底多快](/article/zed-vs-vscode/)
