'use client'

import { useCallback, useEffect, useState } from 'react'
import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Age Verification Gate
 *
 * IMPORTANT: This is an age-gating *interface*, not proof of age. The
 * verification state is a plain client-side flag (cookie + localStorage).
 * Anyone can clear or forge it, and it does not verify anyone's actual age.
 * If legally meaningful age assurance is required, integrate a dedicated
 * age-assurance provider and follow the applicable laws and platform rules.
 */

const AGE_COOKIE_NAME = 'age_verified'
const AGE_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365 // 1 year
const LEAVE_SITE_URL = 'https://www.google.com'

type GateStatus =
  | 'verified' // user is verified — render the site
  | 'checking' // reconciling client-side persistence before deciding (renders nothing)
  | 'gate' // show the "Are you 18+?" question
  | 'denied' // user said they are under 18 — blocked

function persistVerification() {
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:'
  document.cookie = `${AGE_COOKIE_NAME}=true; path=/; max-age=${AGE_COOKIE_MAX_AGE_SECONDS}; samesite=lax${secure ? '; secure' : ''
    }`
  try {
    window.localStorage.setItem(AGE_COOKIE_NAME, 'true')
  } catch {
    // localStorage unavailable (private mode etc.) — the cookie is enough
  }
}

export function AgeGate({
  verified,
  children,
}: {
  /** Server-read cookie state, determined before any HTML is sent. */
  verified: boolean
  children: React.ReactNode
}) {
  // Seed from the server so verified visitors never see the gate and
  // unverified visitors never receive rendered gallery content (no flash).
  const [status, setStatus] = useState<GateStatus>(verified ? 'verified' : 'checking')

  useEffect(() => {
    if (verified) return
    // Fallback: cookie may have been cleared/expired while localStorage still
    // holds the flag — self-heal the cookie instead of re-asking.
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(AGE_COOKIE_NAME)
    } catch {
      // ignore
    }
    if (stored === 'true') {
      persistVerification()
      setStatus('verified')
    } else {
      setStatus('gate')
    }
  }, [verified])

  // Lock page scroll while the gate or blocked screen is showing.
  useEffect(() => {
    if (status === 'verified') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [status])

  const confirmAge = useCallback(() => {
    persistVerification()
    setStatus('verified')
    // Let other client components (e.g. the feedback prompt) know the visitor
    // cleared the gate, so nothing pops up behind or before it.
    window.dispatchEvent(new Event('hph:age-verified'))
  }, [])

  const denyAge = useCallback(() => setStatus('denied'), [])

  const leaveSite = useCallback(() => {
    window.location.replace(LEAVE_SITE_URL)
  }, [])

  return (
    <>
      <div className={status !== 'verified' ? 'pointer-events-none select-none' : undefined}>
        {children}
      </div>

      {status === 'checking' && (
        <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm" aria-hidden="true" />
      )}

      {status === 'denied' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background p-4">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-2xl sm:p-8">
            <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive">
              <Shield className="size-6" />
            </span>
            <h2 className="text-xl font-semibold tracking-tight">Access restricted</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This website contains adult content and is restricted to visitors who are 18
              years of age or older.
            </p>
            <Button variant="destructive" className="mt-6 h-10 w-full" onClick={leaveSite}>
              Leave Site
            </Button>
          </div>
        </div>
      )}

      {status === 'gate' && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
          aria-describedby="age-gate-description"
        >
          {/* Dimmed + blurred backdrop — intentionally has no dismiss handler */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />

          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-2xl sm:p-8">
            <span
              className="text-sm font-semibold tracking-tight uppercase text-muted-foreground"
              style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            >
              HotPicsHub
            </span>

            <h2 id="age-gate-title" className="mt-4 text-xl font-semibold tracking-tight">
              Are you 18 years old or older?
            </h2>
            <p id="age-gate-description" className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This website contains adult content intended only for adults. Please confirm
              your age to continue.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <Button className="h-10 w-full" onClick={confirmAge} autoFocus>
                Yes, I am 18+
              </Button>
              <Button variant="outline" className="h-10 w-full" onClick={denyAge}>
                No, I am under 18
              </Button>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              This is a self-declared age check, not proof of age. By entering, you confirm
              you are of legal age in your jurisdiction.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
