import { NextResponse } from 'next/server'
import { checkRateLimit } from '@/lib/cache'

export const dynamic = 'force-dynamic'

/** Where feedback/suggestion submissions are delivered. */
const FEEDBACK_TO_EMAIL = process.env.FEEDBACK_TO_EMAIL || 'hotpicshub@proton.me'

/**
 * Resend sender address.
 *
 * `onboarding@resend.dev` works without a verified domain but Resend only
 * delivers it to the account owner's own address (which is exactly
 * FEEDBACK_TO_EMAIL here). To send from the site's own domain instead, verify
 * the domain in Resend and set FEEDBACK_FROM_EMAIL to e.g.
 * `HotPicsHub <feedback@hotpicshub.online>`.
 */
const FEEDBACK_FROM_EMAIL =
  process.env.FEEDBACK_FROM_EMAIL || 'HotPicsHub Feedback <onboarding@resend.dev>'

const MAX_ADMIN_LENGTH = 1000
const MAX_FEEDBACK_LENGTH = 4000
const MAX_URL_LENGTH = 500

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * POST /api/feedback
 *
 * Public, sign-up-free survey endpoint. Accepts:
 *   { adminInterest?: string, feedback?: string, pageUrl?: string, company?: string }
 *
 * `company` is a honeypot field a real visitor never fills in.
 * Emails the submission to FEEDBACK_TO_EMAIL (hotpicshub@proton.me) via Resend.
 */
export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    const rateCheck = await checkRateLimit(`feedback:${ip}`, {
      limit: 5,
      windowSeconds: 300,
    })

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again in a few minutes.' },
        { status: 429 }
      )
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
    }

    // Honeypot: report success so bots do not learn to skip the field.
    if (typeof body.company === 'string' && body.company.trim() !== '') {
      return NextResponse.json({ ok: true })
    }

    const adminInterest =
      typeof body.adminInterest === 'string'
        ? body.adminInterest.trim().slice(0, MAX_ADMIN_LENGTH)
        : ''
    const feedback =
      typeof body.feedback === 'string' ? body.feedback.trim().slice(0, MAX_FEEDBACK_LENGTH) : ''
    const pageUrl =
      typeof body.pageUrl === 'string' ? body.pageUrl.trim().slice(0, MAX_URL_LENGTH) : ''

    if (!adminInterest && !feedback) {
      return NextResponse.json({ error: 'Please answer at least one question.' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('[feedback] RESEND_API_KEY is not configured — cannot send email')
      return NextResponse.json(
        {
          error:
            'Feedback is temporarily unavailable. Please email us directly at hotpicshub@proton.me.',
        },
        { status: 503 }
      )
    }

    const submittedAt = new Date().toISOString()

    const text = [
      'New submission from the HotPicsHub feedback panel.',
      '',
      'Question 1 — Become an image uploading admin?',
      adminInterest || '(no answer)',
      '',
      'Question 2 — Feedback & suggestion',
      feedback || '(no answer)',
      '',
      `Page: ${pageUrl || 'unknown'}`,
      `Submitted: ${submittedAt}`,
    ].join('\n')

    const html = `
      <div style="font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.5;color:#111111">
        <h2 style="margin:0 0 4px">New HotPicsHub feedback</h2>
        <p style="margin:0 0 16px;color:#666666;font-size:13px">Submitted on the public feedback panel.</p>
        <h3 style="margin:0 0 4px;font-size:14px">Question 1 &mdash; Become an image uploading admin?</h3>
        <p style="margin:0 0 16px;white-space:pre-wrap">${
          adminInterest ? escapeHtml(adminInterest) : '<em style="color:#888888">(no answer)</em>'
        }</p>
        <h3 style="margin:0 0 4px;font-size:14px">Question 2 &mdash; Feedback &amp; suggestion</h3>
        <p style="margin:0 0 16px;white-space:pre-wrap">${
          feedback ? escapeHtml(feedback) : '<em style="color:#888888">(no answer)</em>'
        }</p>
        <hr style="border:none;border-top:1px solid #eeeeee;margin:16px 0" />
        <p style="margin:0;color:#666666;font-size:12px">
          Page: ${pageUrl ? escapeHtml(pageUrl) : 'unknown'}<br />
          Submitted: ${submittedAt}
        </p>
      </div>
    `

    const resend = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FEEDBACK_FROM_EMAIL,
        to: [FEEDBACK_TO_EMAIL],
        subject: 'HotPicsHub — new feedback & suggestion',
        text,
        html,
      }),
    })

    if (!resend.ok) {
      const detail = await resend.text().catch(() => '')
      console.error(`[feedback] Resend responded ${resend.status}: ${detail}`)
      return NextResponse.json(
        { error: 'Could not send your message right now. Please try again later.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[feedback] Unexpected error', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
