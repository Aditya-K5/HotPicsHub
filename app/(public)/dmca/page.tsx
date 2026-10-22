import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/legal-page-shell'
import { Scale, CheckCircle2, AlertTriangle, Clock, Mail, ShieldAlert } from 'lucide-react'

export const metadata: Metadata = {
  title: 'DMCA Copyright & Content Takedown Policy',
  description:
    'HotPicsHub DMCA Copyright Notice & Content Removal Policy. Fast-track copyright takedowns, performer removal requests, and designated agent instructions.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/dmca',
  },
}

export default function DmcaPage() {
  return (
    <LegalPageShell
      title="DMCA Copyright & Content Takedown Policy"
      subtitle="HotPicsHub fully respects the intellectual property and privacy rights of content creators, photographers, models, and copyright holders. We promptly investigate and remove infringing content under 17 U.S.C. § 512."
      lastUpdated="October 2026"
    >
      <div className="prose prose-invert max-w-none space-y-8 text-sm leading-relaxed text-foreground/90">
        {/* Fast Action Box */}
        <div className="rounded-xl border border-primary/40 bg-primary/5 p-5">
          <div className="flex items-start gap-3">
            <Clock className="size-5 text-primary shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-foreground">
                Rapid Response Commitment (24–48 Hours)
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                If you are a copyright owner, model, or authorized representative requesting content removal, we prioritize intellectual property and personal rights requests. Valid notices are processed and removed promptly, typically within <strong>24 to 48 hours</strong> of receipt.
              </p>
              <div className="pt-2">
                <a
                  href="mailto:dmca@hotpicshub.online"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition shadow-sm"
                >
                  <Mail className="size-3.5" />
                  <span>Email DMCA Agent: dmca@hotpicshub.online</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">1.</span>
            <span>Digital Millennium Copyright Act (17 U.S.C. § 512)</span>
          </h2>
          <p>
            HotPicsHub is an online service provider as defined in the Digital Millennium Copyright Act (&quot;DMCA&quot;), Title 17, United States Code, Section 512. We maintain a strict policy to respond promptly to formal notifications of claimed copyright infringement that comply with statutory requirements.
          </p>
          <p className="text-muted-foreground">
            Upon receipt of a proper notification of claimed infringement, HotPicsHub will take expeditious action to remove or disable access to the infringing material.
          </p>
        </section>

        {/* Section 2 - Model / Performer Fast Removal */}
        <section className="space-y-3 rounded-xl border border-border/80 bg-background/60 p-5">
          <h2 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
            <ShieldAlert className="size-5 text-amber-400" />
            <span>2. Performer &amp; Model Personal Removal Requests</span>
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Are you a model, performer, or creator featured in an image on HotPicsHub? You do not need to hire an expensive third-party takedown service.
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            If you wish to have photos depicting you removed from our gallery, simply email our compliance desk directly at{' '}
            <a href="mailto:dmca@hotpicshub.online" className="text-primary underline font-mono">dmca@hotpicshub.online</a>{' '}
            or submit a ticket via our{' '}
            <Link href="/contact" className="text-primary underline">
              Contact Center
            </Link>{' '}
            with links to the photos and basic verification of your identity (e.g. your official social media profile or photo ID). We will honor your request and purge the content immediately.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">3.</span>
            <span>Required Information for a Formal DMCA Notice</span>
          </h2>
          <p className="text-muted-foreground">
            To ensure your request can be processed without delay, please provide a written communication containing all of the following elements pursuant to 17 U.S.C. § 512(c)(3):
          </p>
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
              <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Identification of Copyrighted Work:</strong> A description or link to the copyrighted work you claim has been infringed, or a representative list if multiple works are covered.
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
              <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Exact URLs on HotPicsHub:</strong> Direct URLs to the specific photos, pages, or images that you want removed (e.g. <code>https://www.hotpicshub.online/photo/xyz123</code>). Broad domain names alone cannot be processed.
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
              <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Contact Information:</strong> Your full name, mailing address, telephone number, and email address.
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
              <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Good Faith Statement:</strong> The statement: <em>&quot;I have a good faith belief that use of the copyrighted material described above on the alleged infringing web pages is not authorized by the copyright owner, its agent, or the law.&quot;</em>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
              <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Accuracy &amp; Perjury Statement:</strong> The statement: <em>&quot;I state that the information in this notification is accurate, and under penalty of perjury, that I am the owner, or an agent authorized to act on behalf of the owner, of an exclusive right that is allegedly infringed.&quot;</em>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
              <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground">Physical or Electronic Signature:</strong> An electronic signature (e.g. typing your full legal name) of the copyright owner or authorized representative.
              </div>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">4.</span>
            <span>Designated DMCA Agent Contact Information</span>
          </h2>
          <p className="text-muted-foreground">
            Please direct all notifications of claimed infringement to our designated copyright agent:
          </p>
          <div className="rounded-xl border border-border/80 bg-background/90 p-5 font-mono text-xs space-y-1.5">
            <p className="font-bold text-foreground text-sm font-sans mb-1">HotPicsHub Copyright Compliance Dept.</p>
            <p>Designated DMCA Agent: <span className="text-foreground">Compliance Operations Team</span></p>
            <p>Email: <a href="mailto:dmca@hotpicshub.online" className="text-primary underline">dmca@hotpicshub.online</a></p>
            <p>Backup Email: <a href="mailto:hotpicshub@proton.me" className="text-primary underline">hotpicshub@proton.me</a></p>
            <p>Web Form: <Link href="/contact" className="text-primary underline font-sans">https://www.hotpicshub.online/contact</Link></p>
            <p className="text-[11px] text-muted-foreground pt-2 font-sans">
              * Note: Sending notice to our designated email guarantees fast electronic routing to the active on-call compliance officer.
            </p>
          </div>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">5.</span>
            <span>Counter-Notification Procedure</span>
          </h2>
          <p className="text-muted-foreground">
            If you believe your content was disabled or removed by mistake or misidentification, you may send a written counter-notification pursuant to 17 U.S.C. § 512(g). The counter-notice must include your contact details, the URL of the removed content, a statement under penalty of perjury, consent to jurisdiction of federal court, and your signature.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">6.</span>
            <span>Repeat Infringer Policy</span>
          </h2>
          <p className="text-muted-foreground">
            In accordance with 17 U.S.C. § 512(i)(1)(A), HotPicsHub maintains an active repeat infringer policy. We will terminate access, accounts, and upload privileges for any user determined to be a repeat infringer of intellectual property rights.
          </p>
        </section>
      </div>
    </LegalPageShell>
  )
}
