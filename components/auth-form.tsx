'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { login, signup, resetPassword } from '@/lib/actions/auth-actions'

interface AuthFormProps {
  register?: boolean
}

const brandFont = { fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }

export function AuthForm({ register = false }: AuthFormProps) {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [isPending, startTransition] = useTransition()

  function resetStates() {
    setError('')
    setMessage('')
  }

  async function handleFormAction(formData: FormData) {
    resetStates()
    startTransition(async () => {
      if (isForgotPassword) {
        const result = await resetPassword(formData)
        if (result?.error) {
          setError(result.error)
        } else {
          setMessage('Check your email for the password reset link.')
        }
        return
      }
      const result = register ? await signup(formData) : await login(formData)
      if (result?.error) {
        setError(result.error)
      }
    })
  }

  return (
    <div className="grid min-h-screen place-items-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md">
        <a href="/" className="mx-auto flex w-fit items-center gap-2 font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <span style={brandFont}>Gooner Hub</span>
        </a>
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
          <h1 className="text-2xl font-semibold">
            {isForgotPassword ? 'Reset password' : register ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isForgotPassword
              ? 'Enter your email to receive a password reset link.'
              : register
                ? 'Save inspiration and build your visual library.'
                : 'Sign in to continue exploring.'}
          </p>
          <form action={handleFormAction} className="mt-7 flex flex-col gap-4">
            {error && (
              <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            {message && (
              <p className="rounded-xl bg-green-500/10 p-3 text-sm text-green-600 dark:text-green-400" role="status">
                {message}
              </p>
            )}
            <label className="flex flex-col gap-2 text-sm">
              <span>Email</span>
              <input
                type="email"
                name="email"
                className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                placeholder="you@example.com"
                required
                autoComplete="email"
                disabled={isPending}
              />
            </label>
            {!isForgotPassword && (
              <label className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Password</span>
                  {!register && (
                    <button
                      type="button"
                      onClick={() => { setIsForgotPassword(true); resetStates() }}
                      className="text-xs text-muted-foreground hover:text-foreground hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="h-11 w-full rounded-xl border border-input bg-background px-3 pr-10 outline-none focus:ring-4 focus:ring-ring/10"
                    placeholder="••••••••"
                    required
                    autoComplete={register ? 'new-password' : 'current-password'}
                    disabled={isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </label>
            )}
            {register && !isForgotPassword && (
              <label className="flex flex-col gap-2 text-sm">
                <span>Display name</span>
                <input
                  name="display_name"
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                  placeholder="Your name"
                  disabled={isPending}
                />
              </label>
            )}
            <Button type="submit" className="mt-2 h-11 rounded-xl" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="animate-spin mr-2" data-icon="inline-start" />
                  {isForgotPassword ? 'Sending...' : register ? 'Creating account...' : 'Signing in...'}
                </>
              ) : (
                isForgotPassword ? 'Send reset link' : register ? 'Create account' : 'Sign in'
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isForgotPassword ? (
              <>Remembered your password?{' '}
                <button
                  type="button"
                  onClick={() => { setIsForgotPassword(false); resetStates() }}
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Sign in
                </button>
              </>
            ) : register ? (
              <>Already have an account?{' '}
                <a
                  className="font-medium text-foreground underline underline-offset-4"
                  href="/login"
                  onClick={(e) => { e.preventDefault(); router.push('/login'); router.refresh() }}
                >
                  Sign in
                </a>
              </>
            ) : (
              <>New to Gooner Hub?{' '}
                <a
                  className="font-medium text-foreground underline underline-offset-4"
                  href="/register"
                  onClick={(e) => { e.preventDefault(); router.push('/register'); router.refresh() }}
                >
                  Create an account
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}