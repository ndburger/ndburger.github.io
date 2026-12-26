# CLAUDE.md — Project Memory for Nate's Personal Website & PM Blog

> This file is the persistent context document for Claude Code sessions. Reference it at the start of every session.

---

## Project Overview

- **What:** Nate's personal website and product management blog, hosted on GitHub Pages.
- **Primary goals:** PM blog, resume showcase, SEO optimization, AI portfolio.
- **Stack:** Static HTML/CSS/JS — no build tools, no frameworks. Served directly by GitHub Pages.
- **Repo:** `ndburger/ndburger.github.io`

---

## File Structure

```
/
├── index.html                              # Homepage (hero, resume, AI showcase, blog preview)
├── blog/
│   ├── index.html                          # Blog listing page
│   ├── template.html                       # Blog post template (copy for new posts)
│   ├── build-vs-buy-ai-product-decisions.html # Post: Build vs buy for AI products
│   ├── wms-product-management-prioritization.html # Post: WMS prioritization by operational impact
│   └── agile-teams-organized-by-product.html # Post: Agile teams by product, not project
├── assets/
│   ├── css/
│   │   └── styles.css                      # All styles — implements STYLE_GUIDE.md
│   ├── js/
│   │   └── main.js                         # Theme toggle, mobile nav, scroll animations
│   └── images/                             # All images — use descriptive filenames for SEO
├── sitemap.xml                             # XML sitemap for search engines
├── robots.txt                              # Robots directive
├── CLAUDE.md                               # This file — project memory
└── README.md                               # Repo readme
```

---

## Design System

