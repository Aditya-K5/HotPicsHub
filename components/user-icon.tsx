'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { logout, updateDisplayName } from '@/lib/actions/auth-actions'
import { Loader2, LogOut, Edit2, Check, X, Shield, User as UserIconLucide, Upload, Activity } from 'lucide-react'

export function UserIcon({ isAdmin: isAdminProp = false }: { isAdmin?: boolean } = {}) {
  const [initial, setInitial] = useState<string | null>(null)
  const [displayName, setDisplayName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [isAdmin, setIsAdmin] = useState(false)

  const [isOpen, setIsOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState('')
  const [loading, setLoading] = useState(false)

  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setIsEditing(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    async function fetchUser() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()
        
      const name = profile?.name || user.user_metadata?.display_name || ''
      const displayString = name || profile?.email || user.email || '?'
      
      setDisplayName(name || 'Anonymous User')
      setEditName(name || '')
      setEmail(user.email || '')
      setInitial(displayString.charAt(0).toUpperCase())
      // Admin status comes from the server (which checks ADMIN_USER_ID)
      // or from the user's profile role in the database — never hardcoded.
      setIsAdmin(isAdminProp || profile?.role === 'admin')
    }
    fetchUser()
  }, [])

  async function handleSaveName() {
    setLoading(true)
    const formData = new FormData()
    formData.append('display_name', editName)
    const res = await updateDisplayName(formData)
    if (!res?.error) {
      setDisplayName(editName || 'Anonymous User')
      setInitial((editName || email || '?').charAt(0).toUpperCase())
      setIsEditing(false)
    }
    setLoading(false)
  }

  if (!initial) return null

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground select-none hover:opacity-90 transition shadow-sm" 
        title="User Profile"
        aria-label="User Profile"
      >
        {initial}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-border bg-popover p-4 shadow-xl">
          <div className="flex flex-col gap-1 pb-3 mb-3 border-b border-border">
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 h-8 w-full rounded-lg border border-input bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-ring/10"
                  placeholder="Display name"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                />
                <button onClick={handleSaveName} disabled={loading} className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                  {loading ? <Loader2 className="size-3 animate-spin" /> : <Check className="size-3" />}
                </button>
                <button onClick={() => { setIsEditing(false); setEditName(displayName === 'Anonymous User' ? '' : displayName) }} className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground hover:bg-muted/80">
                  <X className="size-3" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between group">
                <p className="font-semibold text-sm truncate pr-2">{displayName}</p>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="text-muted-foreground opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition hover:text-foreground"
                  aria-label="Edit display name"
                >
                  <Edit2 className="size-3.5" />
                </button>
              </div>
            )}
            {!isEditing && <p className="text-xs text-muted-foreground truncate">{email}</p>}
          </div>

          <div className="flex flex-col gap-1 mb-3">
            <Link
              href="/profile"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition"
            >
              <UserIconLucide className="size-4 text-muted-foreground" />
              My Profile &amp; Uploads
            </Link>

            <Link
              href="/profile?tab=activity"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition"
            >
              <Activity className="size-4 text-primary" />
              My Activity
            </Link>

            <Link
              href="/upload"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition"
            >
              <Upload className="size-4 text-primary" />
              Upload Photo
            </Link>

            {isAdmin && (
              <a 
                href="/admin" 
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition"
              >
                <Shield className="size-4 text-amber-500" />
                Admin Dashboard
              </a>
            )}
          </div>

          <form action={logout}>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-destructive/10 text-destructive py-2 text-sm font-medium transition hover:bg-destructive/20">
              <LogOut className="size-4" />
              Log out
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

