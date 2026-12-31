---
title: "Mealie: Self-Hosted Recipes Without the Ads"
pubDatetime: "2026-07-21T00:00:00.000Z"
description: "Mealie is an open-source self-hosted recipe manager with web scraping, meal plans and shopping lists. Docker setup inside."
author: "Xiaozha"
tags: ["Self-Hosting", "Open Source", "Tutorial"]
draft: false
ogImage: "/images/mealie-recipe-app-en-real.webp"
coverAlt: "Blue tech lighting of cloud computing and a server room"
zhSlug: "mealie-recipe-app"
---

> **Bottom line**: Mealie is open-source, self-hosted recipe management with web import, meal planning, and shopping lists — your data, no ads. **Who it's for**: home cooks whose saved recipes are scattered everywhere and who want a weekly plan plus an automatic shopping list.

| Item | Details |
|---|---|
| Platform | Web (responsive, works in mobile browsers) |
| Price | Free and open source |
| License | AGPL-3.0 |
| Deployment | Docker Compose, mapped to port 9925 by default |

Mealie is an open-source, self-hosted recipe app that helps you manage all of your favorite recipes in one place. If you're tired of the endless ads on Xiachufang (下厨房) or Douguo (豆果美食) and want full ownership of your personal recipe collection, Mealie is the perfect replacement — your data stays on your own server, under your control.

## What Can It Do?

- **Web recipe import** with automatic parsing
- **Manual recipe creation** via a Markdown editor
- **Automatic ingredient categorization**
- **Meal planning**
- **Shopping lists**
- **Multi-user support**
- **Mobile-friendly interface**

![Mealie recipe page with ingredients, steps, and cook times](/images/mealie-recipe-app-shot1.webp)

*Mealie's recipe detail page (source: official site mealie.io)*

## Docker Deployment

## Initial Setup

- Visit `http://localhost:9925`
- Create an admin account
- Set `ALLOW_SIGNUP=false` to disable public registration

## Adding Recipes

#### Method 1: Web Import

- Copy a recipe URL from Xiachufang
- Paste it into Mealie
- Ingredients, steps, and cooking times are parsed automatically

#### Method 2: Manual Creation

- Markdown editor
- Ingredient autocomplete support
- Numbered steps

## What Else Can It Do?

- **Meal planning:** weekly and daily plans
- **Shopping lists:** auto-generated from your meal plan
- **Tag categories:** Chinese, Western, Sichuan, and more
- **Print optimization:** one recipe per page

![Mealie meal planner week view](/images/mealie-recipe-app-shot2.webp)

*Mealie's meal planner (source: official site mealie.io)*

## What Are the Best Practices?

- Save all of your everyday recipes
- Create a shared family account
- Plan the coming week's meals on Sunday
- Track ingredients by shelf life

## FAQ

### How do I install Mealie?

One Docker Compose file is enough — the full compose is in this guide. After startup, open port 9925; the first account registered becomes the admin, then turn public signup off.

### Is Mealie free?

Yes — free and open source (AGPL-3.0) when self-hosted. Interface language can be switched in Settings; imported recipe content keeps the source site's language.

### Can it import recipes from websites?

Paste a URL and Mealie parses ingredients and steps automatically. Mainstream recipe sites work well; pages that hide their HTML generally do not. Always proofread the ingredient list after import.

## Resources

- [Mealie official site](https://mealie.io/)
- [GitHub repository](https://github.com/mealie-recipes/mealie)

## Related

- [22 Self-Hosted Open Source Apps Worth Running](/en/article/self-host-apps/)
- [NAS DIY Guide: Hardware to System Setup](/en/article/nas-diy-guide/)
- [Immich Self-Hosted Photos: Google Photos Alternative](/en/article/immich-photo-backup/)

