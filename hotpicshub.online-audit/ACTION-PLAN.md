# Prioritized SEO Action Plan: hotpicshub.online

This action plan is sorted by immediate impact and technical urgency.

---

## Phase 1: Immediate Fixes (1–2 Hours)

| Priority | Task | Location | Impact |
|---|---|---|---|
| **Critical** | **Fix 307 Temporary Redirects**<br>Add `permanent: true` (308) for `/celebrities` and `/creators` in `next.config.mjs`. | `next.config.mjs` | Consolidates PageRank and resolves indexation splitting between singular and plural URLs. |
| **High** | **Fix Typos in H1 & Meta Descriptions**<br>Replace `'1,000 of'` with `'1,000s of'` or `'Thousands of'`. | `components/explore-app.tsx`<br>`app/(public)/page.tsx` | Fixes grammatical error in live Google SERP snippets and browser title bars. |
| **High** | **Set LCP `fetchpriority="high"`**<br>Pass `priority={true}` or `fetchPriority="high"` on the first 2 images. | `components/explore-app.tsx` | Directly improves Largest Contentful Paint (LCP) by up to 300–600ms. |
| **Medium** | **Add Twitter Card Metadata**<br>Configure `twitter: { card: 'summary_large_image', ... }` in root layout. | `app/layout.tsx` | Fixes broken/missing preview cards on X/Twitter, Telegram, and Discord. |
| **Low** | **Remove Generator Metadata**<br>Remove `generator: 'v0.app'`. | `app/layout.tsx` | Prevents exposing internal prototyping tool tags. |

---

## Phase 2: Performance & Navigation (Week 1)

| Priority | Task | Location | Impact |
|---|---|---|---|
| **High** | **Inject Speculation Rules API**<br>Add `<script type="speculationrules">` prefetching `/celebrity`, `/pornstar`, and `/categories`. | `app/layout.tsx` | Near-instant subpage navigation for users browsing galleries. |
| **Medium** | **Cross-Domain Image Verification**<br>Ensure external images in sitemaps (e.g. `cdni.pornpics.com`) are ingested into Cloudinary. | `app/sitemap-images.xml/route.ts` | Prevents Google Search Console image search attribution warnings. |
| **Low** | **Preload Budget Tuning**<br>Limit eager preloads in `<head>` to font + 1 hero image. | `app/layout.tsx` | Prevents network queue contention during initial page load. |

---

## Phase 3: AI Search & Knowledge Graph (Weeks 2–3)

| Priority | Task | Location | Impact |
|---|---|---|---|
| **Medium** | **Publish `/public/llms.txt`**<br>Provide Markdown index of site structure, compliance, and categories. | `public/llms.txt` | Boosts citations and summaries in Perplexity, ChatGPT Search, and Gemini. |
| **Low** | **Explicit AI Bot Directives**<br>Add named groups in `robots.txt` for `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`. | `app/robots.ts` | Clarifies crawling permissions for AI search engines. |
| **Low** | **Enrich Schema Topical Entities**<br>Add `"about"` annotations to homepage `ImageGallery` schema. | `app/(public)/page.tsx` | Strengthens semantic Knowledge Graph classification. |

---

## Phase 4: Ongoing Monitoring (Ongoing)

1. **Google Search Console (GSC):**
   - Check the **Image Search** filter under Search Results Performance.
   - Monitor indexation status of `sitemap.xml` and `sitemap-images.xml`.
2. **Core Web Vitals:**
   - Monitor 75th percentile LCP and INP in Vercel Speed Insights.
3. **Bing Webmaster Tools:**
   - Enable **IndexNow** API for automated real-time notification of newly uploaded photo sets.
