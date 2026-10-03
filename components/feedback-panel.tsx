'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CheckCircle2, Loader2, MessageSquare, Send, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * Public Feedback & Suggestion panel.
 *
 * A tab pinned to the right edge of the viewport that slides out a sign-up-free
 * survey with two questions:
 *   1. "Do you want to become an image uploading admin?"
 *   2. "Feedback & suggestion"
 *
 * Submissions are POSTed to /api/feedback, which emails them to the operator.
 * The panel pops open once per browser session (after the age gate is passed)
 * and can always be reopened from the right-edge tab.
 */

const PROMPT_SEEN_KEY = 'hph_feedback_prompt_seen'
const AGE_VERIFIED_KEY = 'age_verified'
/** Emitted by the AgeGate component once a visitor confirms they are 18+. */
const AGE_VERIFIED_EVENT = 'hph:age-verified'

const MAX_ADMIN_LENGTH = 1000
const MAX_FEEDBACK_LENGTH = 4000

type Status = 'idle' | 'submitting' | 'success' | 'error'

/** Mirrors AgeGate's persistence (cookie with localStorage fallback). */
function isAgeVerified(): boolean {
  if (typeof document === 'undefined') return false
  const hasCookie = document.cookie
    .split('; ')
    .some((entry) => entry === `${AGE_VERIFIED_KEY}=true`)
  if (hasCookie) return true
  try {
    return window.localStorage.getItem(AGE_VERIFIED_KEY) === 'true'
  } catch {
    return false
  }
}

function hasSeenPrompt(): boolean {
  try {
    return window.sessionStorage.getItem(PROMPT_SEEN_KEY) === 'true'
  } catch {
    // sessionStorage unavailable (private mode etc.) — fall back to prompting
    return false
  }
}

function markPromptSeen(): void {
  try {
    window.sessionStorage.setItem(PROMPT_SEEN_KEY, 'true')
  } catch {
    // ignore
  }
}

export function FeedbackPanel() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [adminInterest, setAdminInterest] = useState('')
  const [feedback, setFeedback] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const feedbackRef = useRef<HTMLTextAreaElement>(null)

  // Show the survey once per browser session, but only after the age gate has
  // been cleared so the prompt never appears behind it or before it.
  useEffect(() => {
    const openIfEligible = () => {
      if (hasSeenPrompt()) return
      markPromptSeen()
      setOpen(true)
    }

    if (isAgeVerified()) {
      openIfEligible()
      return
    }

    window.addEventListener(AGE_VERIFIED_EVENT, openIfEligible)
    return () => window.removeEventListener(AGE_VERIFIED_EVENT, openIfEligible)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  // Escape closes the panel and page scroll is locked while it is open.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, close])

  // Move focus into the form when the panel opens for keyboard users.
  useEffect(() => {
    if (open && status !== 'success') feedbackRef.current?.focus()
  }, [open, status])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return

    const trimmedAdmin = adminInterest.trim()
    const trimmedFeedback = feedback.trim()

    if (!trimmedAdmin && !trimmedFeedback) {
      setStatus('error')
      setError('Please answer at least one of the questions before sending.')
      return
    }

    setStatus('submitting')
    setError('')

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminInterest: trimmedAdmin,
          feedback: trimmedFeedback,
          pageUrl: window.location.href,
          company: honeypot,
        }),
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        setStatus('error')
        setError(data?.error || 'Could not send your message. Please try again.')
        return
      }

      setAdminInterest('')
      setFeedback('')
      setHoneypot('')
      setStatus('success')
    } catch {
      setStatus('error')
      setError('Network error. Please check your connection and try again.')
    }
  }

  // The admin dashboard is not a public surface for the survey.
  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      {/* Right-edge tab — always available to reopen the survey */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open feedback and suggestion form"
          className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-l-xl border border-r-0 border-border bg-card px-2 py-3 text-muted-foreground shadow-lg transition-colors hover:bg-muted hover:text-foreground"
        >
          <MessageSquare className="size-4" />
          <span className="text-[11px] font-semibold uppercase tracking-wider [writing-mode:vertical-rl]">
            Feedback
          </span>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[45]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-title"
          aria-describedby="feedback-description"
        >
          {/* Backdrop — clicking it closes the panel */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm sm:bg-black/20"
            onClick={close}
            aria-hidden="true"
          />

          <div className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-border bg-card shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="flex items-start justify-between gap-3 border-b border-border p-5">
              <div>
                <h2 id="feedback-title" className="text-base font-semibold tracking-tight">
                  Feedback &amp; suggestions
                </h2>
                <p
                  id="feedback-description"
                  className="mt-1 text-xs leading-relaxed text-muted-foreground"
                >
                  No sign-up needed — tell us what you think.
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close feedback form"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {status === 'success' ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <span className="grid size-12 place-items-center rounded-2xl bg-green-500/10 text-green-600 dark:text-green-400">
                    <CheckCircle2 className="size-6" />
                  </span>
                  <p className="text-sm font-medium">Thanks — your message was sent!</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    We read every submission. If you asked about becoming an image uploading admin,
                    we&apos;ll get back to you.
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Button variant="outline" onClick={() => setStatus('idle')}>
                      Send another
                    </Button>
                    <Button onClick={close}>Close</Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {status === 'error' && error && (
                    <p
                      className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium">
                      Do you want to become an image uploading admin?
                    </span>
                    <input
                      name="adminInterest"
                      value={adminInterest}
                      onChange={(event) => setAdminInterest(event.target.value)}
                      maxLength={MAX_ADMIN_LENGTH}
                      placeholder="Yes — and how we can reach you"
                      disabled={status === 'submitting'}
                      className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-60"
                    />
                  </label>

                  <label className="flex flex-col gap-2 text-sm">
                    <span className="font-medium">Feedback &amp; suggestion</span>
                    <textarea
                      ref={feedbackRef}
                      name="feedback"
                      value={feedback}
                      onChange={(event) => setFeedback(event.target.value)}
                      maxLength={MAX_FEEDBACK_LENGTH}
                      rows={6}
                      placeholder="What should we improve? Any suggestions?"
                      disabled={status === 'submitting'}
                      className="resize-y rounded-xl border border-input bg-background px-3 py-2.5 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-60"
                    />
                  </label>

                  {/* Honeypot — invisible to people, catches naive bots */}
                  <input
                    type="text"
                    name="company"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <Button
                    type="submit"
                    className="h-11 rounded-xl"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="mr-2 animate-spin" data-icon="inline-start" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send data-icon="inline-start" />
                        Send feedback
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

