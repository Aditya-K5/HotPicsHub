import { Analytics } from '@vercel/analytics/next'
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
import { QueryProvider } from '@/components/providers/query-provider'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gooner-hub.vercel.app'),
  title: 'Gooner Hub — Visual inspiration, curated',
  description: 'Discover, save, and share beautiful images with Gooner Hub.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/icon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  verification: {
    google: 'J91uge7u66HcH8r8lvvektOtxzKgx4f4ntwjKTt7lf0',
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
          <QueryProvider>
            <AgeGate verified={ageVerified}>{children}</AgeGate>
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
