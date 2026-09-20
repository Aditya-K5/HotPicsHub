import Link from 'next/link'
import { Home, Compass } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas text-foreground flex flex-col items-center justify-center p-4">
      <style suppressHydrationWarning>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes shadow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(0.8); opacity: 0.1; }
        }
        @keyframes eyeGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(255,255,255,0.8)); }
          50% { filter: drop-shadow(0 0 6px rgba(255,255,255,1)); }
        }
        .animate-ghost-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-ghost-shadow {
          animation: shadow 3s ease-in-out infinite;
        }
        .animate-eye-glow {
          animation: eyeGlow 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-ghost-float, .animate-ghost-shadow, .animate-eye-glow {
            animation: none;
          }
        }
      `}</style>

      {/* Header / Logo minimal area */}
      <header className="absolute top-0 left-0 w-full p-4 md:p-8 flex items-center justify-between z-10">
        <Link href="/" className="flex shrink-0 items-center whitespace-nowrap select-none" aria-label="Gooner Hub home">
          <span
            className="text-lg font-semibold tracking-tight uppercase whitespace-nowrap leading-none"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
          >
            Gooner&nbsp;Hub
          </span>
          <span className="inline-flex items-center rounded border border-white/20 bg-white/10 px-1.5 py-[2px] text-[8px] font-bold tracking-wider uppercase text-white select-none font-sans ml-1.5 leading-none">
            BETA
          </span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center text-center max-w-2xl relative z-10">
        
        {/* Animated Ghost SVG */}
        <div className="relative mb-8 w-48 h-56 flex flex-col items-center justify-end">
          <div className="animate-ghost-float w-32 h-40 relative z-10">
            <svg viewBox="0 0 100 120" className="w-full h-full fill-white drop-shadow-2xl dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              {/* Body */}
              <path 
                d="M10,60 C10,10 90,10 90,60 L90,110 C85,100 75,115 65,105 C55,95 45,110 35,105 C25,100 15,115 10,110 Z" 
                className="fill-white dark:fill-white/90" 
              />
              {/* Eyes */}
              <circle cx="35" cy="50" r="5" className="fill-slate-900 animate-eye-glow" />
              <circle cx="65" cy="50" r="5" className="fill-slate-900 animate-eye-glow" />
              {/* Blushes */}
              <ellipse cx="25" cy="58" rx="4" ry="2" className="fill-pink-400 opacity-60" />
              <ellipse cx="75" cy="58" rx="4" ry="2" className="fill-pink-400 opacity-60" />
            </svg>
          </div>
          {/* Floor Shadow */}
          <div className="w-24 h-4 bg-foreground rounded-[50%] animate-ghost-shadow blur-md absolute bottom-0" />
        </div>

        <h1 
          className="text-7xl md:text-9xl font-bold mb-4 tracking-tighter"
          style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
        >
          404
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold mb-3 tracking-tight">
          Looks like this image wandered off.
        </h2>
        
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist, has been moved, or may have been removed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Home className="size-4" />
            Back to Home
          </Link>
        </div>
      </main>
      
      {/* Ambient background glow (optional, adds to the "premium" feel) */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className="h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[100px]" />
      </div>
    </div>
  )
}
