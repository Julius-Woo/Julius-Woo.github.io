# Jiaao Wu — Academic Homepage & Research Blog

Built with **Astro 5** (static MPA, zero client-side UI framework overhead) and modern Web Platform standards (`modern-web-guidance`).

## Quick Start

```bash
npm install
npm run dev      # Start local dev server (http://localhost:4321)
npm run check    # TypeScript & Astro template checks
npm run build    # Build production static site into dist/
npm run preview  # Preview the production build locally
```

## Publishing Blog Posts

1. Create a new Markdown file in `src/content/blog/`, e.g. `src/content/blog/my-new-post.md` (or copy `src/content/blog/_draft-template.md`).
2. Add frontmatter at the top:

```markdown
---
title: "Your Post Title"
description: "A concise one-sentence summary shown on the blog index and RSS feed."
date: 2026-12-03
tags: ["agents", "verification"]
lang: "en"      # Use "zh-CN" for Chinese posts
draft: false    # Set true to keep unpublished
---

Write Markdown here. Inline math like $E = mc^2$ and display math:

$$
\mathcal{L}(\theta) = \mathbb{E}[r(x, y)]
$$

are rendered statically at build time via KaTeX with zero external CDN requests.
```

3. Run `npm run dev` to preview, then commit & push. Published posts automatically appear in:
   - Homepage **Writing** section (latest 3 posts)
   - `/blog/` archive with tag filtering
   - `/rss.xml` RSS feed & `/sitemap-index.xml`

## Updating Academic Info & Portrait

- **Profile, news, education, honors, service**: edit `src/data/profile.ts`.
- **Adding a portrait**: place `portrait.jpg` (or `.webp` / `.png`) in `public/assets/` and set `portraitSrc: '/assets/portrait.jpg'` in `src/data/profile.ts`. The hero layout automatically adapts via CSS `:has(> .portrait)`.
- **Publications & BibTeX**: edit `src/data/publications.ts` and drop figure images into `public/assets/`.

## Deployment

- **GitHub Pages**: Push this `website/` directory as your `Julius-Woo.github.io` repository and enable **Settings → Pages → Source: GitHub Actions**. The included `.github/workflows/deploy.yml` builds and deploys automatically.
- **Cloudflare Pages / Netlify**: Build command `npm run build`, output directory `dist`. `public/_headers` automatically applies the full HTTP security header suite (CSP + `frame-ancestors 'none'`, Trusted Types, HSTS, COOP, CORP, Permissions-Policy, Referrer-Policy).
