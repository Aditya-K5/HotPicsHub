import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/legal-page-shell'
import { AlertOctagon, CheckCircle2, ShieldCheck, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Service & User Agreement',
  description:
    'HotPicsHub Terms of Service. Strict 18+ age verification requirement, zero tolerance policy for underage content or child exploitation, and site usage guidelines.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/terms',
  },
}

export default function TermsPage() {
  return (
    <LegalPageShell
      title="Terms of Service & User Agreement"
      subtitle="Please read these terms carefully before accessing or using HotPicsHub. By entering or browsing this website, you certify that you are at least 18 years old and agree to be bound by these terms."
      lastUpdated="October 2026"
    >
      <div className="prose prose-invert max-w-none space-y-8 text-sm leading-relaxed text-foreground/90">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">1.</span>
            <span>Mandatory Age Requirement (18+ Consenting Adults Only)</span>
          </h2>
          <p>
            HotPicsHub is an adult-oriented entertainment platform containing sexually explicit, erotic, glamour, and adult photoshoot imagery. Access to this website is strictly restricted to individuals who are at least <strong>eighteen (18) years of age</strong>, or the age of majority in the jurisdiction from which you access the site, whichever is older.
          </p>
          <p>
            By entering HotPicsHub, you represent, warrant, and affirm under penalty of perjury that:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>You are at least 18 years old (or 21 where local law mandates).</li>
            <li>Adult content and nudity are legal in your community, state, province, or country.</li>
            <li>You are accessing this content solely for your personal viewing and will not expose or provide access to any minor or person under the legal age.</li>
            <li>You choose to view sexually explicit photographs voluntarily and are not offended by adult material.</li>
          </ul>
        </section>

        {/* Section 2 - STRICT ZERO TOLERANCE */}
        <section className="space-y-4 rounded-xl border border-red-500/40 bg-red-950/20 p-5">
          <div className="flex items-center gap-2 text-red-400">
            <AlertOctagon className="size-5" />
            <h2 className="text-lg font-bold text-red-200">
              2. Strict Zero Tolerance Policy: No Underage Content (CSAM)
            </h2>
          </div>
          <p className="text-red-200/90 text-sm">
            HotPicsHub maintains an unconditional, uncompromising <strong>ZERO TOLERANCE POLICY</strong> regarding Child Sexual Abuse Material (CSAM), child sexual exploitation and abuse (CSAE), or any imagery depicting individuals under the age of 18.
          </p>
          <div className="space-y-2 text-xs text-red-300">
            <p className="font-semibold text-red-100">
              This includes, without exception:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>No child sexual abuse material (CSAM) in any form, photographic, digital, or synthetic.</li>
              <li>No photos, artwork, or representations of minors under 18 years of age.</li>
              <li>No "under-18 mature photos", teen roleplay involving underage personas, or deceptive labeling suggesting underage subjects.</li>
              <li>No non-consensual sexual content, voyeurism, revenge imagery, or images taken without the explicit consent of the depicted subject.</li>
            </ul>
          </div>
          <p className="text-xs text-red-200/90 border-t border-red-500/30 pt-3">
            <strong>Mandatory Law Enforcement Reporting:</strong> In compliance with federal and international statutes (including 18 U.S.C. § 2258A), any attempt to upload, distribute, or search for child exploitation material is immediately blocked, logged, and reported to the <strong>National Center for Missing and Exploited Children (NCMEC)</strong> and law enforcement authorities, along with all associated IP addresses, device identifiers, and timestamp metadata.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">3.</span>
            <span>18 U.S.C. § 2257 Record-Keeping Compliance</span>
          </h2>
          <p>
            All visual depictions of actual or simulated sexually explicit conduct appearing on HotPicsHub depict performers who were at least 18 years of age at the time of production.
          </p>
          <p className="text-muted-foreground">
            HotPicsHub is a content aggregator and hosting platform. All records required pursuant to 18 U.S.C. § 2257 and 28 C.F.R. Part 75 are maintained by the respective primary producers and studios. For comprehensive details, review our dedicated{' '}
            <Link href="/2257" className="text-primary font-semibold underline hover:text-primary/80">
              18 U.S.C. 2257 Compliance Statement
            </Link>.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">4.</span>
            <span>Permitted Use and Prohibited Conduct</span>
          </h2>
          <p>
            You agree to use HotPicsHub strictly for lawful, personal, and non-commercial viewing. You agree NOT to:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>Download or redistribute images for commercial re-sale or monetization.</li>
            <li>Use automated scrapers, data miners, or bots that overburden our infrastructure or disrupt service.</li>
            <li>Upload or post comments containing hate speech, threats, harassment, extortion, or personally identifiable information (doxxing).</li>
            <li>Bypass or attempt to circumvent our age gate, access controls, or security mechanisms.</li>
            <li>Upload deepfakes or artificial depictions of real individuals without their explicit written consent.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">5.</span>
            <span>Intellectual Property and DMCA Takedown</span>
          </h2>
          <p>
            HotPicsHub respects the intellectual property rights of models, photographers, and studios. We comply with the provisions of the Digital Millennium Copyright Act (17 U.S.C. § 512).
          </p>
          <p className="text-muted-foreground">
            If you are a copyright owner or an agent thereof and believe any photo on our site infringes upon your copyright, you may submit a formal notification to our designated DMCA agent. Notices are processed within 24 to 48 hours. See our full{' '}
            <Link href="/dmca" className="text-primary font-semibold underline hover:text-primary/80">
              DMCA Notice &amp; Takedown Policy
            </Link>{' '}
            for filing requirements.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">6.</span>
            <span>User Accounts &amp; Termination</span>
          </h2>
          <p>
            Creating an account (e.g. for saving favorites, rating photos, or participating in discussions) requires providing accurate information. We reserve the right to suspend, terminate, or delete any account immediately and without prior notice if we determine that the user has violated these Terms of Service or engaged in abusive conduct.
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">7.</span>
            <span>Disclaimers and Limitation of Liability</span>
          </h2>
          <p className="text-muted-foreground">
            THE SERVICES AND ALL CONTENT ON HOTPICSHUB ARE PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. TO THE FULLEST EXTENT PERMITTED UNDER APPLICABLE LAW, HOTPICSHUB, ITS OPERATORS, AFFILIATES, AND AGENTS DISCLAIM ALL WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. IN NO EVENT SHALL HOTPICSHUB BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING OUT OF YOUR USE OF THE SERVICE.
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">8.</span>
            <span>Contact &amp; Violations Reporting</span>
          </h2>
          <p>
            For questions regarding these Terms, or to report an urgent violation, please reach out through our{' '}
            <Link href="/contact" className="text-primary font-semibold underline hover:text-primary/80">
              Contact Center
            </Link>{' '}
            or email us directly at:
          </p>
          <div className="rounded-lg border border-border/80 bg-background/80 p-4 font-mono text-xs text-foreground space-y-1">
            <p>General &amp; Legal Inquiries: <a href="mailto:hotpicshub@proton.me" className="text-primary underline">hotpicshub@proton.me</a></p>
            <p>DMCA Copyright Notices: <a href="mailto:dmca@hotpicshub.online" className="text-primary underline">dmca@hotpicshub.online</a></p>
            <p>2257 &amp; Content Compliance: <a href="mailto:compliance@hotpicshub.online" className="text-primary underline">compliance@hotpicshub.online</a></p>
          </div>
        </section>
      </div>
    </LegalPageShell>
  )
}
