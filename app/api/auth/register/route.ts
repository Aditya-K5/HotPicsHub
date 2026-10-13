import { createClient } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/cache'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const rateCheck = await checkRateLimit(`auth:register:${ip}`, {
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
  const { email: rawEmail, password, display_name } = await request.json()
  const email = (rawEmail || '').trim().toLowerCase()

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  if (password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 })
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
    user: data.user, 
    session: data.session,
    needsEmailConfirmation: !data.session,
  })
}