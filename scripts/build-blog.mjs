#!/usr/bin/env node
/**
 * WEBORA Static Blog Validator & Builder (Zero Dependencies, Node 20+)
 * - Validates frontmatter across content/blog/*.md
 * - Publishes only articles with status "scheduled" or "published"
 *   whose publishDate + publishTime <= current IST (Asia/Kolkata)
 * - Outputs complete static site into ./dist
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content", "blog");
const TEMPLATES_DIR = path.join(ROOT, "templates");
const DIST_DIR = path.join(ROOT, "dist");

const ALLOWED_CATEGORIES = [
  { name: "Website Design", slug: "website-design" },
  { name: "Website Development", slug: "website-development" },
  { name: "SEO & Digital Marketing", slug: "seo-digital-marketing" },
  { name: "E-commerce Tips", slug: "ecommerce-tips" },
  { name: "Business Growth", slug: "business-growth" }
];

const ALLOWED_STATUSES = ["draft", "scheduled", "published"];

const REQUIRED_FIELDS = [
  "id",
  "slug",
  "title",
  "metaTitle",
  "metaDescription",
  "excerpt",
  "category",
  "tags",
  "author",
  "featuredImage",
  "imageAlt",
  "publishDate",
  "publishTime",
  "updatedDate",
  "status"
];

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function readSiteUrlFromConfig() {
  try {
    const scriptContent = fs.readFileSync(path.join(ROOT, "script.js"), "utf8");
    const match = scriptContent.match(/siteUrl:\s*["']([^"']+)["']/);
    if (match && match[1]) {
      return match[1].replace(/\/+$/, "");
    }
  } catch {
    // Fallback below
  }
  return "https://webora-digital.github.io/webora";
}

function getNowIstString() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());

  const map = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = p.value;
  }
  const hour = map.hour === "24" ? "00" : map.hour;
  return `${map.year}-${map.month}-${map.day} ${hour}:${map.minute}`;
}

function parseFrontmatter(raw, filename) {
  const normalized = raw.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`[${filename}] Missing valid YAML frontmatter block delimited by ---.`);
  }

  const fmText = match[1];
  const body = match[2].trim();
  const data = {};

  for (const line of fmText.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    let val = trimmed.slice(colonIdx + 1).trim();

    if (val.startsWith("[") && val.endsWith("]")) {
      const inner = val.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => item.trim().replace(/^["']|["']$/g, ""))
        : [];
    } else if (val === "true") {
      data[key] = true;
    } else if (val === "false") {
      data[key] = false;
    } else {
      data[key] = val.replace(/^["']|["']$/g, "");
    }
  }

  return { data, body };
}

function stripMarkdown(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function calculateReadingTime(markdownBody) {
  const words = stripMarkdown(markdownBody).split(" ").filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatInline(text) {
  let out = escapeHtml(text);
  // Inline code
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  // Images
  out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  // Links
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const isExternal = /^https?:\/\//i.test(url);
    return isExternal
      ? `<a href="${url}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">${label}</a>`
      : `<a href="${url}" style="text-decoration: underline;">${label}</a>`;
  });
  // Bold & Italic
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return out;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(escapeHtml(lines[i]));
        i++;
      }
      i++;
      html.push(`<pre><code>${codeLines.join("\n")}</code></pre>`);
      continue;
    }

    // Headings (# to ####)
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      const id = slugifyHeading(text);
      html.push(`<h${level} id="${id}">${formatInline(text)}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(formatInline(lines[i].trim().replace(/^>\s?/, "")));
        i++;
      }
      html.push(`<blockquote><p>${quoteLines.join(" ")}</p></blockquote>`);
      continue;
    }

    // Markdown Table
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|/.test(lines[i + 1].trim())
    ) {
      const headerCells = trimmed
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((c) => `<th>${formatInline(c.trim())}</th>`)
        .join("");
      i += 2; // skip header & separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const rowCells = lines[i]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => `<td>${formatInline(c.trim())}</td>`)
          .join("");
        rows.push(`<tr>${rowCells}</tr>`);
        i++;
      }
      html.push(`<table><thead><tr>${headerCells}</tr></thead><tbody>${rows.join("")}</tbody></table>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(`<li>${formatInline(lines[i].trim().replace(/^[-*]\s+/, ""))}</li>`);
        i++;
      }
      html.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${formatInline(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
        i++;
      }
      html.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,4}\s+|```|>|[-*]\s+|\d+\.\s+|\|)/.test(lines[i].trim())
    ) {
      paraLines.push(formatInline(lines[i].trim()));
      i++;
    }
    html.push(`<p>${paraLines.join(" ")}</p>`);
  }

  return html.join("\n");
}

function validateAndLoadArticles() {
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md")).sort();
  fs.readdirSync(CONTENT_DIR)
    .filter((f) => !f.endsWith(".md"))
    .forEach((f) => console.log(`::warning title=File ignored::content/blog/${f} does not end with .md and was ignored.`));
  const seenIds = new Set();
  const seenSlugs = new Set();
  const errors = [];
  const articles = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
    let parsed;
    try {
      parsed = parseFrontmatter(raw, file);
    } catch (err) {
      errors.push(err.message);
      continue;
    }

    const { data, body } = parsed;
    const errorsBefore = errors.length;
    if (typeof data.slug === "string") {
      data.slug = data.slug.trim().replace(/\.(md|html)$/i, "");
    }

    for (const field of REQUIRED_FIELDS) {
      if (data[field] === undefined || data[field] === "") {
        errors.push(`[${file}] Missing required frontmatter field: "${field}".`);
      }
    }

    if (data.id) {
      if (seenIds.has(data.id)) errors.push(`[${file}] Duplicate article id: "${data.id}".`);
      seenIds.add(data.id);
    }

    if (data.slug) {
      if (seenSlugs.has(data.slug)) errors.push(`[${file}] Duplicate article slug: "${data.slug}".`);
      seenSlugs.add(data.slug);
    }

    if (data.publishDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.publishDate)) {
      errors.push(`[${file}] Invalid publishDate format "${data.publishDate}" (expected YYYY-MM-DD).`);
    }

    if (data.updatedDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.updatedDate)) {
      errors.push(`[${file}] Invalid updatedDate format "${data.updatedDate}" (expected YYYY-MM-DD).`);
    }

    if (data.publishTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.publishTime)) {
      errors.push(`[${file}] Invalid publishTime format "${data.publishTime}" (expected HH:MM 24h).`);
    }

    if (data.status && !ALLOWED_STATUSES.includes(data.status)) {
      errors.push(`[${file}] Invalid status "${data.status}" (allowed: ${ALLOWED_STATUSES.join(", ")}).`);
    }

    const catObj = ALLOWED_CATEGORIES.find((c) => c.name === data.category);
    if (!catObj) {
      errors.push(`[${file}] Unknown category "${data.category}".`);
    }

    if (data.excerpt && data.excerpt.length > 200) {
      errors.push(`[${file}] Excerpt exceeds 200 characters (${data.excerpt.length}).`);
    }

    if (data.metaDescription && data.metaDescription.length > 160) {
      errors.push(`[${file}] metaDescription exceeds 160 characters (${data.metaDescription.length}).`);
    }

    if (data.metaTitle && data.metaTitle.length > 60) {
      errors.push(`[${file}] metaTitle exceeds 60 characters (${data.metaTitle.length}).`);
    }

    if (data.featuredImage) {
      const imgDiskPath = path.join(ROOT, data.featuredImage);
      if (!fs.existsSync(imgDiskPath)) {
        console.warn(`Warning: [${file}] Featured image not found at "${data.featuredImage}" (fallback card will render).`);
      }
    }

    if (errors.length > errorsBefore) continue; // skip only this broken post

    articles.push({
      id: data.id,
      slug: data.slug,
      title: data.title,
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
      excerpt: data.excerpt,
      category: data.category,
      categorySlug: catObj ? catObj.slug : "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      author: data.author || "WEBORA Editorial Team",
      featuredImage: data.featuredImage || "",
      imageAlt: data.imageAlt || data.title,
      publishDate: data.publishDate,
      publishTime: data.publishTime,
      updatedDate: data.updatedDate || data.publishDate,
      readingTime: data.readingTime || calculateReadingTime(body),
      status: data.status,
      featured: Boolean(data.featured),
      bodyMarkdown: body
    });
  }

  if (errors.length > 0) {
    console.error("Blog validation problems (these posts were SKIPPED, others still build):\n" + errors.map((e) => " - " + e).join("\n"));
    for (const e of errors) console.log(`::error title=Blog post skipped::${e}`);
  }

  return articles;
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function renderCardFallbackHtml(post) {
  const thumbHtml = post.featuredImage
    ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.imageAlt || post.title)}" width="640" height="360" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
       <div class="blog-thumb-fallback" style="display:none;"><span>${escapeHtml(post.category)}</span><strong>${escapeHtml(post.title)}</strong></div>`
    : `<div class="blog-thumb-fallback"><span>${escapeHtml(post.category)}</span><strong>${escapeHtml(post.title)}</strong></div>`;

  return `
    <article class="blog-card">
      <a href="post-${escapeHtml(post.slug)}.html" class="blog-thumb" aria-label="${escapeHtml(post.title)}">
        ${thumbHtml}
      </a>
      <div class="blog-card-body">
        <div class="meta-line">
          <span>${escapeHtml(post.category)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(post.publishDate)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(post.readingTime)}</span>
        </div>
        <h2 class="blog-card-title" style="font-size: 1.25rem;">
          <a href="post-${escapeHtml(post.slug)}.html">${escapeHtml(post.title)}</a>
        </h2>
        <p class="blog-card-excerpt">${escapeHtml(post.excerpt)}</p>
        <a href="post-${escapeHtml(post.slug)}.html" class="card-link" style="margin-top: auto;">Read Article &rarr;</a>
      </div>
    </article>
  `;
}

function getRelatedPosts(currentPost, publishedPosts) {
  const others = publishedPosts.filter((p) => p.slug !== currentPost.slug);
  const scored = others.map((p) => {
    let score = 0;
    if (p.category === currentPost.category) score += 10;
    const sharedTags = p.tags.filter((t) => currentPost.tags.includes(t)).length;
    score += sharedTags * 2;
    return { post: p, score };
  });
  scored.sort((a, b) => b.score - a.score || `${b.post.publishDate} ${b.post.publishTime}`.localeCompare(`${a.post.publishDate} ${a.post.publishTime}`));
  return scored.slice(0, 3).map((s) => s.post);
}

function build() {
  const writeRoot = process.argv.includes("--write-root");
  const siteUrl = readSiteUrlFromConfig();
  const nowIst = getNowIstString();
  console.log(`Evaluating blog articles at IST: ${nowIst}`);

  const allArticles = validateAndLoadArticles();

  const publishedPosts = allArticles
    .filter((a) => {
      if (a.status !== "scheduled" && a.status !== "published") return false;
      const pubStamp = `${a.publishDate} ${a.publishTime}`;
      return pubStamp <= nowIst;
    })
    .sort((a, b) => `${b.publishDate} ${b.publishTime}`.localeCompare(`${a.publishDate} ${a.publishTime}`));

  console.log(`Validated ${allArticles.length} articles. Publishing ${publishedPosts.length} articles.`);
  publishedPosts.forEach((p) => console.log(`Published: ${p.slug}`));
  allArticles
    .filter((a) => (a.status === "scheduled" || a.status === "published") && `${a.publishDate} ${a.publishTime}` > nowIst)
    .forEach((a) => console.log(`Scheduled (not yet due): ${a.slug} -> ${a.publishDate} ${a.publishTime} IST`));

  // Clean & prepare dist/
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  // Copy static root files (.html, style.css, script.js, robots.txt)
  const staticFiles = fs.readdirSync(ROOT).filter((name) => {
    if (name.endsWith(".html")) {
      return !name.startsWith("post-") && !name.startsWith("category-");
    }
    return ["style.css", "script.js", "robots.txt"].includes(name);
  });

  for (const file of staticFiles) {
    fs.copyFileSync(path.join(ROOT, file), path.join(DIST_DIR, file));
  }

  // Copy images/ folder if present
  copyDirRecursive(path.join(ROOT, "images"), path.join(DIST_DIR, "images"));

  const postTemplate = fs.readFileSync(path.join(TEMPLATES_DIR, "post-template.html"), "utf8");
  const categoryTemplate = fs.readFileSync(path.join(TEMPLATES_DIR, "category-template.html"), "utf8");

  // Build individual published post pages
  publishedPosts.forEach((post, index) => {
    const canonicalUrl = `${siteUrl}/post-${post.slug}.html`;
    const ogImage = post.featuredImage ? `${siteUrl}/${post.featuredImage}` : `${siteUrl}/images/blog/default.webp`;
    const articleHtml = markdownToHtml(post.bodyMarkdown);

    const featuredImageHtml = post.featuredImage
      ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.imageAlt)}" width="1200" height="675" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
         <div class="blog-thumb-fallback" style="display:none; padding: 32px;"><span style="font-size: 0.9rem;">${escapeHtml(post.category)}</span><strong style="font-size: 1.75rem;">${escapeHtml(post.title)}</strong></div>`
      : `<div class="blog-thumb-fallback" style="padding: 32px;"><span style="font-size: 0.9rem;">${escapeHtml(post.category)}</span><strong style="font-size: 1.75rem;">${escapeHtml(post.title)}</strong></div>`;

    // Prev / Next among published posts (publishedPosts sorted newest first)
    const newerPost = index > 0 ? publishedPosts[index - 1] : null;
    const olderPost = index < publishedPosts.length - 1 ? publishedPosts[index + 1] : null;

    const prevNextHtml = [
      olderPost
        ? `<a href="post-${escapeHtml(olderPost.slug)}.html" class="post-nav-card"><span style="font-size: 0.8125rem; color: var(--muted-light);">&larr; Previous Article</span><div style="font-family: var(--font-heading); font-weight: 700; margin-top: 4px;">${escapeHtml(olderPost.title)}</div></a>`
        : `<div></div>`,
      newerPost
        ? `<a href="post-${escapeHtml(newerPost.slug)}.html" class="post-nav-card" style="text-align: right;"><span style="font-size: 0.8125rem; color: var(--muted-light);">Next Article &rarr;</span><div style="font-family: var(--font-heading); font-weight: 700; margin-top: 4px;">${escapeHtml(newerPost.title)}</div></a>`
        : `<div></div>`
    ].join("\n");

    const related = getRelatedPosts(post, publishedPosts);
    const relatedSection = related.length > 0
      ? `
        <section class="section section-light">
          <div class="container">
            <div class="section-header">
              <span class="section-kicker">Keep Reading</span>
              <h2>Related Guides</h2>
            </div>
            <div class="grid-3">
              ${related.map(renderCardFallbackHtml).join("\n")}
            </div>
          </div>
        </section>
      `
      : "";

    const blogPostingLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      image: ogImage,
      datePublished: `${post.publishDate}T${post.publishTime}:00+05:30`,
      dateModified: `${post.updatedDate}T${post.publishTime}:00+05:30`,
      author: { "@type": "Organization", name: post.author },
      publisher: { "@type": "Organization", name: "WEBORA" },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl }
    });

    const breadcrumbLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog.html` },
        { "@type": "ListItem", position: 3, name: post.category, item: `${siteUrl}/category-${post.categorySlug}.html` },
        { "@type": "ListItem", position: 4, name: post.title, item: canonicalUrl }
      ]
    });

    const rendered = postTemplate
      .replaceAll("{{META_TITLE}}", escapeHtml(post.metaTitle))
      .replaceAll("{{META_DESCRIPTION}}", escapeHtml(post.metaDescription))
      .replaceAll("{{CANONICAL_URL}}", escapeHtml(canonicalUrl))
      .replaceAll("{{OG_IMAGE}}", escapeHtml(ogImage))
      .replaceAll("{{TITLE}}", escapeHtml(post.title))
      .replaceAll("{{CATEGORY}}", escapeHtml(post.category))
      .replaceAll("{{CATEGORY_SLUG}}", escapeHtml(post.categorySlug))
      .replaceAll("{{PUBLISH_DATE}}", escapeHtml(post.publishDate))
      .replaceAll("{{UPDATED_DATE}}", escapeHtml(post.updatedDate))
      .replaceAll("{{READING_TIME}}", escapeHtml(post.readingTime))
      .replaceAll("{{AUTHOR}}", escapeHtml(post.author))
      .replaceAll("{{FEATURED_IMAGE_HTML}}", featuredImageHtml)
      .replaceAll("{{ARTICLE_HTML}}", articleHtml)
      .replaceAll("{{PREV_NEXT_HTML}}", prevNextHtml)
      .replaceAll("{{RELATED_POSTS_SECTION}}", relatedSection)
      .replaceAll("{{BLOG_POSTING_JSONLD}}", blogPostingLd)
      .replaceAll("{{BREADCRUMB_JSONLD}}", breadcrumbLd);

    fs.writeFileSync(path.join(DIST_DIR, `post-${post.slug}.html`), rendered, "utf8");
    if (writeRoot) {
      fs.writeFileSync(path.join(ROOT, `post-${post.slug}.html`), rendered, "utf8");
    }
  });

  // Build category pages
  for (const cat of ALLOWED_CATEGORIES) {
    const catPosts = publishedPosts.filter((p) => p.categorySlug === cat.slug);
    const fallbackHtml = catPosts.length > 0
      ? catPosts.map(renderCardFallbackHtml).join("\n")
      : `<div class="empty-state" style="grid-column: 1 / -1;">No published articles in ${escapeHtml(cat.name)} yet. Check back soon.</div>`;

    const renderedCat = categoryTemplate
      .replaceAll("{{CATEGORY}}", escapeHtml(cat.name))
      .replaceAll("{{CATEGORY_SLUG}}", escapeHtml(cat.slug))
      .replaceAll("{{CANONICAL_URL}}", escapeHtml(`${siteUrl}/category-${cat.slug}.html`))
      .replaceAll("{{ACTIVE_WEBSITE_DESIGN}}", cat.slug === "website-design" ? "is-active" : "")
      .replaceAll("{{ACTIVE_WEBSITE_DEVELOPMENT}}", cat.slug === "website-development" ? "is-active" : "")
      .replaceAll("{{ACTIVE_SEO_DIGITAL_MARKETING}}", cat.slug === "seo-digital-marketing" ? "is-active" : "")
      .replaceAll("{{ACTIVE_ECOMMERCE_TIPS}}", cat.slug === "ecommerce-tips" ? "is-active" : "")
      .replaceAll("{{ACTIVE_BUSINESS_GROWTH}}", cat.slug === "business-growth" ? "is-active" : "")
      .replaceAll("{{CATEGORY_POSTS_FALLBACK}}", fallbackHtml);

    fs.writeFileSync(path.join(DIST_DIR, `category-${cat.slug}.html`), renderedCat, "utf8");
    if (writeRoot) {
      fs.writeFileSync(path.join(ROOT, `category-${cat.slug}.html`), renderedCat, "utf8");
    }
  }

  // Write blog-index.json (published only)
  const indexData = publishedPosts.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    categorySlug: p.categorySlug,
    tags: p.tags,
    author: p.author,
    featuredImage: p.featuredImage,
    imageAlt: p.imageAlt,
    publishDate: p.publishDate,
    publishTime: p.publishTime,
    readingTime: p.readingTime,
    featured: p.featured
  }));
  const indexJson = JSON.stringify(indexData, null, 2);
  fs.writeFileSync(path.join(DIST_DIR, "blog-index.json"), indexJson, "utf8");
  if (writeRoot) {
    fs.writeFileSync(path.join(ROOT, "blog-index.json"), indexJson, "utf8");
  }

  // Write sitemap.xml
  const staticPagesForSitemap = staticFiles
    .filter((f) => f.endsWith(".html") && f !== "404.html" && f !== "thank-you.html")
    .map((f) => (f === "index.html" ? `${siteUrl}/` : `${siteUrl}/${f}`));
  const categoryUrls = ALLOWED_CATEGORIES.map((c) => `${siteUrl}/category-${c.slug}.html`);
  const postUrls = publishedPosts.map((p) => `${siteUrl}/post-${p.slug}.html`);

  const allUrls = [...staticPagesForSitemap, ...categoryUrls, ...postUrls];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`).join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");

  // Write rss.xml (latest 20 published posts)
  const rssItems = publishedPosts.slice(0, 20).map((p) => {
    const link = `${siteUrl}/post-${p.slug}.html`;
    const pubDate = new Date(`${p.publishDate}T${p.publishTime}:00+05:30`).toUTCString();
    return `  <item>
    <title>${escapeXml(p.title)}</title>
    <link>${escapeXml(link)}</link>
    <guid>${escapeXml(link)}</guid>
    <pubDate>${escapeXml(pubDate)}</pubDate>
    <category>${escapeXml(p.category)}</category>
    <description>${escapeXml(p.excerpt)}</description>
  </item>`;
  }).join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>WEBORA Blog</title>
  <link>${escapeXml(siteUrl)}/blog.html</link>
  <description>Practical web design, SEO, e-commerce, and growth guides from WEBORA.</description>
  <language>en-in</language>
${rssItems}
</channel>
</rss>
`;
  fs.writeFileSync(path.join(DIST_DIR, "rss.xml"), rssXml, "utf8");

  console.log(`Build complete. Static output written to ${DIST_DIR}${writeRoot ? " (and root blog pages synced)" : ""}`);
}

build();
