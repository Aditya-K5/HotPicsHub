'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { ArrowUp } from 'lucide-react'

interface BackToTopProps {
  /** Optional container refs for modal or custom scroll panes instead of window */
  containerRefs?: Array<React.RefObject<HTMLElement | null>>
  /** Optional key (such as current image ID or index) to force-hide when content changes */
  resetKey?: string | number
  /** Additional custom classes for styling or z-index */
  className?: string
  /** Scroll threshold in pixels; defaults to 2 * window.innerHeight */
  threshold?: number
}

/** Easing function: cubic easeInOut for a smooth ramp-up and gentle deceleration */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function BackToTop({
  containerRefs,
  resetKey,
  className = '',
  threshold: customThreshold,
}: BackToTopProps = {}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLaunching, setIsLaunching] = useState(false)
  const animFrameRef = useRef<number | null>(null)

  useEffect(() => {
    let ticking = false

    const getContainers = () => {
      if (!containerRefs || containerRefs.length === 0) return []
      return containerRefs.map((r) => r.current).filter(Boolean) as HTMLElement[]
    }

    const checkScrollPosition = () => {
      const activeContainers = getContainers()
      // Threshold: appearing after scrolling past 2 viewport heights (or ~500px in container/modal mode)
      const threshold =
        customThreshold ??
        (activeContainers.length > 0 ? Math.min(window.innerHeight, 500) : window.innerHeight * 2)

      if (activeContainers.length > 0) {
        const isPastThreshold = activeContainers.some((el) => el.scrollTop > threshold)
        setIsVisible(isPastThreshold)
      } else {
        setIsVisible(window.scrollY > threshold)
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(checkScrollPosition)
        ticking = true
      }
    }

    const containers = getContainers()
    if (containers.length > 0) {
      containers.forEach((el) => {
        el.addEventListener('scroll', onScroll, { passive: true })
      })
    } else {
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    window.addEventListener('resize', checkScrollPosition, { passive: true })

    // Check immediately on mount in case already scrolled
    checkScrollPosition()

    return () => {
      if (containers.length > 0) {
        containers.forEach((el) => {
          el.removeEventListener('scroll', onScroll)
        })
      } else {
        window.removeEventListener('scroll', onScroll)
      }
      window.removeEventListener('resize', checkScrollPosition)
    }
  }, [resetKey, customThreshold])

  // Reset visibility immediately when resetKey changes
  useEffect(() => {
    if (resetKey !== undefined) {
      setIsVisible(false)
      setIsLaunching(false)
    }
  }, [resetKey])

  // Cancel any running animation on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current)
      }
    }
  }, [])

  const animateScroll = useCallback(
    (
      getScrollTop: () => number,
      setScrollTop: (val: number) => void,
      onComplete?: () => void
    ) => {
      const startY = getScrollTop()
      if (startY <= 0) {
        onComplete?.()
        return
      }

      // Smooth duration between 400ms and 750ms based on distance
      const duration = Math.min(750, Math.max(450, Math.log10(startY + 1) * 160))
      const startTime = performance.now()

      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = easeInOutCubic(progress)
        const currentY = Math.max(0, startY * (1 - eased))

        setScrollTop(currentY)

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(step)
        } else {
          setScrollTop(0)
          animFrameRef.current = null
          onComplete?.()
        }
      }

      animFrameRef.current = requestAnimationFrame(step)
    },
    []
  )

  const scrollToTop = () => {
    if (isLaunching) return
    setIsLaunching(true)

    const onDone = () => {
      setTimeout(() => {
        setIsLaunching(false)
      }, 200)
    }

    if (containerRefs && containerRefs.length > 0) {
      const scrolledContainers = containerRefs
        .map((ref) => ref.current)
        .filter((el): el is HTMLElement => !!el && el.scrollTop > 0)

      if (scrolledContainers.length > 0) {
        const starts = scrolledContainers.map((el) => ({
          el,
          startY: el.scrollTop,
        }))
        const maxStartY = Math.max(...starts.map((s) => s.startY))

        animateScroll(
          () => maxStartY,
          (currentProgressVal) => {
            const fraction = maxStartY > 0 ? currentProgressVal / maxStartY : 0
            starts.forEach(({ el, startY }) => {
              el.scrollTop = Math.round(startY * fraction)
            })
          },
          () => {
            starts.forEach(({ el }) => {
              el.scrollTop = 0
            })
            onDone()
          }
        )
      } else {
        onDone()
      }
    } else {
      animateScroll(
        () => window.scrollY || window.pageYOffset || 0,
        (val) => {
          window.scrollTo(0, val)
        },
        onDone
      )
    }
  }

  const baseStyles =
    'group fixed bottom-6 right-6 z-40 flex size-11 items-center justify-center overflow-hidden rounded-full border border-border/80 bg-background md:bg-background/85 text-foreground/90 shadow-xl md:backdrop-blur-md transition-all duration-300 ease-in-out hover:border-foreground/30 hover:bg-card hover:text-foreground hover:scale-105 hover:shadow-2xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:bottom-8 sm:right-8'

  const launchStyles = isLaunching
    ? 'scale-110 shadow-[0_0_25px_rgba(255,255,255,0.35)] ring-4 ring-white/30 dark:ring-white/20'
    : ''

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`${baseStyles} ${launchStyles} ${className} ${
        isVisible
          ? 'pointer-events-auto opacity-100 translate-y-0'
          : 'pointer-events-none opacity-0 translate-y-4'
      }`}
    >
      {/* Ripple ring effect on launch */}
      {isLaunching && (
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-white/30 opacity-75 duration-700" />
      )}

      {/* Upward launch animated icon */}
      <ArrowUp
        className={`size-5 transition-all duration-500 ease-out ${
          isLaunching
            ? '-translate-y-8 opacity-0 scale-75'
            : 'translate-y-0 opacity-100 group-hover:-translate-y-0.5'
        }`}
      />
    </button>
  )
}
