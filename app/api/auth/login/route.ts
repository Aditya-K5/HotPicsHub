import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/cache'
import { getClientIp, verifySameOrigin } from '@/lib/auth-security'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const ip = getClientIp(request.headers)
  const rateCheck = await checkRateLimit(`auth:login:ip:${ip}`, {
    limit: 10,
    windowSeconds: 60,
  })

  if (!rateCheck.success) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please try again in a minute.' },
      { status: 429 }
    )
  }

  const { email: rawEmail, password } = await request.json().catch(() => ({}))
  const email = (rawEmail || '').trim().toLowerCase()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  const accountCheck = await checkRateLimit(`auth:login:acc:${email}`, {
    limit: 10,
    windowSeconds: 60,
  })
  if (!accountCheck.success) {
    return NextResponse.json(
      { error: 'Too many login attempts for this account. Please wait a minute.' },
      { status: 429 }
    )
  }

  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 401 })
  }

  // Session cookies are set in headers by Supabase SSR. Do not expose raw JWT in JSON body.
  return NextResponse.json({
    user: {
      id: data.user?.id,
      email: data.user?.email,
      displayName: data.user?.user_metadata?.display_name,
    },
  })
}