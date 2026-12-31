---
title: "Stirling PDF: A Self-Hosted PDF Toolbox"
pubDatetime: "2026-12-30T01:00:00.000Z"
description: "Stirling PDF is an open-source, self-hosted PDF toolbox: merge, split, convert and OCR on your own server, no uploads."
author: 小吒
tags:
  - open source
  - self-hosted
  - PDF
  - file tools
draft: false
ogImage: "/images/stirling-pdf-toolbox-en-real.webp"
coverAlt: "Stirling PDF processing PDF files on your own server"
zhSlug: "stirling-pdf-toolbox"
---

> **Bottom line**: Stirling PDF is a self-hostable PDF toolbox — 50+ tools (merge, split, convert, OCR, redact) running on your own machine, so contracts and invoices never go to an online site. **Who it's for**: people handling sensitive PDFs, NAS or small-server owners, and anyone batch-processing files via API.

| Item | Details |
|---|---|
| Platform | Desktop app / browser / self-hosted server; UI in 40+ languages |
| Price | Core tools free; enterprise features like SSO audit are in paid Server / Enterprise plans |
| License | Open-core (core open source, not fully MIT) |
| Setup | One Docker line to try; Compose with mounted data dirs for keeps |

Every PDF job comes with a small dilemma. Merge two contracts, shrink a scan, black out an ID number on an invoice — the task itself takes a minute, but the handy tool for it is usually some online website. Where your file goes after the upload, and how long it stays there, you have no idea. Desktop software, meanwhile, tends to be either paid or bloated like a full office suite.

Stirling PDF flips the model: the whole PDF toolbox becomes a web app you deploy yourself. The tools run on your own machine, and your files never pass through an external service.

## One toolbox for everyday PDF work

The project counts 50+ PDF tools, covering exactly the jobs that come up most:

- **Page operations**: merge, split, rotate and reorder pages, extract or delete a few
- **Conversion and compression**: convert between PDF, images and other formats, shrink big files down to emailable size
- **OCR**: turn scans into searchable, copyable text
- **Signing and redaction**: add signatures, redact sensitive content before sending — much easier to trust when it happens on your own hardware
- **Editing**: modify PDF content right in the browser

It runs three ways: as a desktop app, in the browser, or deployed on your own server. The interface speaks 40+ languages, so family members are not stuck with English menus either.

What sets it apart from "yet another PDF toolset" is automation. You can chain operations into no-code pipelines in the UI — OCR, then compress, then watermark, in one run — and nearly every tool has a matching REST API for scripts and other apps. One file is a tool; a thousand files is infrastructure.

It also pairs naturally with [Paperless-ngx](/en/article/paperless-ngx-documents), which we covered earlier: Paperless-ngx handles archiving, classification and retrieval, while Stirling PDF handles the processing before a document goes into the archive — or out the door. Redact, compress, OCR, then file it away.

![Stirling PDF main UI: PDF library on the left, tool list on the right](/images/stirling-pdf-toolbox-shot1.webp)

*Stirling PDF's main interface (source: official repo Stirling-Tools/Stirling-PDF)*

## Install: one Docker line to try it

The official quick start is a single command if you have Docker:

```bash
docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf
```

Then open `http://localhost:8080`. For a permanent setup, follow the official docs and use Compose with mounted data directories so config and logs survive container removal; the docs also cover desktop and Kubernetes installs.

## The caveats: open-core, and not exactly lightweight

Two honest warnings. First, Stirling PDF is open-core, not fully MIT-licensed: the core tools are free and open source, but enterprise features like SSO and auditing live in the paid Server / Enterprise plans. For personal and small-team use the free part is plenty, but do not expect everything for nothing.

Second, it bundles heavy components for OCR and format conversion, so the full image and its memory footprint are not small — a low-spec VPS may struggle. If you only merge and split twice a year, a desktop app or a lighter tool probably makes more sense than a service running around the clock.

And the usual self-hosting rule applies: if you expose the instance to the internet for convenience, enable login authentication and put HTTPS in front of it. A PDF service anyone can upload to, naked on the public internet, is free labor for strangers at your risk.

## Who it is for

- People who handle contracts, invoices and scans often and refuse to upload them to online tools
- NAS or home-server owners who want a handy PDF toolbox for the whole household
- Developers who need an API or pipelines for batch PDF processing

On the flip side, if you merge PDFs twice a year and do not mind online tools, deploying this is overkill — and if you need professional, layout-grade PDF editing, it is not a full Adobe Acrobat replacement.

## Get it

- Website: [stirling.com](https://stirling.com)
- Repository: [github.com/Stirling-Tools/Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF)
- Docs: [docs.stirlingpdf.com](https://docs.stirlingpdf.com) (full feature list and deployment options)

## FAQ

### Is Stirling PDF free?

The core tools are free and open source, plenty for individuals and small teams. Enterprise features like SSO and audit logs sit in the paid Server / Enterprise plans.

### How do I install it?

One Docker line to try: `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`, then open `http://localhost:8080`. For a permanent setup use Compose with mounted data directories per the official docs; desktop and Kubernetes installs exist too.

### Does it support my language?

Yes — the UI ships in 40+ languages, so family members don't have to fight English menus.

## Related

- [Paperless-ngx: Scan It In, Search It Later](/en/article/paperless-ngx-documents/)
- [PDFCraft: Browser PDF Tools, No Uploads](/en/article/pdfcraft-browser-pdf-tools/)
- [IT-Tools: 86 Open-Source Dev Tools in One Box](/en/article/it-tools-dev-toolbox/)
