import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/cache'

export const dynamic = 'force-dynamic'

const CONTACT_TO_EMAIL = process.env.FEEDBACK_TO_EMAIL || 'hotpicshub@proton.me'
const CONTACT_FROM_EMAIL =
  process.env.FEEDBACK_FROM_EMAIL || 'HotPicsHub Contact <onboarding@resend.dev>'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    const rateCheck = await checkRateLimit(`contact:${ip}`, {
      limit: 5,
      windowSeconds: 300,
    })

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a few minutes before trying again.' },
        { status: 429 }
      )
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    // Honeypot field for bot protection
    if (body.website || body.company) {
      return NextResponse.json({ success: true })
    }

    const name = String(body.name || '').trim().slice(0, 150)
    const email = String(body.email || '').trim().slice(0, 200)
    const category = String(body.category || 'General Support').trim().slice(0, 100)
    const contentUrls = String(body.contentUrls || '').trim().slice(0, 1000)
    const message = String(body.message || '').trim().slice(0, 5000)

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 })
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a detailed message (at least 10 characters).' },
        { status: 400 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY
    if (resendApiKey) {
      const subject = `[HotPicsHub Contact] [${category}] from ${name || email}`
      const htmlBody = `
        <h2>New Contact Inquiry from HotPicsHub</h2>
        <p><strong>Category:</strong> ${escapeHtml(category)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name || 'Not provided')}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        ${contentUrls ? `<p><strong>Content URLs:</strong><br><pre>${escapeHtml(contentUrls)}</pre></p>` : ''}
        <hr/>
        <h3>Message:</h3>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        <hr/>
        <p style="font-size: 11px; color: #666;">IP: ${escapeHtml(ip)} | Timestamp: ${new Date().toISOString()}</p>
      `

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject,
          html: htmlBody,
        }),
      }).catch((err) => {
        console.error('Failed to dispatch contact email via Resend:', err)
      })
    } else {
      console.log('RESEND_API_KEY not configured. Contact inquiry logged:', {
        category,
        name,
        email,
        contentUrls,
        message,
        ip,
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Your message has been received. Our compliance team will review it shortly.',
    })
  } catch (error) {
    console.error('Error handling contact submission:', error)
    return NextResponse.json(
      { error: 'Failed to process your request. Please email hotpicshub@proton.me directly.' },
      { status: 500 }
    )
  }
}
