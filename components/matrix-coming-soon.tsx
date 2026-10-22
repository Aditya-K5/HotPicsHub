'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Terminal, Shield, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react'

export function MatrixComingSoon() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [typedTextIndex, setTypedTextIndex] = useState(0)

  const terminalLogs = [
    'INIT MATRIX_VIDEO_NODE v2.4.0',
    'CONNECTING TO SECURE MAINFRAME... [OK]',
    'BYPASSING PROTOCOL RESTRICTIONS... [OK]',
    'ALLOCATING 4K 60FPS STREAMING BUFFER... [88%]',
    'DECRYPTING ULTRA-HD SCENE ARCHIVES... [IN PROGRESS]',
    'STATUS: LAUNCHING SOON TO THE PUBLIC.',
  ]

  // Typing effect for the terminal logs
  useEffect(() => {
    if (typedTextIndex < terminalLogs.length) {
      const timer = setTimeout(() => {
        setTypedTextIndex((prev) => prev + 1)
      }, 350)
      return () => clearTimeout(timer)
    }
  }, [typedTextIndex, terminalLogs.length])

  // Canvas Digital Matrix Rain
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let lastTime = 0
    const fps = 30
    const interval = 1000 / fps

    const characters =
      'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/=%'
    const fontSize = 14
    let columns = 0
    let drops: number[] = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
      columns = Math.floor(canvas.width / fontSize)
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -50))
    }

    resize()
    window.addEventListener('resize', resize)

    let isVisible = true
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          isVisible = entry?.isIntersecting ?? true
        })
      : null
    if (observer) observer.observe(canvas)

    const render = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(render)
      if (!isVisible) return

      const delta = currentTime - lastTime
      if (delta < interval) return
      lastTime = currentTime - (delta % interval)

      // Translucent dark veil over previous frame to create trailing phosphor fade
      ctx.fillStyle = 'rgba(5, 10, 7, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = characters.charAt(Math.floor(Math.random() * characters.length))
        const x = i * fontSize
        const y = drops[i] * fontSize

        // Leading head character glows bright white/lime
        ctx.fillStyle = '#bbf7d0'
        ctx.fillText(char, x, y)

        // Reset or fall down
        if (y > canvas.height && Math.random() > 0.985) {
          drops[i] = 0
        } else {
          drops[i]++
        }
      }
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      observer?.disconnect()
    }
  }, [])

  return (
    <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-emerald-500/30 bg-black shadow-[0_0_50px_rgba(16,185,129,0.12)]">
      {/* Background Matrix Rain Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full opacity-40 mix-blend-screen"
      />

      {/* CRT Scanline & vignette overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_20%,rgba(0,0,0,0.85)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-40"
      />

      {/* Terminal Window Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-emerald-500/30 bg-black/85 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-red-500/80 inline-block" />
          <span className="size-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="size-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 font-mono text-xs text-emerald-400/80 flex items-center gap-1.5">
            <Terminal className="size-3.5" />
            <span>matrix://hotpicshub/videos-terminal</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-500/60">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>PORT 443 [LIVE]</span>
        </div>
      </div>

      {/* Terminal Body Content */}
      <div className="relative z-10 p-6 md:p-10 font-mono text-emerald-400">
        {/* Top prompt */}
        <div className="space-y-1 text-xs md:text-sm text-emerald-500/90">
          <p className="text-emerald-300">
            &gt; <span className="text-white">visitor@hotpicshub</span>:<span className="text-emerald-400">~</span>$ ./stream-videos --protocol=matrix-hd
          </p>
          <div className="pt-2 space-y-1 font-mono">
            {terminalLogs.slice(0, typedTextIndex).map((log, idx) => (
              <p
                key={idx}
                className={
                  log.includes('STATUS:')
                    ? 'text-emerald-200 font-semibold'
                    : 'text-emerald-400/80'
                }
              >
                {log}
              </p>
            ))}
          </div>
        </div>

        {/* Central Matrix Announcement */}
        <div className="my-10 text-center sm:my-14">
          <div className="inline-flex items-center gap-2 rounded border border-emerald-500/40 bg-emerald-950/40 px-3 py-1 text-xs tracking-widest text-emerald-300 uppercase shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Shield className="size-3.5 text-emerald-400" />
            <span>NEO PROTOCOL ACTIVE</span>
          </div>

          <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight text-white drop-shadow-[0_0_20px_rgba(52,211,153,0.7)] sm:text-5xl md:text-6xl">
            COMING SOON
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm md:text-base text-emerald-300/80 leading-relaxed">
            The next evolution in high-definition adult streaming is being compiled into the mainframe. Zero buffering, ultra-fast 4K scenes, and direct model channels are preparing for deployment.
          </p>

          {/* Matrix Progress Bar */}
          <div className="mx-auto mt-6 max-w-md">
            <div className="flex justify-between text-xs text-emerald-400/70 mb-1.5">
              <span>DECRYPTING VIDEO REPOSITORIES</span>
              <span>88%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded border border-emerald-500/40 bg-black p-0.5">
              <div
                className="h-full bg-emerald-500 shadow-[0_0_12px_rgba(52,211,153,0.8)] transition-all duration-1000"
                style={{ width: '88%' }}
              />
            </div>
          </div>
        </div>

        {/* The Choice: Red Pill vs Blue Pill */}
        <div className="border-t border-emerald-500/20 pt-8">
          <p className="text-center font-mono text-xs uppercase tracking-widest text-emerald-400/60 mb-6">
            // MAKE YOUR CHOICE:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Red Pill */}
            <Link
              href="/"
              className="group relative flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg border border-red-500/50 bg-gradient-to-r from-red-950/50 to-red-900/30 px-6 py-3 text-sm font-semibold text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.2)] transition-all hover:border-red-400 hover:text-white hover:shadow-[0_0_30px_rgba(239,68,68,0.45)] hover:scale-105 active:scale-95"
            >
              <span className="size-2.5 rounded-full bg-red-500 animate-ping group-hover:scale-125" />
              <span>Red Pill: Return to Photo Feed</span>
              <ArrowRight className="size-4 text-red-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Blue Pill */}
            <Link
              href="/pornstar"
              className="group relative flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg border border-cyan-500/50 bg-gradient-to-r from-cyan-950/50 to-blue-900/30 px-6 py-3 text-sm font-semibold text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all hover:border-cyan-400 hover:text-white hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] hover:scale-105 active:scale-95"
            >
              <span className="size-2.5 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform" />
              <span>Blue Pill: Browse Top Models</span>
              <CornerDownLeft className="size-4 text-cyan-400" />
            </Link>
          </div>
        </div>

        {/* Footer command prompt with blinking cursor */}
        <div className="mt-10 flex items-center justify-between border-t border-emerald-500/20 pt-4 text-[11px] text-emerald-500/60">
          <div className="flex items-center gap-1">
            <span>root@matrix:~$</span>
            <span className="text-emerald-400">await video_release()</span>
            <span className="inline-block h-3.5 w-1.5 bg-emerald-400 animate-pulse" />
          </div>
          <span>HOTPICSHUB ARCHIVES // 2026</span>
        </div>
      </div>
    </div>
  )
}
