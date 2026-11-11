'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Upload,
  Layers,
  Images,
  Grid3x3,
  Tags,
  User,
  Star,
  Video,
  Users,
  ExternalLink,
  DownloadCloud,
  Camera,
} from 'lucide-react'

export interface AdminNavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/pornpics', label: 'Pornpics Import', icon: DownloadCloud },
  { href: '/admin/instagram', label: 'Instagram Extension', icon: Camera },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/users', label: 'User accounts', icon: Users },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/pornstars', label: 'Pornstars', icon: User },
  { href: '/admin/celebrities', label: 'Celebrities', icon: Star },
  { href: '/admin/creators', label: 'Creators', icon: Video },
]

export function isNavActive(href: string, pathname: string): boolean {
  if (href === '/admin') {
    return pathname === '/admin'
  }
  if (href === '/admin/pornstars' || href === '/admin/models') {
    return pathname.startsWith('/admin/pornstars') || pathname.startsWith('/admin/models')
  }
  if (href === '/admin/users') {
    return pathname.startsWith('/admin/users') || pathname.startsWith('/admin/accounts')
  }
  return pathname.startsWith(href)
}

export function AdminSidebar({ active }: { active?: string }) {
  const currentPath = usePathname() || ''
  const effectivePath = active || currentPath

  return (
    <aside className="hidden md:flex sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-border/80 bg-background/95 md:bg-sidebar/95 backdrop-blur-md p-5 z-30 overflow-y-auto scrollbar-none select-none">
      {/* Brand Header */}
      <Link
        href="/admin"
        className="flex items-center gap-3 font-semibold transition hover:opacity-90 shrink-0 pb-1"
        style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
      >
        <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/60 shadow-md flex items-center justify-center">
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-base font-bold tracking-tight text-white">HotPicsHub</span>
          <span className="text-sm font-medium text-white/90">Studio</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="mt-7 flex flex-col gap-1 text-sm font-medium flex-1">
        {ADMIN_NAV_ITEMS.map((link) => {
          const isActive = isNavActive(link.href, effectivePath)
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-colors duration-150 ${
                isActive
                  ? 'bg-white/15 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`size-4.5 shrink-0 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
              <span className="truncate">{link.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer link to public gallery */}
      <div className="mt-auto pt-6 border-t border-border/50 shrink-0">
        <Link
          href="/"
          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
        >
          <span>View Public Gallery</span>
          <ExternalLink className="size-3.5" />
        </Link>
      </div>
    </aside>
  )
}

export function AdminMobileNav({ active }: { active?: string }) {
  const currentPath = usePathname() || ''
  const effectivePath = active || currentPath

  return (
    <div className="border-b border-border bg-background/95 backdrop-blur md:hidden sticky top-0 z-40">
      <div className="flex items-center justify-between p-4">
        <Link
          href="/admin"
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
        >
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-7 rounded-lg object-cover" />
          HotPicsHub Studio
        </Link>
        <Link
          href="/"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <span>Public site</span>
          <ExternalLink className="size-3" />
        </Link>
      </div>
      <nav className="flex gap-1.5 overflow-x-auto px-4 pb-3 text-xs scrollbar-none">
        {ADMIN_NAV_ITEMS.map((link) => {
          const isActive = isNavActive(link.href, effectivePath)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 font-medium transition ${
                isActive
                  ? 'bg-muted text-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
