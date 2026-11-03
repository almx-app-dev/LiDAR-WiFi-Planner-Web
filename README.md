# LiDAR WiFi Planner Website

This repository contains the official product website for **LiDAR WiFi Planner**, an iOS and macOS app for LiDAR-based Wi-Fi site surveys, measured heat maps, controller-assisted diagnostics, and professional handover reports.

Product homepage: [https://lidar-wifi-planner.almx.cc](https://lidar-wifi-planner.almx.cc)

The site provides the public pages linked from App Store Connect:

- [Product overview and guide](https://lidar-wifi-planner.almx.cc/product.html)
- [Support](https://lidar-wifi-planner.almx.cc/support.html)
- [Privacy Policy](https://lidar-wifi-planner.almx.cc/privacy.html)
- [Terms of Use](https://lidar-wifi-planner.almx.cc/terms.html)

## About this site

This is a small static GitHub Pages site with no build step. Page text and translations live in `site.js` and `product.js`, then render at runtime based on the visitor's browser language or manual selection. Ten languages are supported: Traditional Chinese, English, German, French, Spanish, Italian, Brazilian Portuguese, Japanese, Korean, and Simplified Chinese.

## Files

- `index.html` — landing page
- `product.html` / `product.js` — product guide and its generated interface mockups
- `support.html` — support and contact
- `privacy.html` — privacy policy
- `terms.html` — terms of use
- `site.js` — localized content and language routing for the support and legal pages
- `address.js` — one address per language (`?lang=`): canonical link, description tag and language-keeping links; loaded before `site.js` / `product.js`
- `sitemap.xml` / `robots.txt` — every page in every language, for search engines
- `store.js` — translated labels for the App Store links, the website-statistics notice on the privacy page, and the Cloudflare Web Analytics loader (no cookies; skipped for Do Not Track, Global Privacy Control and local previews)
- `styles.css` — shared styling (light/dark, glass cards, layout)
- `assets/` — background artwork

Each page is a thin shell whose header, language and theme selectors, and `#content` article are populated from `site.js` at runtime. The support, privacy, and terms pages also carry a static English copy of their content inline, so they remain readable for clients and crawlers that do not run JavaScript.

## Editing content

Text is organized by language and page in the `translations` object in `site.js` (`meta` rows and `sections` per page). Update each supported language; there is nothing to compile. When changing the support, privacy, or terms copy, update the matching static block in that page's HTML so the no-JavaScript version stays in sync.

## Search engines

Each page has one address per language: the plain address is the English version (and the default for visitors whose browser asks for another language), and `?lang=<code>` names one of the other nine (`zh-Hant`, `zh-Hans`, `ja`, `ko`, `de`, `fr`, `es`, `it`, `pt-BR`). Every page lists all of its language addresses in `<head>` (`hreflang`, plus `x-default` for the plain address). `address.js` makes the page show the language the address names, sets the canonical link to the address of the language on screen (without campaign or referral parameters), keeps `?lang=` on the site's own links when the address or the menu named the language, and fills the description tag with the page summary in that language (English keeps the hand-written one). When a language or a page is added, update `siteLanguages` / `sitePagePaths` in `address.js`, the `hreflang` lines of every page, and `sitemap.xml`.

## Deployment

GitHub Pages serves the `main` branch as-is; `.nojekyll` keeps files unprocessed. A push to `main` goes live within about a minute.
