---
title: "AiNiee 全能翻译：游戏小说字幕漫画"
pubDatetime: "2026-12-08T02:00:00.000Z"
description: "AiNiee 把文本、图片、音频、视频翻译收进一个界面，游戏小说字幕漫画都能翻，还能接 MCP 派活。"
author: 小吒
tags:
  - 工具
  - 开源
  - AI
draft: false
ogImage: "/images/ainiee-real.webp"
coverAlt: "AiNiee 翻译工具界面，展示文本、图片、音频、视频四类翻译任务"
enSlug: "ainiee"
---

> **一句话结论**：AiNiee 把文本、图片、音频、视频四类翻译收进一个界面，术语表一键提取、按原格式导出，还能接 MCP 让 Agent 派活。**适合谁**：翻游戏、小说、字幕、漫画，又不想每类活换一个工具的人。

| 项目 | 内容 |
|---|---|
| 平台 | 桌面应用（安装包见 Releases） |
| 价格 | 软件免费开源；翻译/转录/生图接口需自备密钥付费 |
| 开源协议 | AGPL-3.0 |
| 部署方式 | Releases 下载安装，配置接口后拖入文件即可 |

翻个游戏，装 Mtool 导文本。

翻本小说，换个工具。字幕用另一个，漫画图片再找生图工具，视频转录又是一套。每装一个都要重新配接口、填密钥、调术语表，翻到一半人先累趴下。

有没有一个工具能把这几类活全接了？

**AiNiee** 干的就是这件事：文本、图片、音频、视频四类翻译收进一个界面，一拖一点，三步走完。这篇按官方 README 讲清楚它能吃什么、怎么上手、哪些活还得别的工具配合。

![AiNiee 文本翻译界面](/images/ainiee-shot1.webp)

*AiNiee 文本翻译界面：书籍、文档、字幕、游戏文本等项目类型一屏选齐（图源：官方仓库 NEKOparapa/AiNiee）*

## 四类翻译，一个界面真能全包？

它不是只做"文本翻译"然后硬套其他格式，而是四类各有独立流程：

- ✅ **文本翻译**：游戏文本（Mtool、Ren'Py、Translator++、ParaTranz、VNText、SExtractor 导出的）、Epub/TXT 小说、PDF/Word/MD/PPT 文档、Srt/Ass/Vtt/Lrc 字幕，还有 I18Next/.trans/Po/CSV 数据
- ✅ **图片/漫画翻译**：整图识别 + 生成式嵌字翻译，直接输出译图
- ✅ **音频翻译**：语音识别转录成带时间戳的字幕，翻译、试听校对，导出单语或双语字幕
- ✅ **视频翻译**：自动提取音轨、转录、翻译，在画面里同步校对双语字幕

真正省事的地方在两个细节：**一键提取术语表**，配合 AI 术语表、上下文关联、角色与背景设定，让专有名词前后一致；**按原格式导出**，翻完不用自己重新排版。

特别注意：视频翻译是 2026 年 11 月才加进来的能力，README 的提交记录里能看到这条更新。

## 三步就能开跑

README 把流程压到了三步：

```
步骤A 配置翻译接口（填入你的模型密钥，翻译/转录/生图都要用）
   ↓
步骤B 把原文文件单独放一个新文件夹，拖进窗口
   ↓
步骤C 点开始，等任务完成
```

小说、字幕、文档、音频、漫画、视频可以直接拖进去翻。**游戏是例外**——游戏文本得先用 Mtool、Translator++、Ren'Py SDK 这类工具提取出来，再交给 AiNiee。README 里给了这三种工具的图文和视频教程，新手推荐从 Mtool 入手，上手最简单。

接口按你自己的需求配：DeepSeek、Ollama、LM Studio 都有对应的 Wiki 说明，也能接本地模型。翻译接口需要付费使用——这点 README 写得很直白，没有"完全免费"的误导。

## 让 AI 自己派翻译活

这是我觉得最有意思的一层：AiNiee 提供 MCP 服务，接进 ChatGPT、OpenCode、DeepSeek Harness 这类支持 MCP 的 Agent 客户端后，你可以用大白话派活：

- "把这个文件夹里的小说翻译成中文，导出到指定目录。"
- "把这些漫画图片中的文字翻成中文，生成 PNG 译图。"
- "将这段播客转录并翻译成中文，导出双语 SRT 字幕。"
- "提取这个视频的音轨并翻译语音，导出双语字幕文件。"

Agent 通过 MCP 调用它的翻译、转录、生图能力，提交任务、查进度、拿导出结果。如果你已经在用编码 Agent，这个口子能把翻译塞进现有工作流。

## 它适合谁，不适合谁

**适合**：

- ✅ 游戏玩家，想给没有官方中文的游戏做翻译补丁
- ✅ 看生肉视频/播客，想要双语字幕
- ✅ 需要处理大批量文档、字幕，在意术语一致性
- ✅ 已经在用 Agent，想让翻译也能被自然语言调度

**要想想**：

- 接口要自己配、要付费，不是装完就能白嫖
- 游戏翻译这一步绕不开文本提取工具，多一道工序
- 图片翻译靠生图模型重绘，原图细节和排版未必一比一保留
- AGPL-3.0 协议——如果你要拿它做闭源商业产品，先看清协议义务

## 资源

- 项目仓库：https://github.com/NEKOparapa/AiNiee
- 下载 Releases：https://github.com/NEKOparapa/AiNiee/releases
- 中文 Wiki：https://github.com/NEKOparapa/AiNiee/wiki
- DeepSeek 接口配置：https://github.com/NEKOparapa/AiNiee/wiki/%E5%9C%A8%E7%BA%BF%E6%8E%A5%E5%8F%A3%E2%80%90Deepseek
- MCP 功能说明：https://github.com/NEKOparapa/AiNiee/wiki/%E5%8A%9F%E8%83%BD%E2%80%90REST%E4%B8%8EMCP
- MCP 连接配置：https://github.com/NEKOparapa/AiNiee/blob/main/Backend/MCP.md

数据来自官方 README，核对日期 2026-12-08（6.6k star，AGPL-3.0，最近提交 2026-12-05）。先拿一个 EPUB 或几集字幕试试水，跑通了再上游戏。

## 常见问题

### AiNiee 免费吗？

软件本身免费开源（AGPL-3.0），但翻译、转录、生图要调用你自己的模型接口，接口费用自付；接本地模型（如 Ollama、LM Studio）可以省掉这笔钱。

### AiNiee 怎么安装、怎么上手？

去仓库 Releases 下载安装包，配置好翻译接口密钥，把原文文件单独放一个新文件夹拖进窗口，点开始即可。游戏文本是例外，要先用 Mtool、Translator++ 等工具提取出来再交给它。

### AiNiee 有中文界面和中文文档吗？

有，界面是中文的，仓库还带中文 Wiki，DeepSeek 等接口的配置、MCP 功能说明都有中文教程。

## 相关推荐

- [硅基流动 SiliconFlow 是什么？一文读懂](/article/siliconflow-intro/)
- [肖恩AI 免费 API 中转：注册送 7000 额度](/article/shawn-ai-free-api/)
- [Agent Skills 和 MCP 有什么区别？](/article/agent-skills-vs-mcp/)
