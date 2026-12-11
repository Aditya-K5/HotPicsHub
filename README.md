<div align="center">

# HOT PICS HUB

**High-resolution photo discovery, editorial galleries, and fast CDN media delivery.**

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_&_DB-3FCF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Upstash Redis](https://img.shields.io/badge/Upstash-Redis_Cache-00E9A3?style=flat-square&logo=redis&logoColor=black)](https://upstash.com/)

[Explore Live](https://www.hotpicshub.online) · [Demo Video](https://jumpshare.com/s/ehLax0S6obST9CaqvmtZ) · [Image Sitemap](https://www.hotpicshub.online/sitemap-images.xml) · [RSS Feed](https://www.hotpicshub.online/feed.xml)

</div>

---

## Overview

**HotPicsHub** is a full-stack Next.js App Router media gallery platform built for fast browsing, structured entity discovery, and automated content curation. It pairs a responsive masonry feed and horizontal model discovery strip with server-side Redis caching, hybrid Cloudinary/CDN image delivery, and a complete admin studio.

## Highlights

- **Discovery & Masonry Gallery** — Seeded home feed with configurable grid density, instant sorting (`Default`, `Most Liked`, `Most Viewed`, `Newest`, `Oldest`), infinite scroll, and a compact horizontal avatar strip (`Pornstar`, `Bollywood`, `Creators`) powered by server-side `/api/images` filtering.
- **Hybrid Media Pipeline** — `CldImage` routes Cloudinary assets through `next-cloudinary` (`format="auto"`, `quality="auto"`, `dpr="auto"`) while serving external CDN URLs directly with `referrerPolicy="no-referrer"`, `loading="lazy"`, and automatic `/api/pornpics/image-proxy` fallback.
- **Layered Caching** — Upstash Redis caching (`lib/cache`) with tag-based invalidation, seeded feed memoization, and `IntersectionObserver`-driven client scroll affordances.
- **SEO & Structured Data** — Dynamic `Metadata`, OpenGraph tags, `WebSite` / `Organization` / `ImageGallery` JSON-LD schemas, XML image sitemaps (`/sitemap-images.xml`), RSS (`/feed.xml`), and IndexNow indexing support.
- **Admin Studio** — Dedicated `/admin` workspace for bulk uploads, Pornpics & Instagram import workflows, entity management (models, pornstars, celebrities, creators, categories, tags), and user administration.
- **Compliance & Community** — Built-in Supabase authentication, user profiles, collections, favorites, public uploads, feedback/contact routing via Resend, and `/2257`, `/dmca`, `/privacy`, and `/terms` pages.

---

## Demo Video

Watch a full walkthrough of **HotPicsHub** — covering the masonry feed, Beeg-style model discovery strip, interactive lightbox, directories, and community hub:

[![Watch HotPicsHub Demo Video](https://previews.jumpshare.com/thumb/4ea2c443a4623ad282087187a00fc42661689d0bee5a049f69317e58a319126c0b23f7fccafc03709fe667f072774112babcd0d7ddab0acc4180c63d10f581bf7903623f2ddfec2465c062c0512178bba1d27f86464699d661dee410ca355d83)](https://jumpshare.com/s/ehLax0S6obST9CaqvmtZ)

**[Watch the Demo Video on Jumpshare →](https://jumpshare.com/s/ehLax0S6obST9CaqvmtZ)**

---

## Screenshots

### Home Gallery & Compact Masonry Feed
Dark-mode masonry feed with the quick-discovery `#` bar, `Sort` / `Grid: Compact` / `Surprise me` toolbar, `Ctrl+K` search, and photo cards displaying view and like counters.

![HotPicsHub Home Gallery](https://i.ibb.co/7tCK7cp8/Screenshot-2026-12-11-190721.png)

### Interactive Lightbox & "More Like This" Viewer
Split-pane `ImageViewerModal` featuring keyboard/arrow navigation, a vertical engagement rail (like, dislike, bookmark, collect, comments, fullscreen, download, share), uploader rank attribution, and a live **More Like This** / **Comments** side panel.

![Interactive Lightbox Viewer](https://i.ibb.co/jkqJR4rG/Screenshot-2026-12-11-191259.png)

### Pornstars Directory (`/pornstar`)
Ranked performer directory featuring `Most Popular`, `Trending`, `Most Photos`, and `A to Z` tabs, an A–Z quick-filter bar, rank/country badges, verified checkmarks, and gallery counts.

![Top Pornstars Directory](https://i.ibb.co/zTgv93WQ/Screenshot-2026-12-11-191035.png)

### Celebrities Directory (`/celebrities`)
Curated celebrity gallery directory with `A–Z` and `Most Photos` sorting, live in-page search, alphabet quick-bar, and verified profile cards.

![Popular Celebrities Directory](https://i.ibb.co/gFSmGW9w/Screenshot-2026-12-11-191053.png)

### Category Galleries (`/categories/[slug]`)
Dedicated category pages with breadcrumb navigation, related category chips, adjustable grid density (`Large`, `Normal`, `Compact`), and infinite masonry loading.

![Category Gallery View](https://i.ibb.co/Kz3LWZzD/Screenshot-2026-12-11-190840.png)

### Community Hub & Multi-Photo Carousels (`/community`)
Community feed supporting **Text**, **RedGIFs / Link**, and swipeable **Photo Set** carousels (`1/4`), topic flairs, contributor stats, `Card` / `Compact` layouts, and `Hot` / `New` / `Top` / `Discussed` sorting.

![Community Hub](https://i.ibb.co/jk2P4rVS/Screenshot-2026-12-11-190930.png)

### User Profile & Reputation System (`/profile`)
Creator and member profile hub displaying reputation rank badges, points, follower counts, and management tabs for **My Posts**, **Collections**, **My Activity**, and **Profile Settings**.

![User Profile & Reputation](https://i.ibb.co/FL0qgjsY/Screenshot-2026-12-11-191148.png)

---

## Standout Features

| Feature | How It Works |
| :--- | :--- |
| **Server-Side Discovery Filtering** | `useDiscoveryFilter` + `/api/images` filter directly by `section`, `model`, `celebrity`, or `creator` on the server with `AbortController` cancellation and in-memory key caching so switching models is instant. |
| **Zero-Reflow Carousel Affordances** | `HomeDiscoveryNav` uses `IntersectionObserver` edge sentinels (`startSentinelRef`, `endSentinelRef`) and `React.memo` tracks to render `<` / `>` controls and edge fades without synchronous layout thrashing. |
| **Smart CDN + Proxy Fallback** | `CldImage` serves Cloudinary assets with automatic format/quality/DPR negotiation and external URLs with `referrerPolicy="no-referrer"`, falling back automatically to `/api/pornpics/image-proxy` on hotlink errors. |
| **Interactive Lightbox & Related Feed** | `ImageViewerModal` pairs keyboard-navigable full-size viewing with a vertical reaction/save/download rail and a tabbed **More Like This** + **Comments** sidebar. |
| **Community Hub & Photo Sets** | `/community` lets members publish multi-photo carousels, RedGIFs embeds, and flaired posts with `Card`/`Compact` view switching and real-time sorting. |
| **Reputation & Collections** | Users earn rank tiers and points, organize favorites into custom collections (`SaveToCollectionModal`), and manage uploads directly from `/profile`. |
| **Keyboard-First Search & History** | Global `Ctrl+K` shortcut opens search with debounced live suggestions (`/api/search/suggestions`) and persisted user/local search history. |
| **Automated Ingestion & SEO Sync** | Admin pipelines import galleries from Pornpics and Instagram, sync model ranks (`sync:ranks`, `sync:iafd`), and notify search engines via IndexNow (`/api/admin/indexnow`). |

---

## Architecture

```mermaid
flowchart LR
  Client["Client UI (ExploreApp / HomeDiscoveryNav)"] -->|"GET /api/images?section=...&model=..."| API["Next.js Route Handlers"]
  Client -->|"Direct CDN or Cloudinary"| Media["CldImage + Image Proxy"]
  API -->|"Cache Hit / Tag Invalidation"| Redis["Upstash Redis"]
  API -->|"Query & Auth"| Supabase["Supabase (Postgres + Auth)"]
  Admin["/admin Studio"] -->|"Upload & Sync"| Cloudinary["Cloudinary"]
  Admin -->|"Mutations + IndexNow"| Supabase
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16.3.3 (App Router), React 19, TypeScript 5.7 |
| **Styling & UI** | Tailwind CSS v4, `@base-ui/react`, `lucide-react`, `sonner`, `shadcn` |
| **Data & State** | `@tanstack/react-query`, custom hooks (`hooks/use-discovery-filter.ts`) |
| **Database & Auth** | Supabase (`@supabase/ssr`, `@supabase/supabase-js`) |
| **Media Storage** | Cloudinary (`cloudinary`, `next-cloudinary`) + image proxy route |
| **Caching & Search** | Upstash Redis (`@upstash/redis`), IndexNow |
| **Observability & Testing** | Vercel Analytics, Vercel Speed Insights, Playwright |

---

## Route Structure

| Area | Key Routes |
| :--- | :--- |
| **Public Discovery** | `/`, `/models/[slug]`, `/pornstar`, `/celebrity/[slug]`, `/celebrities`, `/creator/[slug]`, `/creators` |
| **Taxonomies & Media** | `/categories/[slug]`, `/tags/[slug]`, `/collections/[slug]`, `/community/[slug]`, `/photo/[id]` |
| **User & Auth** | `/login`, `/register`, `/auth/callback`, `/profile`, `/favorites`, `/upload`, `/user/[id]` |
| **Admin Studio** | `/admin/images`, `/admin/upload`, `/admin/bulk-upload`, `/admin/pornpics`, `/admin/instagram`, `/admin/models`, `/admin/pornstars`, `/admin/celebrities`, `/admin/creators`, `/admin/categories`, `/admin/tags`, `/admin/users`, `/admin/accounts` |
| **APIs & Feeds** | `/api/images`, `/api/search`, `/api/search/suggestions`, `/api/models/[slug]`, `/api/pornpics/*`, `/api/admin/*`, `/sitemap-images.xml`, `/feed.xml` |
| **Legal & Support** | `/2257`, `/dmca`, `/privacy`, `/terms`, `/contact` |

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your credentials:

```bash
cp .env.local.example .env.local
```

<details>
<summary>Environment Variables Reference</summary>

| Variable | Purpose |
| :--- | :--- |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary media storage & transformations |
| `CLOUDINARY_UPLOAD_FOLDER` | Target upload folder (defaults to `Home/Girls`) |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase database & SSR authentication |
| `ADMIN_USER_ID` | Supabase auth user ID granted `/admin` access |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Redis caching & rate limiting (falls back to `UPSTASH_KV_REST_API_*`) |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_VIDEO_SITE_URL` | Canonical web & video subdomain URLs |
| `INDEXNOW_API_KEY` | Instant search indexing via IndexNow |
| `RESEND_API_KEY`, `FEEDBACK_TO_EMAIL`, `FEEDBACK_FROM_EMAIL` | Public contact & feedback email delivery |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Optional search console verification overrides |

</details>

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run sync:ranks` | Run `scripts/sync-pornhub-ranks.ts` once |
| `npm run sync:ranks:daemon` | Run `scripts/cron-weekly-sync.ts` for scheduled rank sync |
| `npm run sync:iafd` | Sync model metadata via `scripts/sync-iafd-data.ts` |
| `npm run diagnose:masonry` | Run `scripts/diagnose-masonry.ts` layout diagnostics |
