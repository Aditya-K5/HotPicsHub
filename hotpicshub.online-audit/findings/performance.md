# Core Web Vitals & Performance Audit: hotpicshub.online

**Score:** 78/100  
**Evaluated URL:** https://www.hotpicshub.online/

---

## 1. Resource Loading & Image Optimization

### What Works
- **Cloudinary Dynamic Optimization:** Images use automatic modern format conversion (`f_auto`) and quality balancing (`q_auto`) with `dpr_auto`.
- **Responsive Srcsets:** Next-gen image wrappers generate multi-density `srcset` (from 256w up to 3840w) and appropriate `sizes` attributes (`(max-width: 640px) 50vw, (max-width: 1024px) 33vw, ...`).
- **Native Lazy Loading:** All below-the-fold media cards implement native `loading="lazy"`.
- **Font Optimization:** `Michroma` Google Font is configured via `next/font/google` with `display: 'swap'` and variable CSS tokens.

---

## 2. Issues & Optimization Opportunities

### 1. Missing `fetchpriority="high"` on LCP Hero Image (Severity: High)
- **Signal:** `preload_check.py` detected `fetchpriority_high: 0` and `preload_lcp_candidate: false`.
- **Impact:** In modern Chromium and WebKit browsers, hero images without `fetchpriority="high"` are loaded with Low/Medium network priority until CSS layout finishes. This directly delays Largest Contentful Paint (LCP).
- **Fix:** In `components/explore-app.tsx`, identify the leading gallery item (`index === 0` or the first 2 items) and pass:
  ```tsx
  priority={index < 2}
  // or
  fetchPriority="high"
  ```

### 2. Lack of Modern Speculation Rules (Severity: Medium)
- **Signal:** `preload_check.py` score was 50/100 due to 0 inline speculation rule blocks.
- **Impact:** Users browsing an adult or celebrity image gallery frequently click from the landing feed into model profiles or categories. Without speculation rules, each click incurs a fresh server roundtrip and rendering delay.
- **Fix:** Add a Speculation Rules script in `app/layout.tsx` targeting primary navigation paths:
  ```html
  <script
    type="speculationrules"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        prefetch: [
          {
            source: 'list',
            urls: ['/celebrity', '/pornstar', '/categories'],
            eagerness: 'moderate',
          },
        ],
      }),
    }}
  />
  ```

### 3. Preload Budget & Font Preloading
- The homepage currently preloads 7 assets (woff2 font and leading Cloudinary images). Keep eager image preloads limited to 1-2 hero assets to avoid starving critical CSS/JS execution.
