---
title: "Craft Anything：AI 研究网站再照着做"
pubDatetime: "2026-12-08T03:00:00.000Z"
description: "Craft Anything 先研究原软件怎么运作，再让编码 Agent 造你的版本并对照检查。纯 Rust 开源，early alpha。"
author: 小吒
tags:
  - 工具
  - 开源
  - AI
draft: false
ogImage: "/images/craft-anything-real.webp"
coverAlt: "Craft Anything 工作界面，展示研究、构建、检查、完成四步流程"
enSlug: "craft-anything"
---

> **一句话结论**：Craft Anything 先研究原软件怎么运作，再让编码 Agent 造你的版本并对照检查，纯 Rust 开源，但仍是 early alpha。**适合谁**：想复刻网站/App/游戏、愿意尝鲜的开发者。

| 项目 | 内容 |
|---|---|
| 平台 | Windows / macOS / Linux / FreeBSD |
| 价格 | 免费开源（构建需自备编码 Agent） |
| 开源协议 | MIT OR Apache-2.0 |
| 部署方式 | Releases 安装包，或 cargo 从源码运行 |

刷到一个网站，交互做得漂亮，你想照着做一个。

然后卡住了：它内部怎么组织的？用了什么结构？数据从哪来？对着浏览器开发者工具翻半天，也只能猜个大概。想让 AI 直接照着写，它看不懂原软件，写出来四不像。

**Craft Anything** 想解决的就是这一步——它先研究原软件怎么运作，再让编码 Agent 造一个你自己的版本，然后对照原版检查、迭代。纯 Rust 写的清洁室引擎，开源。这篇按官方 README 讲清楚它能干什么、现在能不能用、边界在哪。

## 四步走：研究 → 造 → 查 → 改

README 把流程压成四步，每一步都用大白话告诉你它在干什么：

```
步骤A 研究：检查原软件——不同宽度的页面、代码、文件、运行方式
   ↓
步骤B 构建：编码 Agent 用你指定的语言/框架/引擎造一个新项目
   ↓
步骤C 检查：跟原版对比，列出还没对上的地方
   ↓
步骤D 完成：打开、试玩、预览，或者继续提要求让它改
```

需要你做决定的地方，它会用普通文字弹问题卡和确认卡，不是丢一堆专业术语让你自己猜。

**两种用法**：默认的 Simple 模式只要你说"复刻这个网站"，选网站/App/游戏、贴地址、写需求、点开始，项目页会实时显示四步进度、Agent 在干什么、相似度、以及打开结果和文件夹的按钮。Advanced 模式是完整工作台——所有工具（Ctrl/Cmd+K）、函数、字符串、伪 C、反汇编、十六进制、调用图、证据、任务、日志、Agent 控制台都在。

两种模式用的是同一套引擎。

!Craft Anything 网站项目页：检查列出还没对上的地方、相似度、审批卡和四步进度

*网站项目页：检查结果、相似度与审批卡（图源：官方仓库）*

## 它现在真能跑起来吗？

这是重点。README 自己把状态标得很细，我照抄分类（数据来自官方 README，核对日期 2026-12-08）：

**今天能用的**：

- ✅ 桌面应用（Simple 和 Advanced）、CLI、MCP server
- ✅ 网站、App、游戏的 研究→构建→检查→完成 流程，由 Claude Code 担任 builder
- ✅ 网站在三种屏幕宽度下做检查
- ✅ 游戏在 Unity、Unreal、Godot 里重建
- ✅ Deep 模式接 Ghidra
- ✅ 生成图片和 3D 模型（可选，用你自己的 fal.ai key）
- ✅ 插件（MCP server，以及带 `wasm-plugins` 选项的 WASM 组件）

**部分可用**：用 API key 和其他编码 Agent 构建（代码写好了，还没实际跑过）、App 和游戏的行为检查、少数引擎工具只在替身样本上测过。

**已发布**：Windows、macOS、Linux、FreeBSD 都有带安装包的公开 Releases——但仍是 alpha。

第一句话就写明了：**Status: early alpha**。别把它当成稳定生产工具。

!Craft Anything Advanced 工作台：函数列表、伪 C、Agent 问答与证据台账

*Advanced 工作台（图源：官方仓库）*

## 装起来不复杂，但有门槛

需要 Rust 1.97 或更新（有个依赖要求，`rustup update`）。Debian/Ubuntu 上桌面应用还额外要装一批 X11/Wayland/GTK 开发库。然后：

```
git clone https://github.com/storytold/craft-anything && cd craft-anything
cargo run --release -p craft-anything          # 桌面应用
cargo install --path apps/craft-anything-cli   # CLI
craft-anything-cli doctor                      # 检查安装、编码 Agent 和引擎
```

构建时**需要一台电脑上已经登录好的编码 Agent**，`doctor` 会告诉你缺什么。命令行重建的写法：

```
craft-anything-cli rebuild https://example.com "Recreate this website"
craft-anything-cli rebuild - "A snake game in Rust" --rounds 1
craft-anything-cli rebuild https://example.com "Make the header blue" --continue-in "<项目文件夹>"
```

新项目默认放在 `Documents/Craft Anything`。每个项目文件夹里有 `craft.json`（需求、目标、状态、历史）、`capture/`（从目标采集的内容）、`app/`（生成的项目）、`checks/`（每次对照结果）、`investigation.cany/`（证据）、`inbox/`（待回答问题）——这套结构清楚，方便你自己接管继续改。

## 限度说在前面

- **只能用于你拥有或获准检查的软件。** README 明确写了：绝不绕过 DRM、登录或反作弊。
- **重建的是布局、样式和行为，不是照搬素材。** Agent 被告知不要复制 logo、图片或文字，除非你确认拥有或有授权。
- **早期版本，能力分布不均。** 网站重建最成熟，App/游戏的行为检查还在路上。
- **Rust 1.97 的门槛不低。** 老环境要先升级工具链。

## 常见问题

### Craft Anything 怎么安装？

Releases 有各平台安装包；源码运行需要 Rust 1.97+，clone 后 cargo run --release，doctor 命令会检查缺什么。

### 免费吗？有中文吗？

开源免费，README 有简体中文版。但构建需要一台已登录好的编码 Agent，那部分成本自理。

### 能拿来复刻别人的软件吗？

只能用于你拥有或获准检查的软件，不绕过 DRM、登录和反作弊；重建的是布局和行为，不照搬素材。

## 相关推荐

- [Skill 教程：从零做你的第一个 Skill](/article/build-your-own-skill/)
- [Agent Skills 教程：让 AI 按规矩办事](/article/agent-skills/)
- [agent-browser：让 AI 自己点网页](/article/agent-browser/)

## 资源

- 项目仓库：https://github.com/storytold/craft-anything
- 中文 README：https://github.com/storytold/craft-anything/blob/main/README.zh.md
- Releases 下载：https://github.com/storytold/craft-anything/releases
- 详细状态：https://github.com/storytold/craft-anything/blob/main/docs/STATUS.md
- 路线图：https://github.com/storytold/craft-anything/blob/main/docs/ROADMAP.md

许可 MIT OR Apache-2.0，README 有简体中文版。想尝鲜就先拿一个简单网站试——贴个地址、写一句需求、看它四步能走到哪。别一上来就丢大型游戏，alpha 阶段会被打回原形。
