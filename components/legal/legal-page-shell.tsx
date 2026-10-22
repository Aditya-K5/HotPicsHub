'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Shield, AlertTriangle, FileText, Lock, Mail, Scale, ChevronRight } from 'lucide-react'
import { Footer } from '@/components/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

interface LegalPageShellProps {
  title: string
  subtitle: string
  lastUpdated?: string
  children: React.ReactNode
}

export function LegalPageShell({
  title,
  subtitle,
  lastUpdated = 'October 2026',
  children,
}: LegalPageShellProps) {
  const pathname = usePathname()

  const navItems = [
    { label: 'Terms of Service', href: '/terms', icon: FileText },
    { label: 'Privacy Policy', href: '/privacy', icon: Lock },
    { label: 'DMCA Takedown', href: '/dmca', icon: Scale },
    { label: '18 U.S.C. 2257', href: '/2257', icon: Shield },
    { label: 'Contact Us', href: '/contact', icon: Mail },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      {/* ── Top Header ────────────────────────────────────────────── */}
      <header className="border-b border-border/60 bg-background/85 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto max-w-[1400px] px-4 py-3 md:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight uppercase whitespace-nowrap select-none leading-none hover:opacity-90 transition"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
          >
            HotPicsHub
          </Link>

          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto text-xs font-medium">
            <Link
              href="/categories"
              className="text-muted-foreground hover:text-foreground transition whitespace-nowrap"
            >
              Categories
            </Link>
            <Link
              href="/pornstar"
              className="text-muted-foreground hover:text-foreground transition whitespace-nowrap"
            >
              Pornstars
            </Link>
            <Link
              href="/tags"
              className="text-muted-foreground hover:text-foreground transition whitespace-nowrap"
            >
              Tags
            </Link>
            <Link
              href="/leaderboard"
              className="text-muted-foreground hover:text-foreground transition whitespace-nowrap hidden sm:inline"
            >
              Leaderboard
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 font-semibold text-primary hover:bg-primary/20 transition whitespace-nowrap"
            >
              Support
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main Container ────────────────────────────────────────── */}
      <main className="mx-auto max-w-[1200px] px-4 py-8 md:px-8 md:py-12 flex-1 w-full">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Legal & Compliance' },
            { name: title },
          ]}
          className="mb-6"
        />

        {/* Hero title */}
        <div className="border-b border-border/60 pb-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-3">
                <Shield className="size-3.5" />
                <span>Legal & Compliance Center</span>
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground">
                {title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            </div>
            <div className="text-right text-xs text-muted-foreground font-mono">
              Last updated: <span className="text-foreground font-medium">{lastUpdated}</span>
            </div>
          </div>

          {/* Quick Legal Navigation Tabs */}
          <nav className="mt-6 flex flex-wrap items-center gap-2 pt-2 border-t border-border/40" aria-label="Legal navigation">
            {navItems.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-foreground text-background shadow'
                      : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="size-3.5" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* ── MANDATORY ZERO-TOLERANCE BANNER ────────────────────── */}
        <div className="mb-8 rounded-xl border border-red-500/30 bg-red-950/20 p-4 sm:p-5 text-xs leading-relaxed text-red-200 backdrop-blur-sm shadow-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle className="size-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="text-sm font-bold text-red-100 uppercase tracking-wide">
                Strict 18+ Age Requirement &amp; Zero Tolerance for Underage Material
              </h2>
              <p>
                HotPicsHub has an absolute <strong>ZERO TOLERANCE</strong> policy against child sexual abuse material (CSAM), non-consensual imagery, or any depiction of minors under the age of 18 (including mature/adult roleplay portraying under-18 individuals). All models featured on this site were confirmed to be at least 18 years of age at the time of creation.
              </p>
              <p className="text-red-300/90 text-[11px]">
                Any suspected underage content or violation is immediately purged and reported to the National Center for Missing and Exploited Children (NCMEC) and federal law enforcement agencies along with all identifying IP and session data.
              </p>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 sm:p-8 md:p-10 shadow-sm backdrop-blur-sm">
          {children}
        </div>
      </main>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <Footer />
    </div>
  )
}
