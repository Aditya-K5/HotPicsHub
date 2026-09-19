import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js'

// ---------------------------------------------------------------------------
// Cookie-less, session-less Supabase client for PUBLIC reads.
//
// `createClient()` (the SSR helper) is bound to the caller's cookies: Supabase
// may refresh a token mid-request, which would attach a `Set-Cookie` header to
// the response and make it uncacheable — and, worse, it means the same endpoint
// produces different results depending on who is asking.
//
// Every public read (`categories`, `models`, `tags`, published `images` and
// `image_tags`) is allowed to the `anon` role by RLS, so this client yields the
// exact same rows for every visitor. That is precisely the property a shared
// cache needs: one response, safe to serve to anyone.
// ---------------------------------------------------------------------------

let instance: SupabaseClient | null = null

export function createPublicClient(): SupabaseClient {
  if (instance) return instance

  instance = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  )

  return instance
}