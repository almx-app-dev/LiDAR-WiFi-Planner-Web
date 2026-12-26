# LiDAR WiFi Planner Website

This repository contains the official product website for **LiDAR WiFi Planner**, an iOS and macOS app for LiDAR-based Wi-Fi site surveys, measured heat maps, controller-assisted diagnostics, and professional handover reports.

Product homepage: [https://lidar-wifi-planner.almx.cc](https://lidar-wifi-planner.almx.cc)

The site provides the public pages linked from App Store Connect:

- [Product overview and guide](https://lidar-wifi-planner.almx.cc/product.html)
- [Support](https://lidar-wifi-planner.almx.cc/support.html)
- [Privacy Policy](https://lidar-wifi-planner.almx.cc/privacy.html)
- [Terms of Use](https://lidar-wifi-planner.almx.cc/terms.html)

## About this site

A small static GitHub Pages site. Every page exists as its own HTML file in ten languages, complete without JavaScript: English at the plain addresses (`/`, `/product.html`), the other languages in folders (`/zh-Hant/`, `/zh-Hans/`, `/ja/`, `/ko/`, `/de/`, `/fr/`, `/es/`, `/it/`, `/pt-BR/`). Older `?lang=` addresses are forwarded.

The HTML files, `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt` are generated from sources kept outside this repository. Do not edit them by hand; the next build overwrites them. The same goes for `site.js`, `styles.css` and the icons in `assets/`.

## Files

- `index.html`: what the app does, supported devices, limits, subscriptions and questions
- `product.html`: product guide with drawn interface examples
- `support.html`, `privacy.html`, `terms.html`: support and legal pages
- `site.js`: theme and language menus, forwarding of older addresses, and the Cloudflare Web Analytics loader (no cookies; skipped for Do Not Track, Global Privacy Control and local previews)
- `llms.txt`, `llms-full.txt`: the main facts and the full English text in Markdown, for AI assistants
- `sitemap.xml`, `robots.txt`: every page in every language, for search engines
- `styles.css`, `assets/`: styling, background artwork, icons and the link preview picture

## Preview

Links start at the site root, so preview through a local server: `python3 -m http.server`, then open `http://localhost:8000/`.

## Deployment

GitHub Pages serves the `main` branch as-is; `.nojekyll` keeps files unprocessed. A push to `main` goes live within about a minute.