**Follow `STYLE_GUIDE.md`** (Nate's brand guide) for logo use, colors, type and components. `assets/css/styles.css` implements it with the same variable names (`--green`, `--dark-green`, `--cream`, `--sage`, `--muted`, `--muted-light`). There is no dark mode.

- Headings: Gloock, sentence case, 24px or larger, weight 400 only. Everything else: Instrument Sans 400/500/600.
- Sections alternate cream and sage (`.band` / `.band.alt`); green is the home hero, dark green is the footer.
- Hairlines and unvisited map areas use `--muted-light`. Do not add colors, gradients or heavy shadows.
- Blog post headings are slightly smaller than the guide's maximums so long titles fit the reading column.

---

## Key Conventions

### SEO Requirements (every page)

Every page **must** include:

1. `<title>` — unique, keyword-rich, under 60 characters
2. `<meta name="description">` — unique, under 160 characters
3. Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
4. Twitter Card tags: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
5. JSON-LD structured data appropriate to the page type:
   - Homepage: `Person` or `WebSite`
   - Blog index: `Blog`
   - Blog post: `BlogPosting`
   - Resume: `Person` with `hasOccupation`
6. Canonical URL: `<link rel="canonical" href="...">`

### Blog Posts

- All blog posts live in `/blog/` as individual HTML files.
- Filenames are URL-friendly slugs: `my-post-title.html`.
- Each post must target at least one primary keyword and one secondary keyword.

### Images

- All images go in `/assets/images/`.
- Use descriptive, SEO-friendly filenames (e.g., `warehouse-management-system-dashboard.webp`).
- Always include `alt` text.
- Prefer `.webp` format for performance; include fallbacks if needed.

### CSS

- Mobile-first responsive approach.
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1200px (xl).
- No external CSS dependencies unless absolutely necessary.

### JavaScript

- Minimal — only for theme toggle, mobile nav, and light interactions.
- No frameworks or libraries unless absolutely necessary.

---

## Content Strategy / SEO Keywords

### Primary Keywords

- product management
- AI product management
- warehouse management systems
- workflow automation
- WMS product manager

### Secondary Keywords

- PRD writing
- business requirements analysis
- AI-assisted development
- extensible architecture
- Jira Product Discovery

### Keyword Usage Rules

- Every new page or blog post should target **at least one primary** and **one secondary** keyword.
- Use the primary keyword in the `<title>`, `<h1>`, and meta description.
- Use secondary keywords naturally in subheadings and body content.
- Include keywords in image alt text where relevant.

---

## Blog Post Workflow

### Creating a New Blog Post

1. **Copy the template:** Duplicate `blog/template.html` and rename it with a URL-friendly slug (e.g., `blog/ai-product-management-guide.html`).
2. **Update metadata:**
   - Set a unique `<title>` (include target keyword, under 60 chars).
   - Write a `<meta name="description">` (include target keyword, under 160 chars).
   - Fill in all Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`).
   - Fill in all Twitter Card tags.
   - Update the JSON-LD `BlogPosting` schema with title, description, datePublished, author, and image.
   - Set the canonical URL.
3. **Write the content:**
   - Use the target primary keyword in the `<h1>` and intro paragraph.
   - Use secondary keywords in subheadings and body naturally.
   - Add images to `/assets/images/` with descriptive filenames and alt text.
4. **Add to blog index:** Add a new card entry to `blog/index.html` with the post title, date, excerpt, and link.
5. **Update sitemap:** Add a `<url>` entry to `sitemap.xml` with the new post URL and date.
6. **Test locally:** Open in browser, verify responsive layout, check all links, validate meta tags.

### New Blog Post Checklist

- [ ] File created from template in `/blog/`
- [ ] `<title>` set (unique, keyword-rich, < 60 chars)
- [ ] `<meta name="description">` set (< 160 chars)
- [ ] Open Graph tags filled in
- [ ] Twitter Card tags filled in
- [ ] JSON-LD `BlogPosting` schema complete
- [ ] Canonical URL set
- [ ] Content written with target keywords
- [ ] Images added to `/assets/images/` with alt text
- [ ] Card added to `blog/index.html`
- [ ] Entry added to `sitemap.xml`
- [ ] Tested on mobile and desktop

---

## Current Status / Roadmap

### Completed

- [x] Repository created
- [x] CLAUDE.md project memory established
- [x] Homepage (`index.html`) — hero, resume, AI showcase, blog preview sections
- [x] Global stylesheet (`assets/css/styles.css`) — mobile-first, dark mode default
- [x] JavaScript (`assets/js/main.js`) — theme toggle, mobile nav, scroll animations, back-to-top
- [x] Dark/light theme toggle with localStorage persistence
- [x] Blog index page (`blog/index.html`)
- [x] Blog post template (`blog/template.html`)
- [x] Blog post: "How I Use AI to Write Better PRDs"
- [x] Blog post: "Building Extensible Product Architectures for WMS"
- [x] Blog post: "From BRAD to PRD: My Framework for Turning Business Requirements into Shipping Products"
- [x] AI Showcase section with 4 project cards
- [x] Resume / Experience section with skills and timeline
- [x] `sitemap.xml`
- [x] `robots.txt`
- [x] `README.md` with project docs and blog post instructions
- [x] Full SEO: meta tags, Open Graph, Twitter Cards, JSON-LD on every page

### Planned

- [x] Favicon
- [ ] Professional headshot (replace placeholder)
- [ ] Real project screenshots for AI showcase cards
- [ ] Resume PDF download (replace placeholder link)
- [ ] Google Analytics integration
- [ ] RSS feed (`feed.xml`)
- [ ] Newsletter signup form
- [ ] Additional blog posts
- [ ] Custom domain + CNAME file
- [ ] OG image (`assets/images/og-image.png`)

---

## Session Notes

> Append a dated entry after each Claude Code session documenting what was changed or added.

### 2026-02-17 — Session 1

- **Created `CLAUDE.md`** — Initial project memory file with all sections.

### 2026-02-17 — Session 2 (Full Site Build)

- **Built complete site from scratch** — all static HTML/CSS/JS, no frameworks.
- **`index.html`** — Homepage with hero section (headline, description, CTA), resume/experience section (timeline + skill tags), AI showcase (4 project cards), blog preview (3 post cards), sticky header, footer.
- **`assets/css/styles.css`** — Full stylesheet with CSS custom properties, dark mode default, light mode override, mobile-first responsive design (breakpoints: 640/768/1024/1200px), scroll animations, blog post layout, print styles.
- **`assets/js/main.js`** — Theme toggle (localStorage), mobile nav hamburger, IntersectionObserver scroll animations, back-to-top button, active nav link highlighting.
- **`blog/index.html`** — Blog listing page with 3 post cards.
- **`blog/template.html`** — Blog post template with clearly marked placeholder sections for metadata and content.
- **`blog/ai-powered-prds.html`** — Full blog post with substantive content about AI-powered PRD writing workflows.
- **`blog/extensible-product-architectures.html`** — Full blog post about extensible architecture patterns for WMS.
- **`blog/brad-to-prd-framework.html`** — Full blog post about the BRAD-to-PRD translation framework.
- **`sitemap.xml`** — XML sitemap with all 5 pages.
- **`robots.txt`** — Allow all, sitemap reference.
- **`README.md`** — Project documentation with structure, blog post instructions, tech stack.
- **Updated `CLAUDE.md`** — Filled in all design system values (colors, typography, spacing), updated file structure, marked roadmap items complete.

### 2026-11-01 — Session 3 (Remove fabricated content)

- **Rule going forward:** only publish facts Nate has confirmed. No invented employers, dates, metrics, projects, or anecdotes.
- **`index.html`** — Removed invented job history, dates, "30% reduction" stat, the four-card AI Showcase section (and its nav links), dead resume download link, and blog card dates. Resume section is now a minimal, undated entry awaiting real details.
- **Blog posts** — Removed fabricated stats (6h→2.5h), publish dates, "real examples", and experience-duration claims; retitled "...in Half the Time" post to drop the unverified claim.
- **Pending from Nate:** real resume details (employers, titles, dates, accomplishments), real projects for a showcase, headshot, resume PDF, real post dates.

### 2026-11-01 — Session 3 (continued)

- **Resume** — Replaced placeholder with real experience/education from Nate's resume PDF. Phone and email intentionally not published.
- **Headshot** — Added `assets/images/nate-burger-headshot.jpg` to hero.
- **Blog** — Replaced the three AI-written posts with posts grounded only in resume facts: `build-vs-buy-ai-product-decisions`, `wms-product-management-prioritization`, `agile-teams-organized-by-product`. Specific claims come from the resume; advice sections are general guidance and need Nate's review. Posts have no publish dates yet.

### 2026-12-26 — New logo

- **This repo is the live site** (`master`; nateburger.com goes here). `ndburger/testt` is an older copy.
- **Logo files** — Final set in `assets/images/logo/`. Use as they are: green initials in the header, cream initials in the footer, favicon file for the browser tab, `apple-touch-icon.png` for phone home screens.
- **Cache** — Stylesheet links carry `?v=5`; bump it when the CSS changes.

### 2026-12-26 — Style guide applied

- Rewrote `styles.css` from `STYLE_GUIDE.md`; removed leftovers from older designs. New fonts, palette, green hero, sage alternate sections, contact buttons.
- Headings and post titles are in sentence case. Wording is unchanged.
- Branded the 404 page and regenerated `og-image.png` in the new fonts and colors.
- Homepage welcome changed to "Supply chains are complicated. The software shouldn't be." Position Nate around **supply chain tech**, not just warehouses.
- SEO: Person/ProfilePage structured data, shorter titles that include Nate's name, bylines, corrected sitemap dates, `noindex` on the post template. A Chicago actor shares Nate's name, so keep "senior product manager", "Logiwa" and "supply chain" next to it.
- "Nearly a decade" is based on the resume starting February 2017; it can become "a decade" from February 2027.
