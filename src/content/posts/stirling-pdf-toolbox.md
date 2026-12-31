---
title: "Stirling PDF 自托管工具箱：文件不外传"
pubDatetime: "2026-12-30T01:00:00.000Z"
description: "Stirling PDF 开源自托管 PDF 工具箱，合并拆分转换 OCR 都在自己服务器上做，合同发票不用上传在线网站。"
author: 小吒
tags:
  - 开源工具
  - 自托管
  - PDF
  - 文件处理
draft: false
ogImage: "/images/stirling-pdf-toolbox-real.webp"
coverAlt: "Stirling PDF 在自己服务器上处理 PDF 文件示意图"
enSlug: "stirling-pdf-toolbox"
---

> **一句话结论**：Stirling PDF 是可自托管的 PDF 工具箱，50 多个工具（合并、拆分、转换、OCR、脱敏）在自己机器上跑，合同发票不用上传在线网站。**适合谁**：常处理敏感 PDF、家里有 NAS 或小服务器、或想用 API 批量处理文件的人。

| 项目 | 内容 |
|---|---|
| 平台 | 桌面应用 / 浏览器 / 自托管服务器，界面 40 多种语言 |
| 价格 | 核心工具免费；SSO 审计等企业功能在付费 Server / Enterprise 计划 |
| 开源协议 | open-core（核心开源，非纯 MIT 全开源） |
| 部署方式 | 一行 Docker 先跑，长期用 Compose 挂载数据目录 |

每次处理 PDF 都是一次小小的纠结：把两份合同合并、把扫描件压小一点、给发票涂掉身份证号——活儿本身一分钟搞定，但手边顺手的工具往往是某个在线网站。文件传上去之后去了哪、留多久，你一概不知道。装个桌面软件吧，又要么收费、要么臃肿得像套办公套件。

Stirling PDF 换了个思路：把整个 PDF 工具箱做成一个可以自己部署的网页应用。工具在你自己的机器上跑，文件不经过任何外部服务。

## 一个工具箱，装下日常所有 PDF 活儿

官方说它有 50 多个 PDF 工具，覆盖的正是日常最高频的那几类：

- **页面操作**：合并、拆分、旋转、重排页面，抽取或删掉其中几页
- **转换与压缩**：PDF 和图片等格式互转，把大文件压到能发邮件的体积
- **OCR**：扫描件识别成可搜索、可复制的文字
- **签署与脱敏**：加签名、涂抹（redact）敏感内容再发出去，这一步在自己机器上做，心里踏实得多
- **编辑**：直接在浏览器里改 PDF 内容

它有三种跑法：桌面应用、浏览器里用、或者部署到自己的服务器上。界面支持 40 多种语言，家里人用也不用啃英文菜单。

真正让它区别于「又一个 PDF 工具集」的是自动化：界面里可以把多个操作串成无代码流水线（pipeline），比如「OCR → 压缩 → 加水印」一次跑完；几乎每个工具也都有对应的 REST API，脚本和其他应用可以直接调用。处理一份文件是工具，处理一千份文件就是基础设施了。

和站里写过的 [Paperless-ngx](/article/paperless-ngx-documents) 正好是上下游关系：Paperless-ngx 管文档的归档、分类和检索，Stirling PDF 管文件进库之前（或发出去之前）的加工——先涂抹、压缩、OCR，再归档，链路就完整了。

!Stirling PDF 主界面：左侧 PDF 库，右侧工具列表

*Stirling PDF 的主界面（图源：官方仓库 Stirling-Tools/Stirling-PDF）*

## 安装：一行 Docker 先跑起来

官方快速开始只有一行，有 Docker 就能试：

```bash
docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf
```

然后打开 `http://localhost:8080` 就能用。长期部署建议按官方文档用 Compose 并挂载数据目录，配置和日志才不会随容器删除而消失；文档里也有桌面版和 Kubernetes 的装法。

## 边界：open-core，资源占用也不小

两个实话先说在前面。第一，Stirling PDF 是 open-core 模式，不是纯粹的 MIT 全开源：核心工具免费开源，但 SSO 审计这类企业级功能在付费的 Server / Enterprise 计划里。个人和小团队用免费部分绰绰有余，但别指望所有功能都白拿。

第二，它集成了 OCR、格式转换等一堆重型组件，完整镜像体积和内存占用都不算小，跑在低配小鸡上可能会吃力。只是偶尔合并拆分的话，本地桌面版或者轻量工具可能更合适，没必要为一年用三次的需求常开一个服务。

另外和所有自托管服务一样：如果要把实例放到公网方便随时用，务必开登录认证、套 HTTPS 反向代理——一个谁都能上传文件的 PDF 服务裸奔在公网，等于给别人免费打工还担风险。

## 适合谁

- 经常处理合同、发票、扫描件，不想把文件传给在线网站的人
- 有 NAS 或小服务器，想给家里人也提供一个顺手 PDF 工具的人
- 需要用 API 或流水线批量处理 PDF 的开发者

反过来，一年只合并两次 PDF、也不在意上传在线工具的，没必要专门部署它；需要专业排版级 PDF 编辑的，它也不是 Adobe Acrobat 的完全替代。

## 想要的话

- 官网：[stirling.com](https://stirling.com)
- 仓库：[github.com/Stirling-Tools/Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF)
- 文档：[docs.stirlingpdf.com](https://docs.stirlingpdf.com)（完整功能列表和部署方式都在这里）

## 常见问题

### Stirling PDF 免费吗？

核心工具免费开源，个人和小团队够用。SSO、审计这类企业级功能在付费的 Server / Enterprise 计划里，别指望所有功能都白拿。

### 怎么安装？

一行 Docker 就能试：`docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`，打开 `http://localhost:8080` 即用。长期部署按官方文档用 Compose 并挂载数据目录，也有桌面版和 Kubernetes 装法。

### 有中文界面吗？

有，界面支持 40 多种语言，家里人用也不用啃英文菜单。

## 相关推荐

- [Paperless-ngx 文档归档：扫进来就能搜](/article/paperless-ngx-documents/)
- [PDFCraft 浏览器 PDF 工具箱：文件不上传](/article/pdfcraft-browser-pdf-tools/)
- [IT-Tools 开源工具箱：86 个小工具一次装齐](/article/it-tools-dev-toolbox/)
