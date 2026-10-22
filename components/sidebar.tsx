'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Home, Grid3x3, User, Sparkles, Video, Bookmark, X, Menu, Shield, LogIn, UserPlus, Film, Upload, Trophy, MessageSquare } from 'lucide-react'

export type SidebarCategory = { id: string; name: string; slug?: string }

interface SidebarProps {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
  /** Controlled open state for mobile drawer (optional) */
  mobileOpen?: boolean
  onMobileClose?: () => void
  isCollapsed?: boolean
  onExpand?: () => void
  isFavoritesActive?: boolean
  onFavoritesClick?: () => void
}

// ---------------------------------------------------------------------------
// Shared nav item renderer
// ---------------------------------------------------------------------------
function NavItem({
  href,
  icon: Icon,
  label,
  active,
  onClick,
  isCollapsed,
  badge,
  badgeClassName,
  external,
}: {
  href: string
  icon: React.ElementType
  label: string
  active?: boolean
  onClick?: (e: React.MouseEvent) => void
  isCollapsed?: boolean
  badge?: string
  badgeClassName?: string
  external?: boolean
}) {
  const isExternal = external || href.startsWith('http')
  const content = (
    <>
      <Icon className={`shrink-0 ${isCollapsed ? 'size-[22px]' : 'size-[18px]'}`} />
      <span className={`whitespace-nowrap transition-all duration-200 flex items-center justify-between flex-1 ${isCollapsed ? 'opacity-0 w-0 ml-0 hidden' : 'opacity-100 ml-3.5'}`}>
        <span>{label}</span>
        {badge && (
          <span className={`inline-flex items-center rounded px-1.5 py-[1px] text-[9px] font-black uppercase tracking-wider ${badgeClassName || 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
            {badge}
          </span>
        )}
      </span>
      
      {/* Tooltip for collapsed mode */}
      {isCollapsed && (
        <div className="absolute left-[52px] z-50 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap flex items-center gap-1.5">
          <span>{label}</span>
          {badge && (
            <span className="rounded bg-red-600 px-1 py-[1px] text-[8px] font-bold text-white">
              {badge}
            </span>
          )}
        </div>
      )}
    </>
  )

  const className = `group relative flex items-center rounded-xl py-3 text-[15px] font-medium transition-colors duration-200 overflow-hidden ${
    active
      ? 'bg-muted text-foreground'
      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
  } ${isCollapsed ? 'w-12 h-12 justify-center px-0 mx-auto' : 'w-full px-4'}`

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        title={label}
        className={className}
      >
        {content}
      </a>
    )
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      title={label}
      aria-current={active ? 'page' : undefined}
      className={className}
    >
      {content}
    </Link>
  )
}

export function Sidebar({
  categories = [],
  activePath,
  isLoggedIn,
  isCollapsed,
  isFavoritesActive,
  onFavoritesClick,
}: SidebarProps) {
  return (
    <aside
      className="hidden md:flex w-full shrink-0 flex-col bg-background h-full"
      aria-label="Main navigation"
    >
      <div className={`flex flex-col gap-1.5 py-4 ${isCollapsed ? 'px-3' : 'px-3'}`}>
        <NavItem
          href="/"
          icon={Home}
          label="Home"
          active={activePath === '/'}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/videos"
          icon={Film}
          label="HD Videos"
          badge="SOON"
          badgeClassName="bg-amber-500/20 text-amber-400 border border-amber-500/40"
          active={activePath === '/videos'}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/categories"
          icon={Grid3x3}
          label="Categories"
          active={activePath?.startsWith('/categories') ?? false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/pornstar"
          icon={User}
          label="Pornstars"
          active={activePath?.startsWith('/pornstar') || activePath?.startsWith('/models') || false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/celebrity"
          icon={Sparkles}
          label="Celebrities"
          active={activePath?.startsWith('/celebrity') || activePath?.startsWith('/celebrities') || false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/creator"
          icon={Video}
          label="Creators"
          active={activePath?.startsWith('/creator') || activePath?.startsWith('/creators') || false}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/leaderboard"
          icon={Trophy}
          label="Leaderboard"
          active={activePath === '/leaderboard'}
          isCollapsed={isCollapsed}
        />

        {isLoggedIn && (
          <NavItem
            href="/favorites"
            icon={Bookmark}
            label="Saved"
            active={isFavoritesActive || activePath === '/favorites'}
            isCollapsed={isCollapsed}
          />
        )}

        <NavItem
          href="/upload"
          icon={Upload}
          label="Upload"
          active={activePath === '/upload'}
          isCollapsed={isCollapsed}
        />
      </div>
    </aside>
  )
}

// ---------------------------------------------------------------------------
// Mobile drawer
// ---------------------------------------------------------------------------
export function MobileSidebarDrawer({
  categories = [],
  activePath,
  isLoggedIn,
  isAdmin,
  open,
  onClose,
  isFavoritesActive,
}: {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
  isAdmin?: boolean
  open: boolean
  onClose: () => void
  isFavoritesActive?: boolean
  onFavoritesClick?: () => void
}) {
  const drawerRef = useRef<HTMLDivElement>(null)

  // Close on Escape key
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="absolute left-0 top-0 bottom-0 w-72 bg-background border-r border-border shadow-2xl flex flex-col"
        style={{ animation: 'slideInLeft 200ms ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-4">
          <Link
            href="/"
            className="flex items-center text-base font-semibold tracking-tight uppercase whitespace-nowrap select-none"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            onClick={onClose}
          >
            <span className="whitespace-nowrap leading-none">HotPicsHub</span>
            <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
              BETA
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition"
            aria-label="Close navigation menu"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 overflow-y-auto p-4">
          <NavItem
            href="/"
            icon={Home}
            label="Home"
            active={activePath === '/'}
            onClick={onClose}
          />

          <NavItem
            href="/videos"
            icon={Film}
            label="HD Videos"
            badge="SOON"
            badgeClassName="bg-amber-500/20 text-amber-400 border border-amber-500/40"
            active={activePath === '/videos'}
            onClick={onClose}
          />

          <NavItem
            href="/categories"
            icon={Grid3x3}
            label="Categories"
            active={activePath?.startsWith('/categories') ?? false}
            onClick={onClose}
          />

          <NavItem
            href="/pornstar"
            icon={User}
            label="Pornstars"
            active={activePath?.startsWith('/pornstar') || activePath?.startsWith('/models') || false}
            onClick={onClose}
          />

          <NavItem
            href="/celebrity"
            icon={Sparkles}
            label="Celebrities"
            active={activePath?.startsWith('/celebrity') || activePath?.startsWith('/celebrities') || false}
            onClick={onClose}
          />

          <NavItem
            href="/creator"
            icon={Video}
            label="Creators"
            active={activePath?.startsWith('/creator') || activePath?.startsWith('/creators') || false}
            onClick={onClose}
          />

          <NavItem
            href="/leaderboard"
            icon={Trophy}
            label="Leaderboard"
            active={activePath === '/leaderboard'}
            onClick={onClose}
          />

          {isLoggedIn && (
            <>
              <NavItem
                href="/favorites"
                icon={Bookmark}
                label="Saved"
                active={isFavoritesActive || activePath === '/favorites'}
                onClick={onClose}
              />
              <NavItem
                href="/profile"
                icon={User}
                label="My Profile"
                active={activePath === '/profile'}
                onClick={onClose}
              />
            </>
          )}

          <NavItem
            href="/upload"
            icon={Upload}
            label="Upload Image"
            active={activePath === '/upload'}
            onClick={onClose}
          />

          {/* Category links for crawler and mobile discovery */}
          {categories.length > 0 && (
            <div className="mt-2 flex flex-col gap-1 border-t border-border/60 pt-3">
              <span className="px-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Browse Categories
              </span>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={onClose}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    activePath === `/categories/${cat.slug}`
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}

          {/* Admin dashboard (mobile) */}
          {isLoggedIn && isAdmin && (
            <NavItem
              href="/admin"
              icon={Shield}
              label="Admin Dashboard"
              onClick={onClose}
            />
          )}

          {/* Feedback & Suggestions item in mobile drawer */}
          <button
            type="button"
            onClick={() => {
              onClose()
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('open-feedback'))
              }
            }}
            className="flex items-center rounded-xl py-3 px-4 text-[15px] font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors duration-200"
          >
            <MessageSquare className="size-[18px] shrink-0" />
            <span className="ml-3.5">Feedback &amp; Suggestions</span>
          </button>

          {/* Auth links (mobile) — moved here from the removed header hamburger menu */}
          {!isLoggedIn && (
            <div className="mt-2 flex flex-col gap-2 border-t border-border/60 pt-4">
              <NavItem
                href="/login"
                icon={LogIn}
                label="Log in"
                onClick={onClose}
              />
              <NavItem
                href="/register"
                icon={UserPlus}
                label="Register"
                onClick={onClose}
              />
            </div>
          )}
        </nav>
      </div>

      <style>{`
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Hamburger button (for the header)
// ---------------------------------------------------------------------------
export function HamburgerButton({
  onClick,
  className,
}: {
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open navigation menu"
      className={`grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground md:hidden ${className ?? ''}`}
    >
      <Menu className="size-4" />
    </button>
  )
}
