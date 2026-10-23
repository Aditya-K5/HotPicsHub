'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export function UserIcon({ isAdmin: _isAdminProp = false }: { isAdmin?: boolean } = {}) {
  const [initial, setInitial] = useState<string | null>(null)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)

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
      
      setInitial(displayString.charAt(0).toUpperCase())
      setAvatarUrl(profile?.avatar_url || user.user_metadata?.avatar_url || null)
    }
    fetchUser()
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


