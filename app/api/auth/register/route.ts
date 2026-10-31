import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/cache'
import { getClientIp, verifySameOrigin } from '@/lib/auth-security'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const ip = getClientIp(request.headers)
  const rateCheck = await checkRateLimit(`auth:register:ip:${ip}`, {
    limit: 5,
    windowSeconds: 60,
  })

  if (!rateCheck.success) {
    return NextResponse.json(
      { error: 'Too many registration attempts. Please try again in a minute.' },
      { status: 429 }
    )
  }

  const supabase = await createClient()
  const { email: rawEmail, password, display_name } = await request.json().catch(() => ({}))
  const email = (rawEmail || '').trim().toLowerCase()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  if (password.length < 8) {
    return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: display_name ? display_name.trim() : '',
      },
    },
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 })
  }

  return NextResponse.json({ 
    user: {
      id: data.user?.id,
      email: data.user?.email,
      displayName: data.user?.user_metadata?.display_name,
    },
    needsEmailConfirmation: !data.session,
  })
}