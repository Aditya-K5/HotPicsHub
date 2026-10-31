# Compliance Rules

> TokenCap Constitution Engine

## 🔴 CONST-COMP-1A246E — CRITICAL

**Payment processing (PCI-DSS) — all Stripe/payment code requires compliance review.**

> **Why:** PCI-DSS requires that all payment card data handling meets security standards. Any change to payment flows must be reviewed.

> **What breaks:** PCI compliance violation. Payment processor account suspension. Legal liability.

*Files:* `.agents/skills/hallmark/references/brand-truth.md`, `.agents/skills/hallmark/references/flow.md`, `.agents/skills/hallmark/references/gates.md`, `.agents/skills/hallmark/references/imagery.md`

## 🔴 CONST-COMP-9F837A — CRITICAL

**GDPR compliance — personal data handling must preserve user rights (consent, erasure, portability).**

> **Why:** GDPR requires explicit consent for data collection, the right to erasure, and data portability. Removing these breaks legal compliance.

> **What breaks:** GDPR violation. Regulatory fines. User data rights cannot be exercised.

*Files:* `.agents/skills/hallmark/references/redesign.md`, `.agents/skills/security-audit/DATA-ISOLATION-AND-LIFECYCLE.md`, `.agents/skills/security-audit/DESKTOP-MOBILE-AND-LOCAL-IPC.md`, `PRD.md`

## 🔴 CONST-COMP-B625B2 — CRITICAL

**HIPAA compliance — protected health information (PHI) handling must remain compliant.**

> **Why:** HIPAA requires strict access control, audit logging, and encryption for all PHI. Removing protections is illegal.

> **What breaks:** HIPAA violation. Criminal liability. Patient data exposed.

*Files:* `.agents/skills/hallmark/references/themes/dose.md`

## 🟠 CONST-COMP-31B2CF — HIGH

**SOC 2 — security event logging and access controls must remain intact.**

> **Why:** SOC 2 certification requires demonstrable evidence of security controls. Removing them revokes certification.

> **What breaks:** SOC 2 audit failure. Enterprise customer contracts voided.

*Files:* `app/(public)/privacy/page.tsx`
