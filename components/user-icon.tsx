'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

const USER_ICON_CACHE_KEY = 'hph_user_icon_v1'
const USER_ICON_TTL_MS = 10 * 60 * 1000

export function UserIcon({ isAdmin: _isAdminProp = false }: { isAdmin?: boolean } = {}) {
  const [initial, setInitial] = useState<string | null>(null)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    async function fetchUser() {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      const user = session?.user
      if (!user || !active) return

      // Reuse short-lived sessionStorage cache to avoid querying `profiles` on every route change
      try {
        const raw = sessionStorage.getItem(USER_ICON_CACHE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (
            parsed?.userId === user.id &&
            typeof parsed.ts === 'number' &&
            Date.now() - parsed.ts < USER_ICON_TTL_MS
          ) {
            setInitial(parsed.initial || '?')
            setAvatarUrl(parsed.avatarUrl || null)
            return
          }
        }
      } catch {}

      const { data: profile } = await supabase
        .from('profiles')
        .select('name, email, avatar_url')
        .eq('id', user.id)
        .maybeSingle()

      if (!active) return
      const name = profile?.name || user.user_metadata?.display_name || ''
      const displayString = name || profile?.email || user.email || '?'
      const nextInitial = displayString.charAt(0).toUpperCase()
      const nextAvatar = profile?.avatar_url || user.user_metadata?.avatar_url || null

      setInitial(nextInitial)
      setAvatarUrl(nextAvatar)

      try {
        sessionStorage.setItem(
          USER_ICON_CACHE_KEY,
          JSON.stringify({
            userId: user.id,
            initial: nextInitial,
            avatarUrl: nextAvatar,
            ts: Date.now(),
          })
        )
      } catch {}
    }
    fetchUser()
    return () => {
      active = false
    }
  }, [])

  if (!initial) return null

  return (
    <Link 
      href="/profile"
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground select-none hover:opacity-90 transition shadow-sm overflow-hidden" 
      title="User Profile"
      aria-label="User Profile"
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt="User Avatar" className="size-full object-cover" />
      ) : (
        initial
      )}
    </Link>
  )
}


