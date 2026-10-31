'use client'

import { useState, useEffect, useTransition, Suspense, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Eye,
  EyeOff,
  Loader2,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  KeyRound,
  ShieldCheck,
  Bookmark,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sanitizeRedirectUrl } from '@/lib/auth-redirect'
import {
  login,
  signup,
  resetPassword,
  updatePassword,
  sendMagicLink,
  resendConfirmationEmail,
} from '@/lib/actions/auth-actions'
import { toast } from 'sonner'

interface AuthFormProps {
  register?: boolean
}

type AuthMode =
  | 'login'
  | 'register'
  | 'magic_link'
  | 'forgot_password'
  | 'email_sent'
  | 'update_password'

const brandFont = { fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }
const STORAGE_EMAIL_KEY = 'hotpicshub_auth_email'

function AuthFormContent({ register = false }: AuthFormProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const rawRedirect = searchParams.get('redirectTo') || searchParams.get('next') || ''
  const urlError = searchParams.get('error')
  const urlVerified = searchParams.get('verified') === 'true'
  const urlMode = searchParams.get('mode')

  const [mode, setMode] = useState<AuthMode>(
    urlMode === 'update_password' ? 'update_password' : register ? 'register' : 'login'
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState<string>(urlError || '')
  const [errorCode, setErrorCode] = useState<string>('')
  const [message, setMessage] = useState<string>(
    urlVerified ? 'Your email has been verified! You can now log in.' : ''
  )

  const [resendCooldown, setResendCooldown] = useState(0)
  const [isPending, startTransition] = useTransition()
  const passwordInputRef = useRef<HTMLInputElement>(null)

  // Load remembered email on initial mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedEmail = localStorage.getItem(STORAGE_EMAIL_KEY)
      if (savedEmail && !email) {
        setEmail(savedEmail)
      }
    }
  }, [])

  // Cooldown countdown timer for resend email
  useEffect(() => {
    if (resendCooldown <= 0) return
    const timer = setInterval(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [resendCooldown])

  function resetFeedback() {
    setError('')
    setErrorCode('')
    setMessage('')
  }

  function switchMode(newMode: AuthMode) {
    resetFeedback()
    setMode(newMode)

    // Update browser URL query to keep state consistent on reload/share
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams()
      if (rawRedirect) params.set('redirectTo', rawRedirect)
      const queryStr = params.toString() ? `?${params.toString()}` : ''

      if (newMode === 'register') {
        window.history.replaceState(null, '', `/register${queryStr}`)
      } else if (newMode === 'login') {
        window.history.replaceState(null, '', `/login${queryStr}`)
      }
    }
  }

  // Handle successful login redirect
  function handleSuccessfulAuth(targetRedirect?: string) {
    if (typeof window !== 'undefined' && email) {
      try {
        localStorage.setItem(STORAGE_EMAIL_KEY, email.trim().toLowerCase())
      } catch {}
    }
    const destination = sanitizeRedirectUrl(targetRedirect || rawRedirect || '/')
    // Full window redirect ensures Supabase SSR cookies take full effect across components
    window.location.href = destination
  }

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault()
    resetFeedback()

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !password) {
      setError('Please enter both email and password.')
      return
    }

    startTransition(async () => {
      const res = await login({
        email: cleanEmail,
        password,
        redirectTo: rawRedirect || undefined,
      })

      if (res.error) {
        setError(res.error)
        setErrorCode(res.code || '')
      } else if (res.success) {
        toast.success('Logged in successfully!')
        handleSuccessfulAuth(res.redirectTo)
      }
    })
  }

  async function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault()
    resetFeedback()

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !password) {
      setError('Please enter both email and password.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    startTransition(async () => {
      const res = await signup({
        email: cleanEmail,
        password,
        displayName: displayName.trim() || undefined,
        redirectTo: rawRedirect || undefined,
      })

      if (res.error) {
        setError(res.error)
        setErrorCode(res.code || '')
      } else if (res.autoSignedIn) {
        toast.success('Account created! Welcome to Hot Pics Hub.')
        handleSuccessfulAuth(res.redirectTo)
      } else if (res.needsEmailConfirmation) {
        setMode('email_sent')
        setResendCooldown(60)
        toast.success('Verification link sent! Please check your email.')
      }
    })
  }

  async function handleMagicLinkSubmit(e: React.FormEvent) {
    e.preventDefault()
    resetFeedback()

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) {
      setError('Please enter your email address.')
      return
    }

    startTransition(async () => {
      const res = await sendMagicLink({
        email: cleanEmail,
        redirectTo: rawRedirect || undefined,
      })

      if (res.error) {
        setError(res.error)
      } else {
        setMessage(`We've sent a magic log-in link to ${cleanEmail}. Check your inbox!`)
        toast.success('Magic log-in link sent!')
      }
    })
  }

  async function handleForgotPasswordSubmit(e: React.FormEvent) {
    e.preventDefault()
    resetFeedback()

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) {
      setError('Please enter your email address.')
      return
    }

    startTransition(async () => {
      const res = await resetPassword({
        email: cleanEmail,
        redirectTo: rawRedirect || undefined,
      })

      if (res.error) {
        setError(res.error)
      } else {
        setMessage(`If an account exists for ${cleanEmail}, a password reset link has been sent.`)
        toast.success('Password reset link sent!')
      }
    })
  }

  async function handleResendVerification() {
    if (resendCooldown > 0) return
    resetFeedback()

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) {
      setError('Please provide your email address to resend verification.')
      return
    }

    startTransition(async () => {
      const res = await resendConfirmationEmail(cleanEmail, rawRedirect || undefined)
      if (res.error) {
        setError(res.error)
      } else {
        setResendCooldown(60)
        setMessage('A new verification email has been sent! Check your inbox.')
        toast.success('Verification email sent!')
      }
    })
  }

  async function handleUpdatePasswordSubmit(e: React.FormEvent) {
    e.preventDefault()
    resetFeedback()

    if (!password || password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    startTransition(async () => {
      const res = await updatePassword({ password })
      if (res.error) {
        setError(res.error)
      } else {
        toast.success('Password updated successfully!')
        handleSuccessfulAuth(res.redirectTo || '/')
      }
    })
  }

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <div className="h-[450px] w-[500px] rounded-full bg-gradient-to-tr from-primary/15 via-rose-500/10 to-amber-500/5 blur-[120px] dark:from-primary/20 dark:via-rose-600/15 dark:to-amber-500/10" />
      </div>

      <div className="w-full max-w-md">
        {/* Brand Header — HTML Text for Search Engine & Google Readability (No Icon) */}
        <div className="text-center">
          <a
            href="/"
            className="group inline-block transition-opacity hover:opacity-90"
            title="Hot Pics Hub Home"
          >
            <h1
              style={brandFont}
              className="text-3xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-4xl"
            >
              Hot Pics Hub
            </h1>
          </a>
          <p className="mt-1 text-xs font-medium uppercase tracking-widest text-muted-foreground/80">
            Visual Inspiration &amp; HD Galleries
          </p>
        </div>

        {/* Main Card */}
        <div className="mt-7 rounded-3xl border border-border/80 bg-card/80 p-6 shadow-2xl backdrop-blur-xl sm:p-8 dark:border-white/10 dark:bg-card/90">
          {/* Segmented Mode Toggle (Log In vs Create Account) */}
          {mode !== 'email_sent' && mode !== 'update_password' && (
            <div className="mb-6 grid grid-cols-2 rounded-2xl bg-muted/70 p-1 text-sm font-medium">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 transition-all duration-200 ${
                  mode === 'login' || mode === 'magic_link' || mode === 'forgot_password'
                    ? 'bg-background text-foreground shadow-sm font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 transition-all duration-200 ${
                  mode === 'register'
                    ? 'bg-background text-foreground shadow-sm font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              {mode === 'email_sent' && 'Verify your email'}
              {mode === 'register' && 'Create your account'}
              {mode === 'login' && 'Welcome back'}
              {mode === 'magic_link' && 'Log in with Magic Link'}
              {mode === 'forgot_password' && 'Reset your password'}
              {mode === 'update_password' && 'Set new password'}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {mode === 'email_sent' &&
                `We've sent an activation link to ${email || 'your email'}. Check your inbox to activate your account.`}
              {mode === 'register' &&
                'Join free in 10 seconds. Save favorites, sync across devices, and discover inspiration.'}
              {mode === 'login' &&
                'Log in to your account to view your saved favorites and collections.'}
              {mode === 'magic_link' &&
                "Enter your email and we'll send you an instant log-in link — no password needed."}
              {mode === 'forgot_password' &&
                "Enter your email address and we'll send you a link to reset your password."}
              {mode === 'update_password' &&
                'Choose a new password (at least 8 characters) to secure your account.'}
            </p>
          </div>

          {/* Feedback alerts */}
          {error && (
            <div
              className="mb-5 flex flex-col gap-2 rounded-2xl border border-destructive/20 bg-destructive/10 p-3.5 text-sm text-destructive"
              role="alert"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <span className="flex-1 leading-snug">{error}</span>
              </div>

              {/* Special actionable hint for already-registered user */}
              {errorCode === 'user_already_exists' && (
                <button
                  type="button"
                  onClick={() => {
                    switchMode('login')
                    setTimeout(() => passwordInputRef.current?.focus(), 100)
                  }}
                  className="mt-1 flex w-fit items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-90"
                >
                  Log in with this email instead →
                </button>
              )}

              {/* Special actionable hint for unconfirmed email */}
              {errorCode === 'email_not_confirmed' && (
                <button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={isPending || resendCooldown > 0}
                  className="mt-1 flex w-fit items-center gap-1.5 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-90 disabled:opacity-60"
                >
                  {resendCooldown > 0
                    ? `Resend in ${resendCooldown}s`
                    : 'Resend confirmation email now →'}
                </button>
              )}
            </div>
          )}

          {message && (
            <div
              className="mb-5 flex items-start gap-2.5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 text-sm text-emerald-600 dark:text-emerald-400"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              <span className="flex-1 leading-snug">{message}</span>
            </div>
          )}

          {/* ============================================================ */}
          {/* VIEW: EMAIL SENT / VERIFICATION SCREEN */}
          {/* ============================================================ */}
          {mode === 'email_sent' ? (
            <div className="flex flex-col items-center text-center">
              <div className="relative my-4 flex size-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <Mail className="size-10" />
                <span className="absolute -right-1 -top-1 flex size-5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex size-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-bold">
                    ✓
                  </span>
                </span>
              </div>

              <div className="mt-2 rounded-2xl border border-border/80 bg-muted/40 p-4 text-left text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">Next steps:</p>
                <ol className="mt-2 list-inside list-decimal space-y-1.5">
                  <li>Open the email sent to <strong className="text-foreground">{email}</strong>.</li>
                  <li>Click the confirmation link to activate your account.</li>
                  <li>You will be automatically logged in!</li>
                </ol>
                <p className="mt-3 text-[11px] text-muted-foreground/80">
                  Tip: Check your Spam or Promotions folder if you don't see it within 2 minutes.
                </p>
              </div>

              <div className="mt-6 flex w-full flex-col gap-3">
                <Button
                  type="button"
                  onClick={handleResendVerification}
                  disabled={isPending || resendCooldown > 0}
                  variant="outline"
                  className="h-11 w-full rounded-2xl"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Sending...
                    </>
                  ) : resendCooldown > 0 ? (
                    `Resend email (${resendCooldown}s)`
                  ) : (
                    <>
                      <RefreshCw className="mr-2 size-4" />
                      Resend confirmation email
                    </>
                  )}
                </Button>

                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4"
                >
                  Entered the wrong email? Use a different address
                </button>
              </div>
            </div>
          ) : mode === 'magic_link' ? (
            /* ============================================================ */
            /* VIEW: MAGIC LINK LOG IN */
            /* ============================================================ */
            <form onSubmit={handleMagicLinkSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-foreground">Email address</span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-input bg-background/80 pl-10 pr-4 text-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15"
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    disabled={isPending}
                    autoFocus
                  />
                </div>
              </label>

              <Button
                type="submit"
                className="mt-2 h-11 w-full rounded-2xl text-sm font-semibold shadow-lg shadow-primary/20"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Sending link...
                  </>
                ) : (
                  <>
                    Send Magic Log-In Link
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              <button
                type="button"
                onClick={() => switchMode('login')}
                className="mt-1 text-center text-xs text-muted-foreground hover:text-foreground underline underline-offset-4"
              >
                Prefer password? Back to regular log in
              </button>
            </form>
          ) : mode === 'forgot_password' ? (
            /* ============================================================ */
            /* VIEW: FORGOT PASSWORD */
            /* ============================================================ */
            <form onSubmit={handleForgotPasswordSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-foreground">Email address</span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-input bg-background/80 pl-10 pr-4 text-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15"
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    disabled={isPending}
                    autoFocus
                  />
                </div>
              </label>

              <Button
                type="submit"
                className="mt-2 h-11 w-full rounded-2xl text-sm font-semibold shadow-lg shadow-primary/20"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Sending reset link...
                  </>
                ) : (
                  'Send Reset Link'
                )}
              </Button>

              <button
                type="button"
                onClick={() => switchMode('login')}
                className="mt-1 text-center text-xs text-muted-foreground hover:text-foreground underline underline-offset-4"
              >
                Remembered your password? Back to log in
              </button>
            </form>
          ) : mode === 'update_password' ? (
            /* ============================================================ */
            /* VIEW: UPDATE PASSWORD (RECOVERY COMPLETION) */
            /* ============================================================ */
            <form onSubmit={handleUpdatePasswordSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-foreground">New password</span>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    ref={passwordInputRef}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-input bg-background/80 pl-10 pr-11 text-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15"
                    placeholder="At least 8 characters"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    disabled={isPending}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground hover:text-foreground focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    className={`inline-flex items-center gap-1 transition-colors ${
                      password.length >= 8
                        ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                        : 'text-muted-foreground'
                    }`}
                  >
                    <CheckCircle2
                      className={`size-3.5 ${
                        password.length >= 8 ? 'opacity-100' : 'opacity-40'
                      }`}
                    />
                    At least 8 characters
                  </span>
                </div>
              </label>

              <Button
                type="submit"
                className="mt-2 h-11 w-full rounded-2xl text-sm font-semibold shadow-lg shadow-primary/20 transition-all active:scale-[0.99]"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Updating password...
                  </>
                ) : (
                  <>
                    Set New Password &amp; Log In
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>
            </form>
          ) : (
            /* ============================================================ */
            /* VIEW: STANDARD LOG IN & REGISTER FORMS */
            /* ============================================================ */
            <form
              onSubmit={mode === 'register' ? handleRegisterSubmit : handleLoginSubmit}
              className="flex flex-col gap-4"
            >
              {/* Display Name (Only on register) */}
              {mode === 'register' && (
                <label className="flex flex-col gap-1.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Display name</span>
                    <span className="text-xs text-muted-foreground">(Optional)</span>
                  </div>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      name="display_name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-input bg-background/80 pl-10 pr-4 text-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15"
                      placeholder="e.g. Alex"
                      disabled={isPending}
                      autoComplete="name"
                    />
                  </div>
                </label>
              )}

              {/* Email Input */}
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-foreground">Email address</span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-input bg-background/80 pl-10 pr-4 text-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15"
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    disabled={isPending}
                  />
                </div>
              </label>

              {/* Password Input */}
              <label className="flex flex-col gap-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">Password</span>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('forgot_password')}
                      className="text-xs text-muted-foreground hover:text-foreground transition underline-offset-4 hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    ref={passwordInputRef}
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-input bg-background/80 pl-10 pr-11 text-sm outline-none transition focus:border-ring focus:ring-4 focus:ring-ring/15"
                    placeholder="••••••••"
                    required
                    autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                    disabled={isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted-foreground hover:text-foreground focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>

                {/* Password helper indicator for registration */}
                {mode === 'register' && (
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span
                      className={`inline-flex items-center gap-1 transition-colors ${
                        password.length >= 8
                          ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                          : 'text-muted-foreground'
                      }`}
                    >
                      <CheckCircle2
                        className={`size-3.5 ${
                          password.length >= 8 ? 'opacity-100' : 'opacity-40'
                        }`}
                      />
                      At least 8 characters
                    </span>
                  </div>
                )}
              </label>

              {/* Primary Submit Button */}
              <Button
                type="submit"
                className="mt-2 h-11 w-full rounded-2xl text-sm font-semibold shadow-lg shadow-primary/20 transition-all active:scale-[0.99]"
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    {mode === 'register' ? 'Creating account...' : 'Logging in...'}
                  </>
                ) : mode === 'register' ? (
                  <>
                    Create Free Account
                    <ArrowRight className="ml-2 size-4" />
                  </>
                ) : (
                  <>
                    Log In
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              {/* Passwordless option on login */}
              {mode === 'login' && (
                <div className="mt-2">
                  <div className="relative flex items-center justify-center">
                    <div className="w-full border-t border-border/80" />
                    <span className="absolute bg-card px-3 text-xs text-muted-foreground">
                      or
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => switchMode('magic_link')}
                    className="mt-4 h-10 w-full rounded-2xl text-xs font-medium"
                    disabled={isPending}
                  >
                    <KeyRound className="mr-2 size-3.5 text-muted-foreground" />
                    Log in with Magic Link (Passwordless)
                  </Button>
                </div>
              )}

              {/* Value Proposition Chips on Register */}
              {mode === 'register' && (
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-border/60 bg-muted/40 p-3 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Zap className="size-4 text-amber-500" />
                    <span className="text-[11px] font-medium leading-tight">Instant HD Access</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Bookmark className="size-4 text-amber-500" />
                    <span className="text-[11px] font-medium leading-tight">Save Photos</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="size-4 text-emerald-500" />
                    <span className="text-[11px] font-medium leading-tight">100% Free Forever</span>
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Footer toggle */}
          {mode !== 'email_sent' && mode !== 'update_password' && (
            <p className="mt-6 text-center text-xs text-muted-foreground">
              {mode === 'register' ? (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary transition"
                  >
                    Log in here
                  </button>
                </>
              ) : (
                <>
                  New to Hot Pics Hub?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary transition"
                  >
                    Create a free account
                  </button>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export function AuthForm(props: AuthFormProps) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[calc(100vh-4rem)] place-items-center">
          <Loader2 className="size-8 animate-spin text-muted-foreground" />
        </div>
      }
    >
      <AuthFormContent {...props} />
    </Suspense>
  )
}