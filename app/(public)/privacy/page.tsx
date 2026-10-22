import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal/legal-page-shell'
import { ShieldCheck, Lock, EyeOff, UserX, Database, HelpCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'HotPicsHub Privacy Policy. How we handle user data, anonymous browsing, cookies, age verification, and data protection for adult gallery visitors.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      subtitle="Your privacy is critically important to us. This policy details how HotPicsHub collects, handles, and protects information when you visit or interact with our adult image gallery."
      lastUpdated="October 2026"
    >
      <div className="prose prose-invert max-w-none space-y-8 text-sm leading-relaxed text-foreground/90">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">1.</span>
            <span>Our Commitment to User Privacy</span>
          </h2>
          <p>
            HotPicsHub is committed to providing a secure, discreet, and privacy-respecting environment. We do not sell, rent, or trade your personal information with third-party advertisers. Because of the adult nature of our content, we practice strict data minimization: we only collect the minimum amount of technical data necessary to operate, protect, and optimize the gallery.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-4 rounded-xl border border-border/80 bg-background/60 p-5">
          <h2 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
            <UserX className="size-5 text-amber-400" />
            <span>2. Strict Minor Protection &amp; Age Gate (Under-18 Prohibition)</span>
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            HotPicsHub is strictly intended for individuals <strong>18 years of age or older</strong>. We do not knowingly target, solicit, or collect personal information from individuals under the age of 18.
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            If we learn or are notified that a minor has accessed the site or submitted personal data, that information is permanently purged from our servers immediately. Parents and guardians concerned about underage access are strongly encouraged to enable parental control filtering tools (e.g., Net Nanny, CyberPatrol, or router-level adult content blocking).
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">3.</span>
            <span>Information We Collect</span>
          </h2>
          <div className="space-y-2 text-muted-foreground">
            <p>
              Depending on how you use HotPicsHub, we may collect the following categories of information:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">Anonymous Browsing &amp; Technical Logs:</strong> When you browse photos, our servers automatically log technical metadata including IP addresses (truncated or hashed where possible), browser type, referring URL, operating system, and timestamp. These logs are used exclusively for security monitoring, DDoS mitigation, and diagnostic performance.
              </li>
              <li>
                <strong className="text-foreground">Search Queries:</strong> Queries entered into the search bar are processed server-side to match photo tags, model names, and categories. Queries are not tied to personally identifiable profiles.
              </li>
              <li>
                <strong className="text-foreground">Account Information (Optional):</strong> If you choose to register an account, we collect your email address and encrypted password via our authentication provider (Supabase).
              </li>
              <li>
                <strong className="text-foreground">Support &amp; Feedback Messages:</strong> If you contact us via our contact form or email, we receive your provided email address, subject category, and message contents.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">4.</span>
            <span>Cookies and Local Storage Technologies</span>
          </h2>
          <p>
            We use minimal cookies and browser local storage strictly necessary for website functionality:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3.5 space-y-1">
              <span className="font-semibold text-foreground font-mono">age_verified</span>
              <p className="text-muted-foreground">
                Cookie and local storage flag remembering your confirmation that you are 18+ so you do not have to confirm on every page visit.
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3.5 space-y-1">
              <span className="font-semibold text-foreground font-mono">hotpicshub_reactions_v1</span>
              <p className="text-muted-foreground">
                Client-side localStorage holding your likes, dislikes, and saved photo bookmarks for fast, anonymous instant UI response.
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3.5 space-y-1">
              <span className="font-semibold text-foreground font-mono">sb-*-auth-token</span>
              <p className="text-muted-foreground">
                Secure authentication session cookie if you choose to create a registered user account.
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-3.5 space-y-1">
              <span className="font-semibold text-foreground font-mono">Anonymous Metrics</span>
              <p className="text-muted-foreground">
                Privacy-friendly aggregated Core Web Vitals and performance analytics with zero cross-site advertising tracking.
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            You can configure your browser to reject all cookies or notify you when a cookie is placed. However, blocking essential cookies may cause the age verification modal to re-prompt on every visit.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">5.</span>
            <span>Third-Party Infrastructure Providers</span>
          </h2>
          <p className="text-muted-foreground">
            To provide high-definition, fast image streaming globally, we partner with industry-leading infrastructure providers under strict confidentiality and security terms:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li><strong className="text-foreground">Cloudinary:</strong> Global CDN and media delivery network for fast image decoding and caching.</li>
            <li><strong className="text-foreground">Supabase:</strong> Managed database and user authentication provider operating with SOC2 compliance.</li>
            <li><strong className="text-foreground">Vercel:</strong> Edge network hosting and serverless compute infrastructure.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">6.</span>
            <span>Data Retention and Security</span>
          </h2>
          <p>
            We implement HTTPS / TLS 1.3 encryption across all connections. Server access is restricted to authorized administrative personnel via multi-factor authentication. Routine server logs are automatically rotated and purged periodically.
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">7.</span>
            <span>Your Rights (GDPR, CCPA &amp; Data Deletion)</span>
          </h2>
          <p>
            Depending on your location (such as the European Economic Area, United Kingdom, or California), you may have rights regarding your personal information, including:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
            <li>The right to know what personal data we have collected about you.</li>
            <li>The right to request immediate correction or total deletion of your personal data or account.</li>
            <li>The right to object to or restrict processing.</li>
            <li>The right to data portability.</li>
          </ul>
          <p className="text-muted-foreground">
            To exercise any of these rights, please contact our privacy compliance desk at{' '}
            <a href="mailto:hotpicshub@proton.me" className="text-primary underline">hotpicshub@proton.me</a>. Requests are responded to within thirty (30) days without charge.
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <span className="text-primary font-mono text-base">8.</span>
            <span>Contact Information</span>
          </h2>
          <p className="text-muted-foreground">
            For any inquiries or privacy-related questions, reach out to our team at:
          </p>
          <div className="rounded-lg border border-border/80 bg-background/80 p-4 font-mono text-xs text-foreground">
            Email: <a href="mailto:hotpicshub@proton.me" className="text-primary underline">hotpicshub@proton.me</a>
            <br />
            Online Form:{' '}
            <Link href="/contact" className="text-primary underline font-sans">
              HotPicsHub Contact Page
            </Link>
          </div>
        </section>
      </div>
    </LegalPageShell>
  )
}
