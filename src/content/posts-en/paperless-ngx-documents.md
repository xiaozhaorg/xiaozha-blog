---
title: "Invoices and Contracts Buried in a Drawer? Paperless-ngx Makes Every Scan Searchable"
pubDatetime: "2026-12-29T06:00:00.000Z"
description: "Warranty cards, invoices, contracts, medical reports — useless for months, then impossible to find when you need them. Paperless-ngx is an open-source, self-hosted document management system: drop in a scan and it runs OCR, tags it and indexes it, so a keyword search in your browser finds it years later, with files kept on your own disk."
author: 小吒
tags:
  - open source
  - document management
  - self-hosted
  - OCR
draft: false
ogImage: "/images/paperless-ngx-documents-en-real.webp"
coverAlt: "Paperless-ngx turning scanned paper into a searchable archive"
zhSlug: "paperless-ngx-documents"
---

You know the drawer. Invoices, warranty cards, the rental contract, medical reports, utility bills, all stuffed in together. You ignore it for months, then the day you need a receipt for reimbursement or a warranty claim, you dig for half an hour and still come up empty. Scanning everything to PDF does not fix it either when every file is named "scan001.pdf" and finding anything is guesswork.

Paperless-ngx exists for exactly this. It is an open-source, self-hosted document management system with a one-line pitch: turn your physical documents into a searchable online archive so you can keep less paper. Your files live on your own machine, so contracts and invoices never get uploaded to anyone's cloud.

## Drop it in, it files itself

The workflow is deliberately boring: drag a scan, a phone-shot PDF or an image into the web interface, or drop it into the consumption folder it watches (a scanner can save straight there), and it handles the rest:

- **OCR**: image-only scans get recognized and indexed, so searching for any word that appears in the document — a company name, an amount — pulls the file up. Born-digital PDFs that already have a text layer skip the redundant work
- **Automatic filing**: documents are organized by tags, correspondents (who the document came from — a bank, a landlord) and document types (invoice, contract, warranty card). It learns from what you have already archived and starts assigning tags and types to new arrivals on its own
- **Full-text search**: open the web UI in your browser, type a keyword, done. No more remembering which folder anything lives in

Format support covers daily life: PDFs, common images and plain text work out of the box, while Word, Excel and PowerPoint files need the optional Tika integration switched on. Email attachments can be pulled in automatically by rule, which is perfect for e-invoices.

[PDFCraft](/en/article/pdfcraft-browser-pdf-tools), which I wrote about earlier, is a toolbox for fixing one PDF right now. Paperless-ngx is the filing cabinet: one answers "edit this document", the other answers "how will I find any of my documents ever again".

## Installing: Docker is the way, mind the OCR language

The project recommends Docker Compose, and there is an interactive install script that asks a few questions, generates the config, pulls the image and creates your admin account. If you have a NAS or an always-on mini-PC, you install it once and use it for years. It even runs on a Raspberry Pi, though bulk OCR is CPU work, so do not expect speed there.

One catch worth knowing upfront: **the OCR language defaults to English**. If your documents are in another language, set `PAPERLESS_OCR_LANGUAGE` accordingly when you deploy (combinations like `chi_sim+eng` work for mixed Chinese and English), and declare any extra language packs in `PAPERLESS_OCR_LANGUAGES` so they get installed. Configure it once and forget it.

The project itself is the official successor to the original Paperless and Paperless-ng, maintained by a community team and licensed under GPL-3.0, so there is no sudden paywall or abandoned-repo risk hanging over your archive. Want to poke at the interface first? There is a public demo at demo.paperless-ngx.com (login `demo` / `demo`), but demo content is reset frequently, so do not upload anything real.

## The boundary: no encryption, so choose the host carefully

The project states this plainly, and it is worth repeating: documents in Paperless-ngx are **stored in clear text, without encryption**. Think about what goes in there — ID documents, tax records, invoices, contracts, about as sensitive as files get. It should never run on an untrusted host. The safest setup is a local server in your own home with backups in place. Exposing it carelessly on a public server is moving your drawer onto the sidewalk.

Two more honest caveats. First, it solves "can I find it", but only for paper you actually scan in; working through a backlog takes an afternoon. Second, self-hosting means backups are your job. If the disk dies, nobody restores your archive for you, so keep a second copy of anything that matters.

## Who it is for

- Anyone whose invoices, contracts, warranty cards and ID scans keep piling up, and who finds things by digging
- People with a NAS or always-on device who are fine installing something with Docker once
- Anyone who would rather not upload sensitive documents to a third-party cloud drive

If you archive three documents a year, a folder with sensible file names is honestly enough.

## Get it

- Docs: [docs.paperless-ngx.com](https://docs.paperless-ngx.com), with detailed install and configuration guides
- Repository: [github.com/paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) (GPL-3.0)
- Demo: [demo.paperless-ngx.com](https://demo.paperless-ngx.com) (login `demo` / `demo`; do not upload real documents)
