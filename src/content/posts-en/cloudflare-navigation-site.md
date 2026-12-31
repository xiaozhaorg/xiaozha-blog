---
title: "Free Navigation Site with Pages and WebStack"
pubDatetime: "2026-09-09T00:00:00.000Z"
description: "Deploy a WebStack navigation site on Cloudflare Pages for free. No server, custom domain, tidy bookmarks."
author: "Xiaozha"
tags: ["Cloudflare", "Open Source", "Tutorial"]
draft: false
ogImage: "/images/cloudflare-navigation-site-en-real.webp"
coverAlt: "Browser navigation page showing categorized website links"
zhSlug: "cloudflare-navigation-site"
---

> **Bottom line**: The open-source WebStack navigation template plus free Cloudflare Pages hosting gives you your own bookmark start page in about half an hour, with no server or database. **Who it's for**: anyone whose browser bookmarks have become unmanageable.

| Item | Details |
|---|---|
| Platform | Pure static site (HTML/CSS/JS), works on phone and desktop |
| Price | Free (within the Pages free tier) |
| License | WebStack is MIT |
| Deployment | Fork the repo and connect it to Cloudflare Pages |

Bookmarks get messy fast. AI tools, online tools, dev resources all mixed together — finding anything takes forever.

Instead of continuing to fight with your bookmarks, build a navigation site. Today we'll set one up using Cloudflare Pages + WebStack, zero cost.

## Why Build a Personal Navigation Site?

- **Centralized management**: All常用 websites in one page
- **Access anywhere**: Open your browser on any device
- **Fully customizable**: Organize by your own categories
- **Zero cost**: No server needed, Cloudflare Pages free hosting
- **Shareable**: Generate a link for your team or friends

## What Approach Does It Use?

Using the open-source **WebStack** project — a pure static navigation site template:

- **No backend**: Pure HTML/CSS/JS, no database
- **Responsive**: Works on phone, desktop, and tablet
- **Categorized**: Multi-level categories for organization
- **Search built-in**: Quick site search to find targets

**Resources**:
![WebStack navigation UI: category sidebar with site cards](/images/cloudflare-navigation-site-shot1.webp)

*The WebStack demo navigation interface (source: official WebStackPage repo)*

- WebStack GitHub: https://github.com/WebStackPage/WebStackPage.github.io
- WebStack Hugo version: https://github.com/shenweiyan/WebStack-Hugo
- Live demo: https://webstack.cc

## How Do You Deploy It?

### Step 1: Fork the Project

1. Visit the WebStack GitHub repository
2. Click Fork to copy to your GitHub account
3. Rename the repo to your preference (e.g., `nav`)

### Step 2: Configure Cloudflare Pages

1. Log in to Cloudflare Dashboard, go to Pages
2. Click "Create a project"
3. Select "Connect to Git", authorize GitHub
4. Select the forked repo

Build config:
- **Framework preset**: Static
- **Build command**: Leave blank
- **Build output directory**: `/`

Deploy — your navigation site goes live in seconds.

### Step 3: Customize Content

Edit the config file to add your own sites:

```json
{
  "categories": [
    {
      "name": "AI Tools",
      "icon": "🤖",
      "links": [
        {
          "name": "ChatGPT",
          "url": "https://chat.openai.com",
          "description": "OpenAI chat assistant"
        }
      ]
    }
  ]
}
```

Push changes to GitHub — Cloudflare Pages auto-deploys.

## How Should You Organize Categories?

| Category | Examples |
|----------|----------|
| AI Tools | ChatGPT, Claude, Midjourney |
| Dev Tools | GitHub, VS Code, docs |
| Online Tools | Converters, calculators |
| Design | Figma, icons, color tools |
| Learning | Courses, tech blogs |
| Daily Use | Email, cloud storage, social |

## What Advanced Features Are There?

### 1. Add Search
Add a search bar with JavaScript for quick filtering.

### 2. Import Browser Bookmarks
Export your bookmarks file and parse them automatically.

### 3. Team Collaboration
Store config in a shared repo for multiple contributors.

### 4. Analytics
Add Cloudflare Analytics or Umami to track popular links.

## Which Pitfalls Should You Avoid?

1. **Build output directory**: For static sites, use `/` or `.`
2. **CSS path issues**: Check paths in config if styles are broken
3. **Search not working**: Verify JS loads correctly, check console errors
4. **Mobile layout**: Ensure responsive design works on phones

## Summary

Building a navigation site with Cloudflare Pages costs nothing and takes minutes. It's more efficient than browser bookmarks and more flexible than third-party navigation sites.

## FAQ

### Is this navigation site really free to run?

Yes. WebStack is an MIT-licensed template and Cloudflare Pages hosts it within the free tier — no server to buy; a custom domain is optional.

### Can I set it up without coding?

Yes. Fork the repo, connect it in Pages, then edit the link list in the config file. Push to GitHub and Pages redeploys automatically.

### How is it better than browser bookmarks?

It works on any device from a URL, isn't tied to one browser, categories and search follow your own habits, and you can share the link with a team.


## Related

- [Build a Free Blog on Cloudflare Workers](/en/article/cloudflare-workers-blog/)
- [22 Free Apps That Replace Paid Tools](/en/article/free-software-collection/)
- [Vercel vs Cloudflare Pages in 2026](/en/article/vercel-vs-cloudflare/)
