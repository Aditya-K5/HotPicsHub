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
  onClick?: () => void
  isCollapsed?: boolean
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      title={isCollapsed ? label : undefined}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors duration-150 ${
        active
          ? 'bg-muted text-foreground'
          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
      } ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}
    >
      <Icon className="size-5 shrink-0" />
      {!isCollapsed && <span>{label}</span>}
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
  onExpand,
}: {
  categories: SidebarCategory[]
  activePath?: string
  defaultOpen?: boolean
  onNavClick?: () => void
  isCollapsed?: boolean
  onExpand?: () => void
}) {
  const [open, setOpen] = useState(defaultOpen ?? true)

  const isCategoryActive = activePath?.startsWith('/categories')

  return (
    <div>
      <button
        type="button"
        title={isCollapsed ? 'Categories' : undefined}
        aria-expanded={open}
        onClick={() => {
          if (isCollapsed && onExpand) {
            onExpand()
            setOpen(true)
          } else {
            setOpen(!open)
          }
        }}
        className={`flex w-full items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors duration-150 ${
          isCategoryActive
            ? 'bg-muted text-foreground'
            : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
        } ${isCollapsed ? 'justify-center px-0' : 'px-3'}`}
      >
        <Grid3x3 className="size-5 shrink-0" />
        {!isCollapsed && (
          <>
            <span className="flex-1 text-left">Categories</span>
            <ChevronDown
              className={`size-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </>
        )}
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open && !isCollapsed ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-0.5 ml-3 pl-4 border-l border-border/50 flex flex-col">
            {categories.map((cat) => {
              const slug = cat.slug || cat.name.toLowerCase().replace(/\s+/g, '-')
              const href = `/categories/${slug}`
              const active = activePath === href
              return (
                <a
                  key={cat.id}
                  href={href}
                  onClick={onNavClick}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors duration-150 ${
                    active
                      ? 'bg-muted text-foreground font-medium'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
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
              className={`mt-1 flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium transition-colors duration-150 ${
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
  onExpand,
}: SidebarProps) {
  return (
    <aside
      className="hidden md:flex w-full shrink-0 flex-col bg-background"
      aria-label="Main navigation"
    >
      <div className={`flex flex-col gap-1 py-6 ${isCollapsed ? 'px-3 items-center' : 'px-4'}`}>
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
          onExpand={onExpand}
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
            href="/favorites"
            icon={Heart}
            label="Favorites"
            active={activePath === '/favorites'}
            isCollapsed={isCollapsed}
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
              href="/favorites"
              icon={Heart}
              label="Favorites"
              active={activePath === '/favorites'}
              onClick={onClose}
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
