import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/legal-page-shell'
import { ContactForm } from '@/components/contact-form'
import { Mail, Clock, ShieldCheck, Scale, AlertOctagon, HelpCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us & Compliance Support',
  description:
    'Contact HotPicsHub for general support, DMCA copyright takedown requests, 18 U.S.C. § 2257 compliance, and model content removal.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/contact',
  },
}

export default function ContactPage() {
  return (
    <LegalPageShell
      title="Contact Us & Support Center"
      subtitle="Have questions, DMCA copyright requests, model removal inquiries, or compliance notices? Reach our team directly via the secure form below or via hotpicshub@proton.me."
      lastUpdated="October 2026"
    >
      <div className="space-y-10">
        {/* Direct Email Directory Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border/80 bg-background/80 p-4 space-y-1.5 shadow-sm">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <Scale className="size-4" />
              <span>DMCA &amp; Copyright</span>
            </div>
            <p className="text-xs text-muted-foreground">
              For copyright holders and studios seeking fast-track removal under 17 U.S.C. § 512.
            </p>
            <a
              href="mailto:hotpicshub@proton.me?subject=DMCA%20Takedown%20Request"
              className="inline-block pt-1 font-mono text-xs font-semibold text-primary underline"
            >
              hotpicshub@proton.me
            </a>
          </div>

          <div className="rounded-xl border border-border/80 bg-background/80 p-4 space-y-1.5 shadow-sm">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="size-4" />
              <span>2257 &amp; Model Removal</span>
            </div>
            <p className="text-xs text-muted-foreground">
              For models requesting personal image takedowns or 18 U.S.C. § 2257 record inspections.
            </p>
            <a
              href="mailto:hotpicshub@proton.me?subject=2257%20Compliance%20or%20Model%20Removal"
              className="inline-block pt-1 font-mono text-xs font-semibold text-amber-400 underline"
            >
              hotpicshub@proton.me
            </a>
          </div>

          <div className="rounded-xl border border-border/80 bg-background/80 p-4 space-y-1.5 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <Mail className="size-4" />
              <span>General Support</span>
            </div>
            <p className="text-xs text-muted-foreground">
              For technical support, account issues, business partnerships, and user feedback.
            </p>
            <a
              href="mailto:hotpicshub@proton.me?subject=General%20Support%20Inquiry"
              className="inline-block pt-1 font-mono text-xs font-semibold text-emerald-400 underline"
            >
              hotpicshub@proton.me
            </a>
          </div>
        </div>

        {/* Contact Form Section */}
        <section className="rounded-xl border border-border/70 bg-background/50 p-6 sm:p-8">
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Send an Online Inquiry
            </h2>
            <p className="text-xs text-muted-foreground">
              Fill out the form below. Please provide specific URLs if you are requesting content removal.
            </p>
          </div>
          <ContactForm />
        </section>

        {/* FAQs */}
        <section className="space-y-4 pt-4 border-t border-border/40">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="size-4 text-primary" />
            <span>Frequently Asked Questions</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg border border-border/60 bg-muted/20 p-4 space-y-1.5">
              <h4 className="font-semibold text-foreground">How fast are content removal requests handled?</h4>
              <p className="text-muted-foreground leading-relaxed">
                Legitimate DMCA and model removal requests are processed within 24 to 48 hours of receipt. You will receive an email confirmation once the content has been purged.
              </p>
            </div>

            <div className="rounded-lg border border-border/60 bg-muted/20 p-4 space-y-1.5">
              <h4 className="font-semibold text-foreground">I am a model pictured on this site. How can I remove my photo?</h4>
              <p className="text-muted-foreground leading-relaxed">
                Select &quot;Performer / Model Content Removal Request&quot; above and include the image URL along with a link to your official social media or simple proof of identity. We will remove the photo immediately without requiring legal counsel.
              </p>
            </div>

            <div className="rounded-lg border border-border/60 bg-muted/20 p-4 space-y-1.5">
              <h4 className="font-semibold text-foreground">How do I report suspected underage or non-consensual material?</h4>
              <p className="text-muted-foreground leading-relaxed">
                Select &quot;Report Prohibited / Underage Content (Urgent)&quot;. Such alerts are instantly escalated to our emergency compliance team for immediate deletion and reporting to law enforcement.
              </p>
            </div>

            <div className="rounded-lg border border-border/60 bg-muted/20 p-4 space-y-1.5">
              <h4 className="font-semibold text-foreground">Where can I review your compliance policies?</h4>
              <p className="text-muted-foreground leading-relaxed">
                You can review our full statutory policies anytime on our{' '}
                <Link href="/terms" className="text-primary underline">Terms</Link>,{' '}
                <Link href="/privacy" className="text-primary underline">Privacy</Link>,{' '}
                <Link href="/dmca" className="text-primary underline">DMCA</Link>, and{' '}
                <Link href="/2257" className="text-primary underline">18 U.S.C. 2257</Link> pages.
              </p>
            </div>
          </div>
        </section>
      </div>
    </LegalPageShell>
  )
}
