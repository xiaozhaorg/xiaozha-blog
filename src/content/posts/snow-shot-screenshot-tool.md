---
title: Snow Shot 截图工具：本地 OCR 不联网
pubDatetime: "2026-12-22T00:00:00.000Z"
description: Snow Shot 截图后本地 OCR 取字、贴图置顶对照、录屏三合一，图片不上传，另有完整版与 Mini 差别。
author: 小吒
tags:
  - 开源工具
  - 截图
  - 效率工具
  - Windows
  - macOS
draft: false
sourceUrl: "https://xiaozha.org/article/snow-shot-screenshot-tool"
ogImage: "/images/snow-shot-screenshot-tool-real.webp"
coverAlt: "Snow Shot 截图与标注工具界面示意图"
enSlug: "snow-shot-screenshot-tool"
---

> **一句话结论**：Snow Shot 把截图、本地 OCR 取字、贴图置顶、录屏塞进一个免费开源软件，识别不出本机，不开在线功能就不联网。**适合谁**：经常从聊天记录和文档里抠字、对照参考图写东西，又不想把截图交给在线识别的人。

| 项目 | 内容 |
|---|---|
| 平台 | Windows / macOS 15+（Mini 版仅 Windows 与 Apple Silicon Mac） |
| 价格 | 免费开源，无会员版 |
| 开源协议 | GPL-3.0-or-later |
| 部署方式 | WinGet / Scoop / Homebrew 一行安装，或 Releases 下载安装包 |

截图本身不麻烦，麻烦的是截完之后。

从聊天记录里截一段报价，想把字抠出来。对着一份文档敲代码，想把参考图钉在旁边。操作错了，想录一遍发给同事。以前这三件事得开三个软件，其中最别扭的是取字——图里带客户名字、带后台数据，交给在线识别心里没底。

Snow Shot 把这几件塞进了一个软件。我真正会反复用的就两个：本地 OCR，和贴图置顶。

## 取字不联网，贴图钉在最上层

框一块区域直接识别，文字不出本机。翻译、表格识别、AI 转换会走在线服务，不开就不联网，界线很清楚。

贴图是把图片或剪贴板里的东西钉在屏幕最上层，边看边写，还能整理、恢复。对着文档敲代码的时候，比来回切窗口省事。

滚动长截图、箭头高亮马赛克标注、录屏出 GIF / APNG / WebP、按需开 MCP 给兼容的 AI 客户端调工具，这些也都有。功能清单比这还长，不一条条念了。

## 装完先绑一个截图键

WinGet 一行：

```powershell
winget install --exact --id mg-chao.snow-shot --source winget
```

Scoop 走 `scoop bucket add extras` 再 `scoop install extras/snowshot`。Mac 要 macOS 15 及以上，用 `brew install --cask mg-chao/tap/snow-shot`，或者直接去 [Releases](https://github.com/mg-chao/snow-shot/releases) 下 DMG / 安装包。

装完第一件事不是截，是进「全局快捷键」给截图绑个键。之后就是按键 ↓ 框选 ↓ 取字或钉住。

!Snow Shot 全局快捷键设置界面：截图、固定到屏幕、文本识别分别绑键

*Snow Shot 的全局快捷键设置（图源：官网 snowshot.top）*

## 完整版和 Mini 别下错

官方发两个包，差别不只是体积。

完整版自带默认 OCR 资源，装完框一下就能取字。Mini 砍掉了二维码、表格、Markdown / HTML / LaTeX、翻译和 API 配置，OCR 模型要自己按需下，取字按钮默认藏起来，贴图自动识别默认关着。Mini 只支持 Windows 和 Apple Silicon Mac。

拿不准就下完整版。少装一个模型换来的那点清爽，抵不过第一次用的时候找不到按钮。

## 几个边界

macOS 要 15 及以上，老系统装不了。在线翻译走的是哔哩哔哩的免费翻译 API，当添头使，别拿它当核心流程。仓库 9,088 星（2026-12-22 查的），最近一次提交 2026-12-21，还剩 5 个未关闭 Issue，维护算勤快。

和之前免费软件合集里提过的 ShareX 比，Snow Shot 多的是 macOS 支持、本地 OCR 和贴图置顶。

## FAQ

### OCR 真在本地跑吗？

是。README 写明「本地 OCR 提取文本」，完整版离线安装包自带默认 OCR 资源。翻译、表格识别、AI 转换才走在线服务。

### 免费吗？

免费开源，GPL-3.0-or-later，官网和 Releases 直接下，没有会员版。

### 完整版和 Mini 版怎么选？

拿不准就下完整版：自带 OCR 资源、功能齐全。Mini 砍了二维码、表格、翻译等功能，OCR 模型要自己下，只适合明确只要截图和贴图、且在 Windows 或 Apple Silicon Mac 上的人。

## 入口

- 官网：https://snowshot.top
- 中文官网：https://snowshot.top/zh
- 仓库：https://github.com/mg-chao/snow-shot
- 下载：https://github.com/mg-chao/snow-shot/releases
- 版本差异：https://github.com/mg-chao/snow-shot/blob/main/docs/snow-shot-releases.md
- 问题反馈：https://github.com/mg-chao/snow-shot/issues

## 相关推荐

- [22个免费软件平替付费工具合集](/article/free-software-collection/)
- [IT-Tools 开源工具箱：86 个小工具一次装齐](/article/it-tools-dev-toolbox/)
- LocalSend：手机电脑互传文件，点一下就到
