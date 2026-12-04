---
title: "草稿模板：如何在这里发布你的中文或英文博客"
description: "这是一个不会被发布到线上构建的草稿模板（draft: true），复制后把 draft 改为 false 即可发布。"
date: 2026-12-03
tags: ["template", "notes"]
lang: "zh-CN"
draft: true
---

复制本文件并在 `src/content/blog/` 下重命名（例如 `my-first-post.md`），将 frontmatter 中的 `draft: true` 改为 `draft: false` 即可自动出现在首页的 **Writing**、**/blog/** 列表以及 **/rss.xml** 订阅源中。

- 支持标准 Markdown 语法（表格、引用、脚注、代码块）
- 支持行内公式 `$E = mc^2$` 与块级公式 `$$...$$`（构建期静态渲染，无需加载外部 CDN）
- 中文文章设置 `lang: "zh-CN"`，英文文章设置 `lang: "en"`
