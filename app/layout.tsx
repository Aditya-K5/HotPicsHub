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
import { QueryProvider } from '@/components/providers/query-provider'
import './globals.css'


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    template: '%s | HotPicsHub',
  },
  description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
  keywords: ['porn pics', 'sex photos', 'free porn pictures', 'nude models', 'pornstars', 'XXX images', 'adult galleries', 'hotpicshub'],
  generator: 'v0.app',
  other: {
    rating: 'RTA-5042-1996-1400-1577-RTA',
    RATING: 'RTA-5042-1996-1400-1577-RTA',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.hotpicshub.online',
    siteName: 'HotPicsHub',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HotPicsHub — Free Porn Pics & High Resolution Sex Photos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Porn Pics & Sex Photos - Models, Categories & Nude Galleries | HotPicsHub',
    description: 'Browse thousands of high-resolution porn pics, naked models, and NSFW galleries for free. Discover your favorite models and categories on HotPicsHub.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/icon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'J91uge7u66HcH8r8lvvektOtxzKgx4f4ntwjKTt7lf0',
    other: {
      'msvalidate.01': process.env.BING_SITE_VERIFICATION || '3e25a933780c41c1b84ffa40e20ff6f2',
    },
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
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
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
            <SpeedInsights />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
