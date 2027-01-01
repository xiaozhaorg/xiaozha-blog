---
title: "Excalidraw: Sketch Diagrams in Your Browser"
pubDatetime: "2027-01-01T02:23:00.000Z"
description: "Excalidraw is a free, open-source hand-drawn whiteboard: open your browser and sketch flowcharts with real-time collaboration and E2E encryption."
author: 小吒
tags:
  - open source
  - productivity
  - whiteboard
  - self-hosted
draft: false
ogImage: "/images/excalidraw-hand-drawn-whiteboard-en-real.webp"
coverAlt: "Sketching flowcharts and architecture diagrams on the Excalidraw hand-drawn whiteboard"
zhSlug: "excalidraw-hand-drawn-whiteboard"
---

> **Bottom line**: Excalidraw is a free, open-source virtual whiteboard with a hand-drawn style. Open excalidraw.com and sketch flowcharts, architecture diagrams or wireframes — no signup, no install, with real-time collaboration included. **Who it's for**: anyone who often needs to turn an idea into a diagram for others, without installing heavy software or paying for a drawing tool.

| Item | Details |
|---|---|
| Platform | Web (PWA, works offline); embeddable in your own app |
| Price | Free and open source; Excalidraw+ team workspace is paid |
| License | MIT |
| Deployment | Use the hosted site, or self-host the official Docker image excalidraw/excalidraw |

Drawing a quick flowchart the traditional way means installing professional software, facing a wall of toolbars, nudging boxes into alignment, and ending up with something that looks like a formal document. Most of the time all you need is boxes, arrows and a few words, clear enough to discuss.

Excalidraw is built for exactly that. Open the page and you get an infinite canvas: rectangles, diamonds, arrows and text drag into place, and every line has a hand-drawn wobble, so diagrams look like whiteboard sketches — which reads as approachable rather than final. It's free, open source (MIT), and needs no account.

## Why it's good

The core strength is **speed**. No splash screens, no template marketplace — just the canvas. Arrows bind to shapes and follow when you drag them; Ctrl/Cmd+arrow keys grow the next flowchart node from the current one, so you barely touch the mouse. Paste a Mermaid definition and get editable shapes; paste spreadsheet data and get a bar, line or radar chart.

Second, **collaboration without giving up privacy**. The hosted app supports real-time co-drawing with end-to-end encryption, so the server can't read your scene. Your canvas autosaves to the browser, you can share read-only links, and the PWA works offline.

Third, **exports aren't paywalled**. PNG, SVG and clipboard all work, and you can save an `.excalidraw` file (an open JSON format) to reopen and keep editing later. Public shape libraries provide ready-made icons and diagram components, so common architecture elements don't start from scratch.

For developers there's a bonus: Excalidraw is an embeddable React component, and many note and docs tools integrate it, so adding a whiteboard to your own app doesn't mean building one.

## Getting started

Simplest path: open https://excalidraw.com and draw. Interface language can be switched in the menu, with full Chinese support. When done, export PNG or SVG, or save the `.excalidraw` file as backup — note the hosted app stores your canvas in the browser, so export before switching machines or clearing site data.

To self-host, there's an official Docker image, one command:

```bash
docker run --rm -dit --name excalidraw -p 5000:80 excalidraw/excalidraw:latest
```

Then open `http://your-server:5000`. One caveat: the self-hosted version currently doesn't support share links or real-time collaboration, as the official docs state plainly. For solo drawing and your own backups self-hosting is plenty; for team collaboration, the hosted site is the easier path.

## Limits and who should skip it

- **It's not professional CAD/diagramming**: precise engineering drawings or complex UML suffer from the hand-drawn style and free layout — use draw.io or a dedicated tool there
- **No cloud canvas management on the free site**: scenes live in your browser and you archive exported files yourself. Cloud scenes, team spaces and comments are what paid Excalidraw+ sells
- **Hand-drawn isn't always appropriate**: client-facing proposals or figures printed in formal docs may look too casual — consider the occasion before exporting
- **Self-hosting has no collaboration**: the official image is a solo board; don't expect it to replace a team whiteboard out of the box

In short: for turning ideas into diagrams day to day, Excalidraw is the fastest, lightest option — free, open source, self-hostable. It trades drafting precision for "think it, draw it".

Website: https://excalidraw.com
Repository: https://github.com/excalidraw/excalidraw

## FAQ

### Is Excalidraw free?

Yes — free and open source under MIT. The hosted site needs no signup, and collaboration and sharing are free too. The paid product is Excalidraw+, adding cloud scenes, team workspaces, comments and presentations; solo drawing is fully covered by the free version.

### How do I install Excalidraw?

You don't need to: open excalidraw.com in a browser, or install it as a PWA for offline use. Self-hosting uses the official Docker image `excalidraw/excalidraw` with one command, but the self-hosted version has no real-time collaboration or share links.

### Does Excalidraw support Chinese?

Yes. The interface is localized by the community and Simplified Chinese can be selected in the menu; Chinese text input renders fine in the hand-drawn fonts.

## Related reading

- [Memos: A Self-Hosted Timeline for Your Notes](/en/article/memos-self-hosted-notes/)
- [IT-Tools: 86 Open-Source Utilities in One Box](/en/article/it-tools-dev-toolbox/)
- [Stirling PDF: A Self-Hosted PDF Toolbox](/en/article/stirling-pdf-toolbox/)
