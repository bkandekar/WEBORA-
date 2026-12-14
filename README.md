# WEBORA — Digital Agency Website

Static, fast, SEO-ready multi-page website for **WEBORA** built with plain HTML5, CSS3, vanilla JavaScript, and a zero-dependency Node.js scheduled blog builder for GitHub Pages.

## Folder Structure

```text
├── index.html                   # Home page
├── style.css                    # Master stylesheet (all pages & components)
├── script.js                    # Master script (config, data, header/footer, forms, blog loader)
├── services.html                # Services overview
├── website-design.html          # Service detail pages
├── website-development.html
├── ecommerce-website.html
├── landing-page-design.html
├── website-redesign.html
├── maintenance-support.html
├── portfolio.html               # Filterable portfolio
├── project-1.html ... project-6.html  # Case studies
├── about.html                   # About page
├── contact.html                 # Contact page + form
├── blog.html                    # Blog index with search & category filters
├── privacy-policy.html          # Legal pages
├── terms.html
├── 404.html                     # Custom 404 page
├── robots.txt
├── content/
│   └── blog/                    # Markdown articles (<slug>.md)
├── images/
│   └── blog/                    # Blog featured images (.webp recommended)
├── templates/
│   ├── post-template.html       # Used by build script only
│   └── category-template.html   # Used by build script only
├── scripts/
│   └── build-blog.mjs           # Zero-dependency validator & builder (outputs ./dist)
└── .github/
    └── workflows/
        └── daily-blog-publish.yml
```

## 1. Uploading Files to GitHub

1. Create a new public or private GitHub repository (for example, `webora`).
2. Upload all files and folders above while keeping `index.html`, `style.css`, and `script.js` directly in the repository root.
3. Do **not** commit a `dist/` folder—GitHub Actions builds `dist/` automatically during deployment.

## 2. Replacing Sample Data & Business Config

Open `script.js` and edit the two top blocks:

- **`WEBORA_CONFIG`** (`REPLACE WITH REAL DETAILS`):
  - Update `phone`, `phoneHref`, `whatsapp` (country code + digits, no `+`), `email`, `city`, `serviceAreas`, `social` links, `siteUrl`, `stats`, and starting `packages` prices.
  - Add your Google Analytics 4 measurement ID to `ga4Id` (leave blank to keep analytics disabled).
- **`WEBORA_SAMPLE_DATA`** (`REPLACE WITH REAL DATA BEFORE LAUNCH`):
  - Replace the 6 sample portfolio items, 3 case studies, and 4 testimonials with your verified client projects, and update the matching static HTML in `index.html` and `project-1.html` through `project-6.html`.

## 3. Setting Up Email Delivery via Web3Forms (2 Minutes)

1. Visit `https://web3forms.com`, enter `kandekarbalu8314@gmail.com`, and click **Create Your Access Key** (free, no server required).
2. Open `script.js` and paste the key into `WEBORA_CONFIG.web3formsAccessKey` (or set `WEBORA_CONFIG.formEndpoint` if using Formspree).
3. When **Request Free Consultation** is clicked, valid enquiries are submitted directly to your email and visitors are redirected to `thank-you.html` with pre-filled WhatsApp, Call, and Email options. Even before adding the key, submitting redirects cleanly to `thank-you.html` with one-tap WhatsApp and Email handoff.

## 4. Enabling GitHub Pages with GitHub Actions

1. Push your repository to the `main` branch.
2. Open your repository on GitHub and go to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Go to the **Actions** tab and run **Build and Deploy WEBORA Site** (or push any commit to `main`).

## 5. Connecting a Custom Domain

1. In GitHub **Settings > Pages > Custom domain**, enter your domain (e.g. `webora.in`).
2. Add the required `A` / `CNAME` DNS records at your domain registrar and enable **Enforce HTTPS**.
3. Update `WEBORA_CONFIG.siteUrl` in `script.js` and the `<link rel="canonical">` tags to match your custom domain.

## 6. Adding 7 New Weekly Blog Articles

1. Create one Markdown file per article inside `content/blog/` named `<slug>.md`.
2. Add the matching `.webp` featured image inside `images/blog/` (recommended size: `1200x675`).
3. Copy the required YAML frontmatter block (`id`, `slug`, `title`, `metaTitle` max 60 chars, `metaDescription` max 160 chars, `excerpt` max 200 chars, `category`, `tags`, `author`, `featuredImage`, `imageAlt`, `publishDate`, `publishTime`, `updatedDate`, `status: "scheduled"`).
4. Set consecutive `publishDate` values (e.g. Monday through Sunday) and `publishTime: "09:00"`.
5. Commit and push to `main`. The GitHub Action runs daily at **9:05 AM IST (`35 3 * * *` UTC)** and automatically publishes any article whose IST date/time has arrived.

To test the blog build locally using Node 20+:

```bash
node scripts/build-blog.mjs
```

## Pre-Launch Checklist

- [ ] Replace all `WEBORA_CONFIG` fields in `script.js` (`phone`, `whatsapp`, `email`, `city`, `siteUrl`).
- [ ] Replace all sample portfolio projects, case studies, logos, and testimonials (`WEBORA_SAMPLE_DATA`, `index.html`, `project-1.html`–`project-6.html`).
- [ ] Add real `.webp` images inside `images/blog/` matching each article's `featuredImage`.
- [ ] Set `formEndpoint` in `script.js` (or verify WhatsApp fallback).
- [ ] Enable **GitHub Actions** under **Settings > Pages > Source**.
- [ ] Test enquiry modal, contact form, WhatsApp links, and mobile sticky bar on a 360px phone screen.
- [ ] Verify `dist/sitemap.xml`, `dist/rss.xml`, and `dist/blog-index.json` after deployment.
- [ ] Run Google Lighthouse on mobile and desktop (target 90+ across Performance, Accessibility, Best Practices, and SEO).
