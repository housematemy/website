# Housemate website

The website for [housemate.my](https://www.housemate.my): services, store, online bookings and guides.

It's a static site with **no dependencies**. A small Node script turns the page templates and Markdown guides into plain HTML in `dist/`. There's nothing to install and nothing to keep updated, and it runs on Netlify, Cloudflare Pages or any static host.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
node dev.mjs        # preview at http://localhost:4321, rebuilds when you save
node build.mjs      # build the site into dist/
npm run check       # build, then check every internal link
```

## Where to change things

| To change | Edit |
| --- | --- |
| Prices, payment links, services, contact details, hours, team, projects, reviews | `site.config.mjs` |
| Guides | `src/content/guides/*.md` (one file per guide) |
| Privacy policy, terms, shipping and returns, warranty | `src/content/legal/*.md` |
| Page layouts and wording | `src/pages/*.mjs` |
| Header and footer | `src/layout.mjs` |
| Styles | `public/assets/site.css` |
| Images | `public/assets/images/` |

Anything left as `null` in `site.config.mjs` is hidden, or shown as "Price on request". Projects and reviews only appear once you add real ones.

## Writing a guide

Create a file in `src/content/guides/`. The file name becomes the URL, so `fix-wifi-dead-zones.md` becomes `/guides/fix-wifi-dead-zones/`.

```markdown
---
title: How to fix WiFi dead zones in a Malaysian home
description: One or two sentences shown in search results and on the guides page.
published: 2026-12-03
updated: 2026-12-10
category: WiFi and networking
---

Opening paragraph that answers the question straight away.

## A section heading (these make the table of contents)

Text with **bold**, *italics* and [links](/services/).

- Bullet lists
1. Numbered steps

| Tables | work |
| --- | --- |
| like | this |

> [!TIP]
> A tip box. Also available: [!NOTE] and [!WARNING].
```

Add `draft: true` to the front matter to keep a guide off the site while you work on it.

## Taking payments with HitPay

1. In the HitPay dashboard, create a **payment link** for each fixed-price item (for example, the WiFi health check, or the home server).
2. Set the link's redirect URL to `https://www.housemate.my/thank-you/`.
3. Paste the link into `hitpayLink` for that item in `site.config.mjs`, and set its `price`.

The home server shows a **Buy now** button once it has both a price and a payment link. Bookable services show a **Pay for this visit** button on the booking page.

## Deploying

**Netlify:** already configured in `netlify.toml` (build command `node build.mjs`, publish directory `dist`).

**Cloudflare Pages:** create a project from this repository with:
- Build command: `node build.mjs`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `20`

`public/_redirects` (old URLs) and `public/_headers` (security headers) work on both hosts.

## Before going live

The build prints a warning for each `[to confirm: ...]` left in the policy pages. These are business decisions (return window, warranty length, cancellation rules) to fill in and have checked before the site takes payments. Also add the business address in `site.config.mjs`.
