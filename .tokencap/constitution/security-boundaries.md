# Security Boundaries

> TokenCap Constitution Engine

## 🔴 CONST-SEC-E58E40 — CRITICAL

**Encryption implementation must remain algorithm-compatible.**

> **Why:** Changing the encryption algorithm or key derivation method makes all existing encrypted data unreadable.

> **What breaks:** Encrypted data (tokens, at-rest fields, backups) cannot be decrypted.

*Files:* `.agents/skills/hallmark/scripts/sloplint.mjs`

## 🔴 CONST-SEC-C1EDC7 — CRITICAL

**Environment secrets must never be hardcoded in source files.**

> **Why:** Secrets committed to source are exposed via version control history and repository access.

> **What breaks:** Security breach. API keys, database credentials, and tokens compromised.

*Files:* `.agents/skills/hallmark/scripts/capture.mjs`, `.agents/skills/hallmark/scripts/imagegen.mjs`, `.agents/skills/hallmark/scripts/picture.mjs`, `.agents/skills/hallmark/scripts/sloplint-render.mjs`

## 🟠 CONST-SEC-4B0E09 — HIGH

**Security middleware (helmet, CORS, CSRF) must remain enabled.**

> **Why:** These middleware prevent common web security vulnerabilities (XSS, CSRF, clickjacking).

> **What breaks:** Applications become vulnerable to XSS, clickjacking, and CSRF attacks.

*Files:* `extensions/instagram-importer/content/ig-content.js`, `lib/auth-security.ts`

## 🟠 CONST-SEC-248EB8 — HIGH

**Rate limiting must not be removed from public endpoints.**

> **Why:** Rate limiting prevents brute-force attacks and denial-of-service.

> **What breaks:** Brute-force login attacks. API abuse. Service degradation under load.

*Files:* `app/api/auth/login/route.ts`, `app/api/auth/register/route.ts`, `app/api/contact/route.ts`, `app/api/feedback/route.ts`

## 🔴 CONST-SEC-A2EA57 — CRITICAL

**Environment variable files (.env) must never be committed to version control.**

> **Why:** .env files contain secrets. Committing them exposes credentials to all repository users.

> **What breaks:** All secrets in .env become public. Immediate security incident.

*Files:* `.env`, `.env.local`
