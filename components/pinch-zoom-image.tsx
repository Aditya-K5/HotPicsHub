'use client'

import { useState, useRef, useEffect, useMemo, ReactNode } from 'react'

interface PinchZoomImageProps {
  children: ReactNode
  className?: string
}

/**
 * Instagram-style 2-finger pinch-to-zoom container.
 *
 * Features:
 * - Detects 2-finger pinch gestures with hardware-accelerated transforms
 * - Zooms directly from the midpoint between the user's fingers
 * - Allows panning while zoomed
 * - Screen-dimming backdrop effect proportional to zoom level
 * - Floats over surrounding elements without clipping (overflow-visible during pinch)
 * - Snaps back smoothly to 1x scale and (0,0) position on finger release
 * - Single-finger touches pass through without disruption
 */
export function PinchZoomImage({ children, className = '' }: PinchZoomImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageWrapperRef = useRef<HTMLDivElement>(null)

  const isPinchingRef = useRef(false)
  const [isPinching, setIsPinching] = useState(false)
  const [scale, setScale] = useState(1)
  const [translate, setTranslate] = useState({ x: 0, y: 0 })
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const [isResetting, setIsResetting] = useState(false)
  const resetTimerRef = useRef<number | null>(null)

  const pinchStartRef = useRef<{
    dist: number
    centerX: number
    centerY: number
    originX: number
    originY: number
  } | null>(null)

  // Prevent browser native full-page pinch zoom when 2 fingers touch the image
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const handleNativeTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault()
      }
    }

    el.addEventListener('touchmove', handleNativeTouchMove, { passive: false })
    return () => {
      el.removeEventListener('touchmove', handleNativeTouchMove)
    }
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }

    if (e.touches.length === 2) {
      const t1 = e.touches[0]
      const t2 = e.touches[1]
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY)
      const centerX = (t1.clientX + t2.clientX) / 2
      const centerY = (t1.clientY + t2.clientY) / 2

      if (imageWrapperRef.current) {
        const rect = imageWrapperRef.current.getBoundingClientRect()
        const originX = Math.max(0, Math.min(100, ((centerX - rect.left) / rect.width) * 100))
        const originY = Math.max(0, Math.min(100, ((centerY - rect.top) / rect.height) * 100))

        setOrigin({ x: originX, y: originY })
        pinchStartRef.current = {
          dist,
          centerX,
          centerY,
          originX,
          originY,
        }
      }

      isPinchingRef.current = true
      setIsPinching(true)
      setIsResetting(false)
    }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const t1 = e.touches[0]
      const t2 = e.touches[1]
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY)
      const centerX = (t1.clientX + t2.clientX) / 2
      const centerY = (t1.clientY + t2.clientY) / 2

      const rawScale = dist / pinchStartRef.current.dist
      // Instagram feel: up to 4.5x zoom, rubberband if < 1
      const currentScale =
        rawScale < 1
          ? Math.max(0.85, 1 - (1 - rawScale) * 0.4)
          : Math.min(4.5, rawScale)

      const deltaX = centerX - pinchStartRef.current.centerX
      const deltaY = centerY - pinchStartRef.current.centerY

      setScale(currentScale)
      setTranslate({ x: deltaX, y: deltaY })
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if ((isPinchingRef.current || isPinching || pinchStartRef.current) && e.touches.length < 2) {
      pinchStartRef.current = null
      setIsResetting(true)
      setScale(1)
      setTranslate({ x: 0, y: 0 })

      resetTimerRef.current = window.setTimeout(() => {
        isPinchingRef.current = false
        setIsPinching(false)
        setIsResetting(false)
        resetTimerRef.current = null
      }, 250)
    }
  }

  const handleTouchCancel = () => {
    if (isPinchingRef.current || isPinching || pinchStartRef.current) {
      pinchStartRef.current = null
      setIsResetting(true)
      setScale(1)
      setTranslate({ x: 0, y: 0 })

      resetTimerRef.current = window.setTimeout(() => {
        isPinchingRef.current = false
        setIsPinching(false)
        setIsResetting(false)
        resetTimerRef.current = null
      }, 250)
    }
  }

  const transformStyle = useMemo(() => {
    if (isPinching || isResetting) {
      return {
        transform: `translate3d(${translate.x}px, ${translate.y}px, 0) scale(${scale})`,
        transformOrigin: `${origin.x}% ${origin.y}%`,
        transition: isResetting ? 'transform 250ms cubic-bezier(0.2, 0, 0.2, 1)' : 'none',
        zIndex: 50,
      }
    }
    return undefined
  }, [isPinching, isResetting, translate, scale, origin])

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      className={`relative select-none ${isPinching ? 'overflow-visible z-40' : 'overflow-hidden'} ${className}`}
    >
      {/* Instagram-style backdrop dimming when zooming */}
      {(isPinching || isResetting) && scale > 1 && (
        <div
          className="pointer-events-none fixed inset-0 z-40 bg-black transition-opacity duration-200"
          style={{
            opacity: Math.min(0.8, (scale - 1) * 0.4),
          }}
        />
      )}

      <div
        ref={imageWrapperRef}
        style={transformStyle}
        className="relative flex max-h-full max-w-full items-center justify-center will-change-transform"
      >
        {children}
      </div>
    </div>
  )
}
