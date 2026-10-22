import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/legal-page-shell'
import { ShieldCheck, AlertOctagon, FileCheck, CheckCircle2, Building, Scale, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: '18 U.S.C. § 2257 Record-Keeping Compliance Statement',
  description:
    'HotPicsHub 18 U.S.C. § 2257 and 28 C.F.R. Part 75 Record-Keeping Compliance Notice. Confirmation that all models are 18+, zero tolerance for underage photos, and custodian of records details.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/2257',
  },
}

export default function Compliance2257Page() {
  return (
    <LegalPageShell
      title="18 U.S.C. § 2257 Record-Keeping Compliance Statement"
      subtitle="Statutory compliance notice pursuant to Title 18, United States Code, Section 2257 and Title 28, Code of Federal Regulations, Part 75."
      lastUpdated="October 2026"
    >
      <div className="prose prose-invert max-w-none space-y-8 text-sm leading-relaxed text-foreground/90">
        {/* Core Compliance Callout */}
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="size-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-emerald-100">
                All Models Depicted Are 18 Years of Age or Older
              </h2>
              <p className="text-xs text-emerald-200/90 leading-relaxed">
                All visual depictions of actual or simulated sexually explicit conduct appearing on this website depict models, actors, and performers who were <strong>at least eighteen (18) years of age at the time the visual depiction was produced</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Section 1 - ZERO TOLERANCE */}
        <section className="space-y-3 rounded-xl border border-red-500/40 bg-red-950/25 p-5">
          <div className="flex items-center gap-2 text-red-400">
            <AlertOctagon className="size-5" />
            <h2 className="text-lg font-bold text-red-200">
              Zero Tolerance for Underage Material / CSAM
            </h2>
          </div>
          <p className="text-xs text-red-200/90 leading-relaxed">
            HotPicsHub enforces an absolute, non-negotiable <strong>ZERO TOLERANCE POLICY</strong> against child sexual abuse material (CSAM), child exploitation, or any images of individuals under the age of eighteen (18).
          </p>
          <div className="space-y-1.5 text-xs text-red-300">
            <p className="font-semibold text-red-100">
              We strictly prohibit:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Any visual representation of minors under 18 years of age.</li>
              <li>Any &quot;under-18 mature photos&quot; or teen imagery simulating underage persons.</li>
              <li>Any deceptive tags, captions, or search keywords implying minor or non-consensual content.</li>
            </ul>
          </div>
          <p className="text-xs text-red-200/90 border-t border-red-500/30 pt-3">
            All content uploaded or indexed is actively filtered. Any suspected violation will result in immediate purging of the content, lifetime IP and account bans, and mandatory reporting to the <strong>National Center for Missing and Exploited Children (NCMEC)</strong> and the U.S. Department of Justice pursuant to 18 U.S.C. § 2258A.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">1.</span>
            <span>Secondary Producer Notice &amp; Record Keepers</span>
          </h2>
          <p>
            HotPicsHub is not the primary producer of the visual depictions found on this site. HotPicsHub operates as an online content indexer and gallery platform.
          </p>
          <p className="text-muted-foreground">
            Pursuant to Title 18 U.S.C. § 2257 and 28 C.F.R. Part 75, the original records required to be kept—including certified age verification records, government-issued photo identification, and model releases—are maintained by the respective <strong>primary producers, studios, content creators, and custodians of records</strong> who originally photographed or filmed the respective works.
          </p>
          <p className="text-muted-foreground">
            Where applicable, visual depictions originating from licensed commercial studios and content networks bear the specific primary producer and record keeper notice mandated by federal law on their respective official source pages.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">2.</span>
            <span>Exempt Material Notice (18 U.S.C. § 2257A)</span>
          </h2>
          <p className="text-muted-foreground">
            Certain imagery appearing on HotPicsHub consists of glamour, bikini, boudoir, artistic, lingerie, celebrity red-carpet, or non-explicit fashion photography. To the extent that any such content does not depict actual sexually explicit conduct as defined in 18 U.S.C. § 2256(2)(A) through (D), it is exempt from the record-keeping provisions of 18 U.S.C. § 2257 and 28 C.F.R. Part 75. However, HotPicsHub nonetheless requires that all individuals depicted in any adult or mature glamour photoshoot were at least 18 years of age at the time of publication.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">3.</span>
            <span>Inspection of Records &amp; Inquiries</span>
          </h2>
          <p className="text-muted-foreground">
            Official government inquiries, law enforcement requests, or regulatory inspection notices regarding records or compliance should be directed to our compliance division:
          </p>
          <div className="rounded-xl border border-border/80 bg-background/90 p-5 font-mono text-xs space-y-1.5">
            <p className="font-bold text-foreground text-sm font-sans mb-1">HotPicsHub 2257 Compliance Operations</p>
            <p>Compliance Officer: <span className="text-foreground">Records &amp; Legal Affairs Desk</span></p>
            <p>Email: <a href="mailto:compliance@hotpicshub.online" className="text-primary underline">compliance@hotpicshub.online</a></p>
            <p>Backup Email: <a href="mailto:hotpicshub@proton.me" className="text-primary underline">hotpicshub@proton.me</a></p>
            <p className="text-[11px] text-muted-foreground pt-2 font-sans">
              * Please include the specific URL(s) and identification of the content for any official inquiry.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">4.</span>
            <span>Content Reporting &amp; Expedited Removal</span>
          </h2>
          <p className="text-muted-foreground">
            If you believe any image appearing on HotPicsHub fails to meet these rigorous standards, or if you are a performer who wishes to have your content taken down, please use our fast-track removal process:
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition shadow-sm"
            >
              <Mail className="size-3.5" />
              <span>Submit Content Removal Request</span>
            </Link>
            <Link
              href="/dmca"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition"
            >
              <Scale className="size-3.5" />
              <span>DMCA Copyright Notice</span>
            </Link>
          </div>
        </section>
      </div>
    </LegalPageShell>
  )
}
