'use client'

import { useState, useEffect, useRef } from 'react'
import { Home, Grid3x3, User, Heart, ChevronDown, X, Menu } from 'lucide-react'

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
}: {
  href: string
  icon: React.ElementType
  label: string
  active?: boolean
  onClick?: (e: React.MouseEvent) => void
  isCollapsed?: boolean
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex items-center rounded-xl py-3 text-[15px] font-medium transition-colors duration-200 overflow-hidden ${
        active
          ? 'bg-muted text-foreground'
          : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
      } ${isCollapsed ? 'w-12 h-12 justify-center px-0 mx-auto' : 'w-full px-4'}`}
    >
      <Icon className={`shrink-0 ${isCollapsed ? 'size-[22px]' : 'size-[18px]'}`} />
      <span className={`whitespace-nowrap transition-all duration-200 ${isCollapsed ? 'opacity-0 w-0 ml-0 hidden' : 'opacity-100 ml-3.5'}`}>
        {label}
      </span>
      
      {/* Tooltip for collapsed mode */}
      {isCollapsed && (
        <div className="absolute left-[52px] z-50 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap">
          {label}
        </div>
      )}
    </a>
  )
}

// ---------------------------------------------------------------------------
// Category dropdown inside sidebar
// ---------------------------------------------------------------------------
function CategoryDropdown({
  categories,
  activePath,
  defaultOpen,
  onNavClick,
  isCollapsed,
}: {
  categories: SidebarCategory[]
  activePath?: string
  defaultOpen?: boolean
  onNavClick?: () => void
  isCollapsed?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen ?? true)
  const [popoverOpen, setPopoverOpen] = useState(false)
  const isCategoryActive = activePath?.startsWith('/categories')
  const displayCats = categories.slice(0, 6)
  
  const popoverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!popoverOpen) return
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setPopoverOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [popoverOpen])

  return (
    <div className="relative" ref={popoverRef}>
      <button
        type="button"
        aria-expanded={isCollapsed ? popoverOpen : open}
        onClick={() => {
          if (isCollapsed) {
            setPopoverOpen(!popoverOpen)
          } else {
            setOpen(!open)
          }
        }}
        className={`group relative flex items-center rounded-xl py-3 text-[15px] font-medium transition-colors duration-200 overflow-hidden ${
          isCategoryActive || (isCollapsed && popoverOpen)
            ? 'bg-muted text-foreground'
            : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
        } ${isCollapsed ? 'w-12 h-12 justify-center px-0 mx-auto' : 'w-full px-4'}`}
      >
        <Grid3x3 className={`shrink-0 ${isCollapsed ? 'size-[22px]' : 'size-[18px]'}`} />
        <span className={`flex-1 text-left whitespace-nowrap transition-all duration-200 ${isCollapsed ? 'opacity-0 w-0 ml-0 hidden' : 'opacity-100 ml-3.5'}`}>
          Categories
        </span>
        {!isCollapsed && (
          <ChevronDown
            className={`size-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        )}
        
        {/* Tooltip for collapsed mode */}
        {isCollapsed && !popoverOpen && (
          <div className="absolute left-[52px] z-50 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-semibold text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 pointer-events-none whitespace-nowrap">
            Categories
          </div>
        )}
      </button>

      {/* Expanded Inline Accordion */}
      {!isCollapsed && (
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-1 ml-4 pl-4 border-l border-border/50 flex flex-col gap-0.5">
              {displayCats.map((cat) => {
                const slug = cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')
                const href = `/categories/${slug}`
                const active = activePath === href
                return (
                  <a
                    key={cat.id}
                    href={href}
                    onClick={onNavClick}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center rounded-lg px-3 py-2 text-[14px] transition-colors duration-150 ${
                      active
                        ? 'bg-muted text-foreground font-medium'
                        : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    }`}
                  >
                    {cat.name}
                  </a>
                )
              })}
              <a
                href="/categories"
                onClick={onNavClick}
                aria-current={activePath === '/categories' ? 'page' : undefined}
                className={`mt-1 flex items-center rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-150 ${
                  activePath === '/categories'
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                View all categories →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Collapsed Popover Submenu */}
      {isCollapsed && popoverOpen && (
        <div className="absolute left-[60px] top-0 z-50 w-[220px] rounded-xl border border-border bg-popover shadow-xl p-1.5 animate-in fade-in slide-in-from-left-2">
          {displayCats.map((cat) => {
            const slug = cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')
            const href = `/categories/${slug}`
            const active = activePath === href
            return (
              <a
                key={cat.id}
                href={href}
                onClick={() => { setPopoverOpen(false); onNavClick?.(); }}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center rounded-lg px-3 py-2.5 text-[14px] transition-colors duration-150 ${
                  active
                    ? 'bg-muted text-foreground font-medium'
                    : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                {cat.name}
              </a>
            )
          })}
          <a
            href="/categories"
            onClick={() => { setPopoverOpen(false); onNavClick?.(); }}
            className="mt-1 flex items-center rounded-lg px-3 py-2.5 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors duration-150"
          >
            View all categories →
          </a>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Desktop sidebar (persistent)
// ---------------------------------------------------------------------------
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

        <CategoryDropdown
          categories={categories}
          activePath={activePath}
          defaultOpen={activePath?.startsWith('/categories') ?? true}
          isCollapsed={isCollapsed}
        />

        <NavItem
          href="/models"
          icon={User}
          label="Models"
          active={activePath?.startsWith('/models') ?? false}
          isCollapsed={isCollapsed}
        />

        {isLoggedIn && (
          <NavItem
            href="#"
            icon={Heart}
            label="Favorites"
            active={isFavoritesActive || activePath === '/favorites'}
            isCollapsed={isCollapsed}
            onClick={(e) => {
              if (onFavoritesClick) {
                e.preventDefault()
                onFavoritesClick()
              }
            }}
          />
        )}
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
  open,
  onClose,
}: {
  categories?: SidebarCategory[]
  activePath?: string
  isLoggedIn?: boolean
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
          <a
            href="/"
            className="text-base font-semibold tracking-tight uppercase"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            onClick={onClose}
          >
            Gooner Hub
          </a>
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

          <CategoryDropdown
            categories={categories}
            activePath={activePath}
            defaultOpen={activePath?.startsWith('/categories') ?? false}
            onNavClick={onClose}
          />

          <NavItem
            href="/models"
            icon={User}
            label="Models"
            active={activePath?.startsWith('/models') ?? false}
            onClick={onClose}
          />

          {isLoggedIn && (
            <NavItem
              href="#"
              icon={Heart}
              label="Favorites"
              active={isFavoritesActive || activePath === '/favorites'}
              onClick={(e) => {
                if (onFavoritesClick) {
                  e.preventDefault()
                  onFavoritesClick()
                }
                onClose()
              }}
            />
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
