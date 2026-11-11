# HotPicsHub IG Sync — Chrome Extension (Manifest V3)

Directly import full-resolution Instagram photos and multi-slide carousels to your local HotPicsHub server (`http://localhost:3000`), automatically syncing **models / celebrities / creators**, **profile avatars**, **bios & Instagram links**, **categories**, **search tags & `#hashtags`**, **titles**, and **SEO alt text**.

## Features

- **Side Panel Workspace**: Opens from the Chrome toolbar on any Instagram profile, post, carousel, feed, or saved collection.
- **Full Profile Sync ("Model Name & All")**:
  - Smartly matches existing **Models**, **Celebrities**, or **Creators** by `@handle` in description, slug, or display name.
  - Auto-creates new profiles with HD avatar upload to Cloudinary, Instagram bio + `Social: @handle` link, and SEO metadata.
- **Full Taxonomy & Metadata Sync**:
  - Pick existing categories or create new categories inline.
  - Pick existing search tags with autocomplete, auto-attach model name tags, and extract `#hashtags` from post captions.
  - Customize title format (`Model — Caption`, `Clean Caption`, `Custom Template`, or per-photo overrides) and publish state.
- **Full Select All & Direct In-Page Selection**:
  - **Side Panel Batch Controls**: Master **Select All** checkbox (with partial indeterminate state), **Select New**, **Invert**, **Clear**, selected counter badge, **Shift+Click** range selection, and **Auto-select new photos on scan & scroll**.
  - **Direct Instagram Page Selection**: Click the top-left checkbox toggle on any Instagram post tile or open post modal to highlight and queue items directly on `instagram.com` (supports **Shift+Click** ranges), plus a collapsible bottom **floating selection bar** (`All`, `New`, `Invert`, `Clear`, `Auto-Select`, `Auto-Scroll`, `Import (N)`) synced two-way in real time with the Side Panel.
- **Carousel & Still-Image Extraction**:
  - Passively captures Instagram GraphQL & v1 API JSON plus SSR hydration data and `srcset` fallbacks to pick full-resolution still images while excluding Reels/videos by default.
  - Includes smooth **Auto-Scroll & Collect** controller, **✓ Synced** duplicate tracking across Chrome & localhost, quick in-page **Import** hover buttons, and image right-click context menu.

## Load Extension in Chrome (Unpacked)

1. Start your HotPicsHub localhost server (`npm run dev` -> `http://localhost:3000`) and sign in as Admin at `http://localhost:3000/login`.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select this folder:
   ```text
   extensions/instagram-importer
   ```
5. Visit `https://www.instagram.com/` and click the **HotPicsHub IG Sync** icon in your Chrome toolbar (pin it for quick access).

## Studio Companion Page

Open `/admin/instagram` in HotPicsHub Studio (`http://localhost:3000/admin/instagram`) to verify API status, copy the extension path, and view recently synced Instagram imports.

## Configurable Port

Click the gear icon (`⚙`) in the extension Side Panel header to point to a different localhost port (e.g., `http://localhost:3001` or `http://127.0.0.1:3000`).
