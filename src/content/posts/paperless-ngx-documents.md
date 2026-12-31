---
title: "Paperless-ngx 文档归档：扫进来就能搜"
pubDatetime: "2026-12-29T06:00:00.000Z"
description: "Paperless-ngx 开源自托管文档管理：发票合同扫描件 OCR 建索引，自动分类，全文搜索秒找到。"
author: 小吒
tags:
  - 开源工具
  - 文档管理
  - 自托管
  - OCR
draft: false
ogImage: "/images/paperless-ngx-documents-real.webp"
coverAlt: "Paperless-ngx 把扫描件变成可搜索档案示意图"
enSlug: "paperless-ngx-documents"
---

> **一句话结论**：Paperless-ngx 是开源自托管的文档档案柜，扫描件扔进去自动 OCR、分类，之后搜任意关键词就能找到，文件不出自己的机器。**适合谁**：发票、合同、保修卡越攒越多，又有 NAS 或常开设备愿意 Docker 装一次的人。

| 项目 | 内容 |
| --- | --- |
| 平台 | Web（浏览器访问，自托管服务端） |
| 价格 | 免费开源 |
| 开源协议 | GPL-3.0 |
| 部署方式 | Docker Compose（官方推荐，另有交互式安装脚本） |

家里那个抽屉你肯定有：发票、保修卡、租房合同、体检报告、水电费单，全塞在一起。平时一年用不上两次，真到报销、保修、续约的时候，翻半小时还不一定找得到。扫描成 PDF 存进电脑也没好多少，文件名全是「扫描001.pdf」，找起来照样靠猜。

Paperless-ngx 解决的就是这件事。它是开源自托管的文档管理系统，定位一句话：把纸质文件变成可以搜索的线上档案，少留纸。文件存在你自己的机器上，不用把合同发票上传给任何云服务。

## 扔进去，它自己整理

用法很简单：扫描件、手机拍的 PDF、图片，拖进网页界面，或者丢进它盯着的 consume 文件夹（扫描仪可以直接往这个文件夹里存），剩下的它自动干：

- **OCR 识别**：没有文字层的扫描件会被识别出文字并建索引，之后搜文档里出现过的任何词——比如某家公司的名字、某个金额——都能把这份文件捞出来。本来就有文字层的电子 PDF 不用重复识别
- **自动分类**：它用标签、通信方（这份文件来自谁，比如某家银行、某个房东）、文档类型（发票、合同、保修卡）三个维度组织文档，还能从你已经归档的文件里学习，之后新进来的文件自动匹配标签和类型，越用越准
- **全文搜索**：在浏览器里打开它的网页，关键词一搜就定位，不用再记文件存在哪个文件夹

支持的格式也够日常：PDF、常见图片、纯文本直接收；Word、Excel、PowerPoint 这类 Office 文档需要开启可选的 Tika 集成。邮箱里的附件也能按规则自动收进来，电子发票这种最适合。

!Paperless-ngx 文档列表界面，卡片带标签与文档类型

*Paperless-ngx 文档列表界面。图源：[官方文档](https://docs.paperless-ngx.com)*

![Paperless-ngx 全文搜索结果界面](/images/paperless-ngx-documents-shot2.webp)

*Paperless-ngx 搜索结果界面。图源：[官方文档](https://docs.paperless-ngx.com)*

之前写过的 [PDFCraft](/article/pdfcraft-browser-pdf-tools) 是临时处理单个 PDF 的工具箱，Paperless-ngx 则是长期档案柜：一个管「这份文件现在改一下」，一个管「我这辈子的文件以后怎么找」。

## 安装：Docker 是正道，中文要多改一处

官方推荐 Docker Compose 部署，还有一个交互式安装脚本，回答几个问题就自动生成配置、拉镜像、建管理员账号。有 NAS 或常开小主机的人，装一次就能长期用；树莓派也能跑，只是批量 OCR 时别指望快，识别本来就吃 CPU。

有个坑先说清楚：**中文 OCR 不是默认配置**。默认识别语言是英文，中文扫描件不改配置搜不出来。部署时要在环境变量里把 `PAPERLESS_OCR_LANGUAGE` 设成 `chi_sim`（中英混排用 `chi_sim+eng`），并在 `PAPERLESS_OCR_LANGUAGES` 里声明要装的中文语言包。一次配好，之后就不用管了。

项目是 Paperless 和 Paperless-ng 的官方继任者，社区团队维护，GPL-3.0 开源，不用担心突然收费或跑路。想先摸界面，官方有在线演示（账号密码都是 demo），但数据会定期重置，别传真文件。

## 边界：它不加密，所以别乱放

这点官方说得很直白，我也原样转达：Paperless-ngx 里的文件是**明文存储、没有加密**的。想想里面装的都是什么——身份证、税务记录、发票合同，全是最敏感的东西。所以它绝对不能跑在不可信的主机上，最稳妥的放法就是家里自己的服务器或 NAS，再配上备份。图省事把它裸奔在公网服务器上，等于把抽屉搬到了大街上。

另外，它解决的是「找得到」，前提是你愿意把纸扫进来，存量整理要花点功夫；自托管的备份也是自己的事，重要档案记得另存一份。

## 适合谁

- 发票、合同、保修卡、证件扫描件越攒越多，找文件靠翻的人
- 有 NAS 或常开设备，愿意用 Docker 装一次的人
- 不想把敏感文档上传到第三方云盘的人

反过来，一年就存三五份文件的人，用文件夹加个好记的文件名就够了，不用上这套。

## 常见问题

### Paperless-ngx 怎么安装？

官方推荐 Docker Compose 部署，也有交互式安装脚本，回答几个问题就自动生成配置、拉镜像、建管理员账号。有 NAS 或常开小主机装一次就能长期用，树莓派也能跑，只是批量 OCR 识别吃 CPU、别指望快。想先看界面可以用官方在线演示（账号密码都是 demo），但数据会定期重置，别传真文件。

### Paperless-ngx 免费吗？

免费，GPL-3.0 开源，社区团队维护，不用担心突然收费或跑路。成本只有你自己的机器和备份——文件明文存储、没有加密，所以要放在家里自己的服务器或 NAS 上，并另存一份备份。

### Paperless-ngx 支持中文 OCR 吗？

支持，但不是默认配置：默认识别语言是英文，中文扫描件不改配置搜不出来。部署时把环境变量 `PAPERLESS_OCR_LANGUAGE` 设成 `chi_sim`（中英混排用 `chi_sim+eng`），并在 `PAPERLESS_OCR_LANGUAGES` 里声明要装的中文语言包，一次配好之后就不用管了。

## 想要的话

- 文档：[docs.paperless-ngx.com](https://docs.paperless-ngx.com)，安装和配置都写得很细
- 仓库：[github.com/paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx)（GPL-3.0 开源）
- 演示：[demo.paperless-ngx.com](https://demo.paperless-ngx.com)（账号密码都是 demo，别传真文件）

## 相关推荐

- [Stirling PDF 自托管工具箱：文件不外传](/article/stirling-pdf-toolbox/)
- [PDFCraft 浏览器 PDF 工具箱：文件不上传](/article/pdfcraft-browser-pdf-tools/)
- [Immich 自建相册：Google Photos 免费平替](/article/immich-photo-backup/)
