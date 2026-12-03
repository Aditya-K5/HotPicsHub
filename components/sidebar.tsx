'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Home, Grid3x3, User, Star, Video, X, Menu, Shield, LogIn, UserPlus, MessageSquare, Bookmark, FolderHeart } from 'lucide-react'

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
  className: customClassName,
}: {
  href: string
  icon: React.ElementType
  label: string
  active?: boolean
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
  isCollapsed?: boolean
  badge?: string
  badgeClassName?: string
  external?: boolean
  className?: string
}) {
  const isExternal = external || href.startsWith('http')
  const content = (
    <>
      <Icon className="size-5 shrink-0" />
      <div
        className={`ml-3.5 flex items-center justify-between flex-1 min-w-0 transition-all duration-200 ease-out whitespace-nowrap ${
          isCollapsed
            ? 'opacity-0 max-w-0 -translate-x-2 pointer-events-none'
            : 'opacity-100 max-w-[200px] translate-x-0'
        }`}
      >
        <span className="truncate">{label}</span>
        {badge && (
          <span
            className={`ml-2 inline-flex items-center rounded px-1.5 py-[1px] text-[9px] font-black uppercase tracking-wider shrink-0 ${
              badgeClassName || 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}
          >
            {badge}
          </span>
        )}
      </div>
    </>
  )

  const className = `group relative flex items-center rounded-xl h-11 text-[15px] font-medium transition-colors duration-150 overflow-hidden w-full px-3.5 select-none touch-manipulation ${
    active
      ? 'bg-muted text-foreground font-semibold'
      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
  } ${customClassName ?? ''}`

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
  isCollapsed = true,
  isFavoritesActive,
  onFavoritesClick,
}: SidebarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isHovered, setIsHovered] = useState(false)
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null)
  const asideRef = useRef<HTMLElement>(null)

  const currentPath = activePath || pathname

  const handleMouseEnter = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    leaveTimerRef.current = setTimeout(() => {
      setIsHovered(false)
    }, 140)
  }

  // Collapse immediately upon route change
  useEffect(() => {
    setIsHovered(false)
  }, [currentPath])

  // Click outside listener for safety
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (asideRef.current && !asideRef.current.contains(e.target as Node)) {
        setIsHovered(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current)
    }
  }, [])

  const effectiveCollapsed = isCollapsed && !isHovered

  const handleItemNav = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }

    if (href === currentPath) {
      e.preventDefault()
      if (href === '/') {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('hph-reset-home'))
        }
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      setIsHovered(false)
      return
    }

    e.preventDefault()
    router.push(href)
  }

  return (
    <aside
      ref={asideRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsHovered(false)
        }
      }}
      className={`hidden md:flex flex-col bg-[#181818] h-full absolute top-0 left-0 transition-[width,box-shadow,border-color] duration-300 ease-out border-r border-white/10 z-30 select-none overflow-x-hidden ${
        isHovered
          ? 'w-60 shadow-[8px_0_30px_rgba(0,0,0,0.6)] border-white/15'
          : 'w-[72px] shadow-none'
      }`}
      aria-label="Main navigation"
    >
      <div className="flex flex-col gap-1.5 py-4 px-3 flex-1 overflow-y-auto overflow-x-hidden">
        <NavItem
          href="/"
          icon={Home}
          label="Home"
          active={currentPath === '/'}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/', e)}
        />

        <NavItem
          href="/categories"
          icon={Grid3x3}
          label="Categories"
          active={currentPath?.startsWith('/categories') ?? false}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/categories', e)}
        />

        <NavItem
          href="/collections"
          icon={FolderHeart}
          label="Collections"
          active={currentPath?.startsWith('/collections') ?? false}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/collections', e)}
        />

        <NavItem
          href="/community"
          icon={MessageSquare}
          label="Community"
          active={currentPath?.startsWith('/community') ?? false}
          isCollapsed={effectiveCollapsed}
          badge="NEW"
          onClick={(e) => handleItemNav('/community', e)}
        />

        <NavItem
          href="/pornstar"
          icon={User}
          label="Pornstars"
          active={currentPath?.startsWith('/pornstar') || currentPath?.startsWith('/models') || false}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/pornstar', e)}
        />

        <NavItem
          href="/celebrity"
          icon={Star}
          label="Celebrities"
          active={currentPath?.startsWith('/celebrity') || currentPath?.startsWith('/celebrities') || false}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/celebrity', e)}
        />

        <NavItem
          href="/creator"
          icon={Video}
          label="Creators"
          active={currentPath?.startsWith('/creator') || currentPath?.startsWith('/creators') || false}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/creator', e)}
        />

        <NavItem
          href="/favorites"
          icon={Bookmark}
          label="Favorites"
          active={currentPath === '/favorites'}
          isCollapsed={effectiveCollapsed}
          onClick={(e) => handleItemNav('/favorites', e)}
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
  const router = useRouter()
  const pathname = usePathname()
  const drawerRef = useRef<HTMLDivElement>(null)

  const currentPath = activePath || pathname

  // Only close on route change when pathname actually changes (not on initial mount)
  const prevPathRef = useRef(pathname)
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname
      onClose()
    }
  }, [pathname, onClose])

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
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const handleMobileNav = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }

    e.preventDefault()

    if (href === currentPath) {
      if (href === '/') {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('hph-reset-home'))
        }
      }
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      onClose()
      return
    }

    // Programmatically push the new route FIRST
    router.push(href)
    // Then close the drawer
    onClose()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[70] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 md:bg-black/50 md:backdrop-blur-sm cursor-pointer touch-manipulation"
        onClick={onClose}
        aria-hidden="true"
        style={{ animation: 'fadeIn 200ms ease-out' }}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#181818] border-r border-white/10 shadow-2xl flex flex-col z-10 overscroll-contain"
        style={{ animation: 'slideInLeft 200ms ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-4 shrink-0">
          <Link
            href="/"
            className="flex items-center text-base font-semibold tracking-tight uppercase whitespace-nowrap select-none touch-manipulation"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            onClick={(e) => handleMobileNav('/', e)}
          >
            <span className="whitespace-nowrap leading-none">HotPicsHub</span>
            <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
              BETA
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 min-h-[44px] min-w-[44px] place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition touch-manipulation cursor-pointer active:scale-95"
            aria-label="Close navigation menu"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1.5 overflow-y-auto overscroll-contain p-4 pb-16 touch-pan-y">
          <NavItem
            href="/"
            icon={Home}
            label="Home"
            active={currentPath === '/'}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/', e)}
          />

          <NavItem
            href="/categories"
            icon={Grid3x3}
            label="Categories"
            active={currentPath?.startsWith('/categories') ?? false}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/categories', e)}
          />

          <NavItem
            href="/collections"
            icon={FolderHeart}
            label="Collections"
            active={currentPath?.startsWith('/collections') ?? false}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/collections', e)}
          />

          <NavItem
            href="/community"
            icon={MessageSquare}
            label="Community"
            active={currentPath?.startsWith('/community') ?? false}
            className="my-0.5"
            badge="NEW"
            onClick={(e) => handleMobileNav('/community', e)}
          />

          <NavItem
            href="/pornstar"
            icon={User}
            label="Pornstars"
            active={currentPath?.startsWith('/pornstar') || currentPath?.startsWith('/models') || false}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/pornstar', e)}
          />

          <NavItem
            href="/celebrity"
            icon={Star}
            label="Celebrities"
            active={currentPath?.startsWith('/celebrity') || currentPath?.startsWith('/celebrities') || false}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/celebrity', e)}
          />

          <NavItem
            href="/creator"
            icon={Video}
            label="Creators"
            active={currentPath?.startsWith('/creator') || currentPath?.startsWith('/creators') || false}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/creator', e)}
          />

          <NavItem
            href="/favorites"
            icon={Bookmark}
            label="Favorites"
            active={currentPath === '/favorites'}
            className="my-0.5"
            onClick={(e) => handleMobileNav('/favorites', e)}
          />

          {isLoggedIn && (
            <NavItem
              href="/profile"
              icon={User}
              label="My Profile"
              active={currentPath === '/profile'}
              className="my-0.5"
              onClick={(e) => handleMobileNav('/profile', e)}
            />
          )}

          {/* Category links for crawler and mobile discovery */}
          {categories.length > 0 && (
            <div className="mt-2.5 flex flex-col gap-1 border-t border-border/60 pt-3">
              <span className="px-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Browse Categories
              </span>
              {categories.map((cat) => {
                const catHref = `/categories/${cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')}`
                return (
                  <Link
                    key={cat.id}
                    href={catHref}
                    onClick={(e) => handleMobileNav(catHref, e)}
                    className={`px-4 py-2.5 my-0.5 rounded-xl text-sm font-medium transition-colors touch-manipulation ${
                      currentPath === `/categories/${cat.slug}`
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    }`}
                  >
                    {cat.name}
                  </Link>
                )
              })}
            </div>
          )}

          {/* Admin dashboard (mobile) */}
          {isLoggedIn && isAdmin && (
            <NavItem
              href="/admin"
              icon={Shield}
              label="Admin Dashboard"
              active={currentPath?.startsWith('/admin')}
              className="my-0.5"
              onClick={(e) => handleMobileNav('/admin', e)}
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
            className="flex items-center rounded-xl py-3 px-4 my-1 text-[15px] font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors duration-200 touch-manipulation cursor-pointer"
          >
            <MessageSquare className="size-[18px] shrink-0" />
            <span className="ml-3.5">Feedback &amp; Suggestions</span>
          </button>

          {/* Auth links (mobile) */}
          {!isLoggedIn && (
            <div className="mt-3 flex flex-col gap-2 border-t border-border/60 pt-4">
              <NavItem
                href="/login"
                icon={LogIn}
                label="Log in"
                active={currentPath === '/login'}
                className="my-0.5"
                onClick={(e) => handleMobileNav('/login', e)}
              />
              <NavItem
                href="/register"
                icon={UserPlus}
                label="Register"
                active={currentPath === '/register'}
                className="my-0.5"
                onClick={(e) => handleMobileNav('/register', e)}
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
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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
      className={`grid size-10 min-h-[44px] min-w-[44px] place-items-center rounded-full border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-95 md:hidden touch-manipulation cursor-pointer ${className ?? ''}`}
    >
      <Menu className="size-5" />
    </button>
  )
}
