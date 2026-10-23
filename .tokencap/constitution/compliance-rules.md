# Compliance Rules

> TokenCap Constitution Engine

## 🔴 CONST-COMP-001 — CRITICAL

**Payment processing (PCI-DSS) — all Stripe/payment code requires compliance review.**

> **Why:** PCI-DSS requires that all payment card data handling meets security standards. Any change to payment flows must be reviewed.

> **What breaks:** PCI compliance violation. Payment processor account suspension. Legal liability.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`

## 🔴 CONST-COMP-002 — CRITICAL

**GDPR compliance — personal data handling must preserve user rights (consent, erasure, portability).**

> **Why:** GDPR requires explicit consent for data collection, the right to erasure, and data portability. Removing these breaks legal compliance.

> **What breaks:** GDPR violation. Regulatory fines. User data rights cannot be exercised.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/memory/dev-notes.md`

## 🔴 CONST-COMP-003 — CRITICAL

**Audit logging must always be written and never removed.**

> **Why:** Audit logs provide the immutable record required for compliance, forensic investigation, and regulatory review.

> **What breaks:** Compliance audit failures. Inability to investigate security incidents. Regulatory violations.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`

## 🟠 CONST-COMP-004 — HIGH

**SOC 2 — security event logging and access controls must remain intact.**

> **Why:** SOC 2 certification requires demonstrable evidence of security controls. Removing them revokes certification.

> **What breaks:** SOC 2 audit failure. Enterprise customer contracts voided.

*Files:* `.tokencap/constitution/compliance-rules.md`, `.tokencap/constitution/constitution.md`, `.tokencap/constitution/constitution.yaml`, `.tokencap/snapshot.md`
