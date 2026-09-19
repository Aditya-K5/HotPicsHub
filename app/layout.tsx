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
  alternates: {
    canonical: '/',
  },
  title: 'Free Images of Your Favorite Model - XXX, Sexy, Hot | GoonerHub',
  description: 'Discover, save, and share beautiful images with Gooner Hub.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gooner-hub.vercel.app',
    siteName: 'GoonerHub',
    title: 'Free Images of Your Favorite Model - XXX, Sexy, Hot | GoonerHub',
    description: 'Discover, save, and share beautiful images with Gooner Hub.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GoonerHub — Visual inspiration, curated',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Images of Your Favorite Model - XXX, Sexy, Hot | GoonerHub',
    description: 'Discover, save, and share beautiful images with Gooner Hub.',
    images: ['/og-image.png'],
  },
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
  // Read the age-verification cookie on the server so returning verified
  // users experience zero overlay or flash, while allowing search engine
  // crawlers to index the underlying page content.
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
