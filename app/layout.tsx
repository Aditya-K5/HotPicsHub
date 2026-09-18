import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Michroma } from 'next/font/google'
import { cookies } from 'next/headers'
import { AgeGate } from '@/components/age-gate'

const bankGothicFallback = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bankgothic',
  display: 'swap',
})
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'


export const metadata: Metadata = {
  title: 'Gooner Hub — Visual inspiration, curated',
  description: 'Discover, save, and share beautiful images with Gooner Hub.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Read the age-verification cookie on the server so the decision is made
  // before any HTML is sent — unverified visitors never receive rendered
  // gallery content, which prevents any content flash behind the gate.
  const cookieStore = await cookies()
  const ageVerified = cookieStore.get('age_verified')?.value === 'true'

  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`antialiased ${bankGothicFallback.variable}`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <AgeGate verified={ageVerified}>{children}</AgeGate>
          {process.env.NODE_ENV === 'production' && <Analytics />}
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  )
}
