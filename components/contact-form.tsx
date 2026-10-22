'use client'

import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2, ShieldCheck, Mail } from 'lucide-react'

const CATEGORIES = [
  'DMCA / Copyright Infringement Notice',
  'Performer / Model Content Removal Request',
  '18 U.S.C. § 2257 Compliance Inquiry',
  'Report Prohibited / Underage Content (Urgent)',
  'General Support & Feedback',
  'Advertising / Business Partnership',
]

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [contentUrls, setContentUrls] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('') // spam trap

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address so we can reply.')
      return
    }

    if (!message || message.trim().length < 10) {
      setError('Please enter a message with at least 10 characters.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          category,
          contentUrls,
          message,
          website: honeypot, // honeypot
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit contact request')
      }

      setSuccess(true)
      setName('')
      setEmail('')
      setContentUrls('')
      setMessage('')
    } catch (err: any) {
      setError(err?.message || 'An error occurred while sending your request.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-8 text-center space-y-4 animate-in fade-in-50">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
          <CheckCircle2 className="size-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-emerald-100">Inquiry Received</h3>
          <p className="text-xs text-emerald-200/90 max-w-md mx-auto leading-relaxed">
            Thank you for reaching out. Your request has been logged with our compliance and support desk. Valid removal and compliance requests are typically handled within 24 to 48 hours.
          </p>
        </div>
        <button
          onClick={() => setSuccess(false)}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition shadow"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot field (hidden from real users) */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        autoComplete="off"
        aria-hidden="true"
      />

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/30 p-3 text-xs text-red-300">
          <AlertCircle className="size-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Category Selection */}
      <div className="space-y-1.5">
        <label htmlFor="contact-category" className="block text-xs font-semibold text-foreground">
          Topic / Category <span className="text-red-400">*</span>
        </label>
        <select
          id="contact-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Name and Email grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-semibold text-foreground">
            Your Name / Pseudonym
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="e.g. Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-semibold text-foreground">
            Your Email Address <span className="text-red-400">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Content URLs */}
      <div className="space-y-1.5">
        <label htmlFor="contact-urls" className="block text-xs font-semibold text-foreground">
          Relevant Photo / Page URL(s) <span className="text-muted-foreground font-normal">(if requesting removal or reporting)</span>
        </label>
        <textarea
          id="contact-urls"
          rows={2}
          placeholder="https://www.hotpicshub.online/photo/... (one per line)"
          value={contentUrls}
          onChange={(e) => setContentUrls(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground font-mono focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-semibold text-foreground">
          Message / Explanation <span className="text-red-400">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          placeholder="Please describe your inquiry or reason for your request with as much detail as possible..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-[11px] text-muted-foreground">
          Direct email alternative: <a href="mailto:hotpicshub@proton.me" className="text-primary underline">hotpicshub@proton.me</a>
        </p>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-50 shadow-md active:scale-95"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="size-4" />
              <span>Submit Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  )
}
