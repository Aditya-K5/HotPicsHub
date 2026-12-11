<div align="center">

# HOT PICS HUB

**High-resolution photo discovery, editorial galleries, and fast CDN media delivery.**

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_&_DB-3FCF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Upstash Redis](https://img.shields.io/badge/Upstash-Redis_Cache-00E9A3?style=flat-square&logo=redis&logoColor=black)](https://upstash.com/)

[Explore Live](https://www.hotpicshub.online) · [Image Sitemap](https://www.hotpicshub.online/sitemap-images.xml) · [RSS Feed](https://www.hotpicshub.online/feed.xml)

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

## Screenshots

### Home Gallery & Masonry Feed
Responsive dark-mode masonry grid with instant sort controls (`Default`, `Most Liked`, `Most Viewed`, `Newest`, `Oldest`), grid density selector (`Normal` / compact), `Surprise me` shuffle, and `Ctrl+K` quick search.

![HotPicsHub Home Gallery](./docs/screenshots/home-gallery.png)

### Beeg-Style Model Discovery Strip
Switching the discovery dropdown to **Pornstar**, **Bollywood**, or **Creators** reveals a compact horizontal circular avatar strip with hover-expanding profile capsules, edge fades, and server-filtered `/api/images` queries.

![Beeg-Style Pornstar Discovery Strip](./docs/screenshots/discovery-pornstar.png)

### Pornstars & Models Directory
Dedicated directory pages (`/pornstar`, `/celebrities`, `/creators`) featuring popularity sorting, A–Z index filtering, live search, gallery counts, and verified profile badges.

![Top Pornstars Directory](./docs/screenshots/models-directory.png)

### Mobile-First Responsive Experience
Adaptive two-column mobile masonry layout with collapsible drawer navigation, touch-friendly horizontal scroll tracks (`overscroll-behavior-x: contain`), and quick bookmarking.

<div align="center">
  <img src="./docs/screenshots/mobile-view.png" alt="HotPicsHub Mobile View" width="320" />
</div>

---

## Standout Features

| Feature | How It Works |
| :--- | :--- |
| **Server-Side Discovery Filtering** | `useDiscoveryFilter` + `/api/images` filter directly by `section`, `model`, `celebrity`, or `creator` on the server with `AbortController` cancellation and in-memory key caching so switching models is instant. |
| **Zero-Reflow Carousel Affordances** | `HomeDiscoveryNav` uses `IntersectionObserver` edge sentinels (`startSentinelRef`, `endSentinelRef`) and `React.memo` tracks to render `<` / `>` controls and edge fades without synchronous layout thrashing. |
| **Smart CDN + Proxy Fallback** | `CldImage` serves Cloudinary assets with automatic format/quality/DPR negotiation and external URLs with `referrerPolicy="no-referrer"`, falling back automatically to `/api/pornpics/image-proxy` on hotlink errors. |
| **Keyboard-First Search & History** | Global `Ctrl+K` shortcut opens search with debounced live suggestions (`/api/search/suggestions`) and persisted user/local search history. |
| **Interactive Lightbox & Carousels** | `ImageViewerModal` supports multi-image carousel sets, keyboard navigation, view-count deduplication, favorite/dislike reactions, and related-gallery suggestions (`/api/images/related`). |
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
