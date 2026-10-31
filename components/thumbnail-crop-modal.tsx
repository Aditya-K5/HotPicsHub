'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCw,
  RefreshCw,
  Check,
  Crop,
  Loader2,
  Sparkles,
  Move,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export type AspectRatioType = '3:4' | '1:1'

interface ThumbnailCropModalProps {
  imageSource: File | string
  initialAspect?: AspectRatioType
  pornstarName?: string
  onClose: () => void
  onCropComplete: (croppedFile: File, previewUrl: string) => void
}

export function ThumbnailCropModal({
  imageSource,
  initialAspect = '3:4',
  pornstarName = 'Pornstar',
  onClose,
  onCropComplete,
}: ThumbnailCropModalProps) {
  const [aspect, setAspect] = useState<AspectRatioType>(initialAspect)
  const [zoom, setZoom] = useState<number>(1)
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [rotation, setRotation] = useState<number>(0) // 0, 90, 180, 270
  const [loading, setLoading] = useState<boolean>(true)
  const [processing, setProcessing] = useState<boolean>(false)
  const [imageError, setImageError] = useState<string>('')

  // Loaded image metadata
  const [imgElement, setImgElement] = useState<HTMLImageElement | null>(null)
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  })

  // Drag state
  const isDraggingRef = useRef<boolean>(false)
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const panStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  // Crop frame dimensions inside viewport
  const cropDimensions =
    aspect === '3:4'
      ? { width: 270, height: 360 } // 3:4 portrait
      : { width: 320, height: 320 } // 1:1 square

  // Load image from File or URL
  useEffect(() => {
    let active = true
    setLoading(true)
    setImageError('')

    let objectUrlToRevoke: string | null = null
    let srcUrl = ''

    if (imageSource instanceof File) {
      srcUrl = URL.createObjectURL(imageSource)
      objectUrlToRevoke = srcUrl
    } else {
      // Remote URL: Proxy through our internal API to ensure CORS canvas export succeeds
      if (imageSource.startsWith('http')) {
        srcUrl = `/api/admin/models/proxy-image?url=${encodeURIComponent(imageSource)}`
      } else {
        srcUrl = imageSource
      }
    }

    const img = new Image()
    img.crossOrigin = 'anonymous'

    img.onload = () => {
      if (!active) return
      setImgElement(img)
      setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight })
      setZoom(1)
      setPan({ x: 0, y: 0 })
      setRotation(0)
      setLoading(false)
    }

    img.onerror = () => {
      if (!active) return
      // Fallback: If proxied URL failed, try loading directly with crossOrigin
      if (typeof imageSource === 'string' && srcUrl !== imageSource) {
        const directImg = new Image()
        directImg.crossOrigin = 'anonymous'
        directImg.onload = () => {
          if (!active) return
          setImgElement(directImg)
          setNaturalSize({ width: directImg.naturalWidth, height: directImg.naturalHeight })
          setZoom(1)
          setPan({ x: 0, y: 0 })
          setRotation(0)
          setLoading(false)
        }
        directImg.onerror = () => {
          if (!active) return
          setImageError('Failed to load image. Please select another file.')
          setLoading(false)
        }
        directImg.src = imageSource
        return
      }

      setImageError('Failed to load image. Please select another file.')
      setLoading(false)
    }

    img.src = srcUrl

    return () => {
      active = false
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke)
      }
    }
  }, [imageSource])

  // Prevent background scroll while modal is open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !processing) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, processing])

  // Rotation swap dimensions
  const isRotated90or270 = rotation === 90 || rotation === 270
  const effectiveImgWidth = isRotated90or270 ? naturalSize.height : naturalSize.width
  const effectiveImgHeight = isRotated90or270 ? naturalSize.width : naturalSize.height

  // Base scale calculation to cover the crop box
  const baseScale =
    effectiveImgWidth > 0 && effectiveImgHeight > 0
      ? Math.max(
          cropDimensions.width / effectiveImgWidth,
          cropDimensions.height / effectiveImgHeight
        )
      : 1

  const currentScale = baseScale * zoom
  const renderedWidth = effectiveImgWidth * currentScale
  const renderedHeight = effectiveImgHeight * currentScale

  // Pan boundary clamp
  const maxPanX = Math.max(0, (renderedWidth - cropDimensions.width) / 2)
  const maxPanY = Math.max(0, (renderedHeight - cropDimensions.height) / 2)

  const clampedPanX = Math.min(maxPanX, Math.max(-maxPanX, pan.x))
  const clampedPanY = Math.min(maxPanY, Math.max(-maxPanY, pan.y))

  // Update pan safely when aspect ratio or rotation changes
  useEffect(() => {
    setPan((prev) => ({
      x: Math.min(maxPanX, Math.max(-maxPanX, prev.x)),
      y: Math.min(maxPanY, Math.max(-maxPanY, prev.y)),
    }))
  }, [maxPanX, maxPanY])

  // Pointer drag events for smooth pan
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (loading || imageError) return
    e.currentTarget.setPointerCapture(e.pointerId)
    isDraggingRef.current = true
    dragStartRef.current = { x: e.clientX, y: e.clientY }
    panStartRef.current = { x: clampedPanX, y: clampedPanY }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y

    const newX = panStartRef.current.x + dx
    const newY = panStartRef.current.y + dy

    setPan({
      x: Math.min(maxPanX, Math.max(-maxPanX, newX)),
      y: Math.min(maxPanY, Math.max(-maxPanY, newY)),
    })
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // ignore
    }
  }

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const delta = e.deltaY * -0.0015
    setZoom((prev) => Math.min(4, Math.max(1, +(prev + delta).toFixed(2))))
  }

  // Reset all adjustments
  const handleReset = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setRotation(0)
  }

  // Rotate 90 degrees clockwise
  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360)
    setPan({ x: 0, y: 0 })
  }

  // Generate cropped image on HTML5 Canvas
  const handleApplyCrop = async () => {
    if (!imgElement || loading || processing) return
    setProcessing(true)

    try {
      const exportWidth = aspect === '3:4' ? 600 : 600
      const exportHeight = aspect === '3:4' ? 800 : 600

      const canvas = document.createElement('canvas')
      canvas.width = exportWidth
      canvas.height = exportHeight
      const ctx = canvas.getContext('2d')

      if (!ctx) {
        throw new Error('Canvas 2D context not available')
      }

      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'

      // Ratio between export canvas and crop viewport frame
      const scaleMultiplier = exportWidth / cropDimensions.width

      // Calculate center offset on canvas
      ctx.save()
      ctx.translate(exportWidth / 2, exportHeight / 2)

      // Apply rotation if needed
      if (rotation !== 0) {
        ctx.rotate((rotation * Math.PI) / 180)
      }

      // Draw image centered with pan & zoom
      // In canvas space:
      const drawScale = baseScale * zoom * scaleMultiplier
      const drawW = naturalSize.width * drawScale
      const drawH = naturalSize.height * drawScale

      // When rotated, pan axis maps accordingly
      let panOffsetCanvasX = clampedPanX * scaleMultiplier
      let panOffsetCanvasY = clampedPanY * scaleMultiplier

      if (rotation === 90) {
        const tmp = panOffsetCanvasX
        panOffsetCanvasX = panOffsetCanvasY
        panOffsetCanvasY = -tmp
      } else if (rotation === 180) {
        panOffsetCanvasX = -panOffsetCanvasX
        panOffsetCanvasY = -panOffsetCanvasY
      } else if (rotation === 270) {
        const tmp = panOffsetCanvasX
        panOffsetCanvasX = -panOffsetCanvasY
        panOffsetCanvasY = tmp
      }

      ctx.drawImage(
        imgElement,
        -drawW / 2 + panOffsetCanvasX,
        -drawH / 2 + panOffsetCanvasY,
        drawW,
        drawH
      )

      ctx.restore()

      // Convert canvas to Blob
      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.92)
      })

      if (!blob) {
        throw new Error('Failed to generate image blob from canvas')
      }

      const fileName = `${pornstarName.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'pornstar'}-thumbnail.jpg`
      const croppedFile = new File([blob], fileName, { type: 'image/jpeg' })
      const previewUrl = URL.createObjectURL(blob)

      onCropComplete(croppedFile, previewUrl)
    } catch (err: any) {
      console.error('[ThumbnailCropModal] Crop export failed:', err)
      setImageError(err.message || 'Failed to export cropped image.')
      setProcessing(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={() => !processing && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative flex flex-col w-full max-w-4xl max-h-[92vh] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border bg-card/95 backdrop-blur shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20">
              <Crop className="size-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                Crop &amp; Zoom Thumbnail
                <span className="text-xs font-normal text-muted-foreground">
                  for {pornstarName}
                </span>
              </h3>
              <p className="text-xs text-muted-foreground">
                Drag to reposition • Scroll or use the slider to zoom • Switch between 3:4 Card and
                1:1 Avatar
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={processing}
            className="p-1.5 rounded-lg border border-border/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-all shrink-0"
            title="Close (Esc)"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Interactive Crop Area */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Viewport Frame */}
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={handleWheel}
              className="relative w-full max-w-[420px] h-[400px] bg-black/95 rounded-2xl overflow-hidden border border-border/80 shadow-inner flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-none"
              title="Click and drag to position. Scroll to zoom."
            >
              {loading ? (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Loader2 className="size-8 animate-spin text-pink-500" />
                  <span className="text-xs">Loading image preview...</span>
                </div>
              ) : imageError ? (
                <div className="p-4 text-center text-xs text-destructive max-w-xs">
                  {imageError}
                </div>
              ) : imgElement ? (
                <>
                  {/* Crop Target Window */}
                  <div
                    style={{
                      width: `${cropDimensions.width}px`,
                      height: `${cropDimensions.height}px`,
                    }}
                    className="relative overflow-hidden pointer-events-none rounded-xl ring-2 ring-pink-500 shadow-2xl transition-all duration-200"
                  >
                    {/* Rendered & Transformed Image inside Crop Window */}
                    <img
                      src={imgElement.src}
                      alt="Crop Source"
                      draggable={false}
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: `${naturalSize.width * baseScale * zoom}px`,
                        height: `${naturalSize.height * baseScale * zoom}px`,
                        transform: `translate(calc(-50% + ${clampedPanX}px), calc(-50% + ${clampedPanY}px)) rotate(${rotation}deg)`,
                        transformOrigin: 'center center',
                        maxWidth: 'none',
                        maxHeight: 'none',
                      }}
                      className="select-none pointer-events-none"
                    />

                    {/* Rule of Thirds Grid Overlay */}
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none border border-white/20">
                      <div className="border-r border-b border-white/25" />
                      <div className="border-r border-b border-white/25" />
                      <div className="border-b border-white/25" />
                      <div className="border-r border-b border-white/25" />
                      <div className="border-r border-b border-white/25" />
                      <div className="border-b border-white/25" />
                      <div className="border-r border-white/25" />
                      <div className="border-r border-white/25" />
                      <div />
                    </div>

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 size-3 border-t-2 border-l-2 border-pink-400" />
                    <div className="absolute top-0 right-0 size-3 border-t-2 border-r-2 border-pink-400" />
                    <div className="absolute bottom-0 left-0 size-3 border-b-2 border-l-2 border-pink-400" />
                    <div className="absolute bottom-0 right-0 size-3 border-b-2 border-r-2 border-pink-400" />
                  </div>

                  {/* Drag indicator pill */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[11px] text-white/90 flex items-center gap-1.5 pointer-events-none">
                    <Move className="size-3 text-pink-400" />
                    <span>Drag to move • Scroll to zoom</span>
                  </div>
                </>
              ) : null}
            </div>

            {/* Controls Bar */}
            <div className="w-full max-w-[420px] mt-4 space-y-3 bg-muted/20 p-3.5 rounded-xl border border-border/60">
              {/* Zoom Slider */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setZoom((prev) => Math.max(1, +(prev - 0.1).toFixed(2)))}
                  className="p-1.5 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition"
                  title="Zoom Out"
                >
                  <ZoomOut className="size-4" />
                </button>

                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="range"
                    min="1"
                    max="3.5"
                    step="0.02"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-full accent-pink-600 cursor-pointer h-2 bg-muted rounded-lg"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setZoom((prev) => Math.min(3.5, +(prev + 0.1).toFixed(2)))}
                  className="p-1.5 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition"
                  title="Zoom In"
                >
                  <ZoomIn className="size-4" />
                </button>

                <span className="font-mono text-xs font-semibold text-foreground w-12 text-right">
                  {Math.round(zoom * 100)}%
                </span>
              </div>

              {/* Action Buttons: Aspect Ratio, Rotate, Reset */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/40">
                <div className="flex items-center gap-1.5 bg-muted/50 p-1 rounded-lg border border-border/60">
                  <button
                    type="button"
                    onClick={() => setAspect('3:4')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition ${
                      aspect === '3:4'
                        ? 'bg-pink-600 text-white shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    3:4 Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspect('1:1')}
                    className={`px-2.5 py-1 text-xs rounded-md font-medium transition ${
                      aspect === '1:1'
                        ? 'bg-pink-600 text-white shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    1:1 Square
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleRotate}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background hover:bg-muted text-foreground transition"
                    title="Rotate 90 degrees clockwise"
                  >
                    <RotateCw className="size-3.5 text-pink-400" />
                    <span>Rotate</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-xs rounded-lg border border-border bg-background hover:bg-muted text-foreground transition"
                    title="Reset Zoom & Position"
                  >
                    <RefreshCw className="size-3.5 text-muted-foreground" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Previews */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-muted/20 p-4 rounded-xl border border-border/60">
              <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
                <Sparkles className="size-3.5" />
                Live Result Previews
              </span>
              <p className="text-xs text-muted-foreground mb-4">
                See exactly how this photo will appear on public pornstar cards and profile avatars:
              </p>

              <div className="grid grid-cols-2 gap-4 items-start">
                {/* 1. Directory Card Preview (3:4) */}
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-medium text-foreground mb-1.5">
                    Directory Card (3:4)
                  </span>

                  {/* Mini Model Card Mockup */}
                  <div className="w-[120px] rounded-xl border border-border/80 bg-card overflow-hidden shadow-md flex flex-col">
                    <div className="relative w-full aspect-[3/4] overflow-hidden bg-muted">
                      {imgElement ? (
                        <div className="absolute inset-0 overflow-hidden">
                          <img
                            src={imgElement.src}
                            alt="Card Preview"
                            style={{
                              position: 'absolute',
                              left: '50%',
                              top: '50%',
                              width: `${(naturalSize.width * baseScale * zoom * 120) / cropDimensions.width}px`,
                              height: `${(naturalSize.height * baseScale * zoom * 160) / cropDimensions.height}px`,
                              transform: `translate(calc(-50% + ${(clampedPanX * 120) / cropDimensions.width}px), calc(-50% + ${(clampedPanY * 160) / cropDimensions.height}px)) rotate(${rotation}deg)`,
                              transformOrigin: 'center center',
                              maxWidth: 'none',
                              maxHeight: 'none',
                            }}
                            className="select-none pointer-events-none"
                          />
                        </div>
                      ) : (
                        <div className="size-full flex items-center justify-center">
                          <User className="size-6 text-muted-foreground/40" />
                        </div>
                      )}
                      <div className="absolute top-1 left-1 bg-black/80 px-1 py-0.5 rounded text-[8px] font-bold text-white">
                        HD
                      </div>
                    </div>
                    <div className="p-2 border-t border-border/40">
                      <p className="text-[11px] font-semibold text-foreground truncate">
                        {pornstarName || 'Name'}
                      </p>
                      <p className="text-[9px] text-pink-400 font-medium">Verified Model</p>
                    </div>
                  </div>
                </div>

                {/* 2. Profile Avatar Preview (1:1) */}
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-medium text-foreground mb-1.5">
                    Profile Avatar (1:1)
                  </span>

                  {/* Rounded Square & Circle Avatar Mockups */}
                  <div className="flex flex-col items-center gap-2.5">
                    <div className="size-20 rounded-2xl border border-border overflow-hidden bg-muted shadow-md relative">
                      {imgElement ? (
                        <div className="absolute inset-0 overflow-hidden">
                          <img
                            src={imgElement.src}
                            alt="Avatar Preview"
                            style={{
                              position: 'absolute',
                              left: '50%',
                              top: '50%',
                              width: `${(naturalSize.width * baseScale * zoom * 80) / cropDimensions.width}px`,
                              height: `${(naturalSize.height * baseScale * zoom * 80) / cropDimensions.height}px`,
                              transform: `translate(calc(-50% + ${(clampedPanX * 80) / cropDimensions.width}px), calc(-50% + ${(clampedPanY * 80) / cropDimensions.height}px)) rotate(${rotation}deg)`,
                              transformOrigin: 'center center',
                              maxWidth: 'none',
                              maxHeight: 'none',
                            }}
                            className="select-none pointer-events-none"
                          />
                        </div>
                      ) : (
                        <div className="size-full flex items-center justify-center">
                          <User className="size-6 text-muted-foreground/40" />
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      Square / Avatar
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Framing Tips */}
            <div className="bg-pink-500/5 border border-pink-500/20 rounded-xl p-3.5 space-y-1.5 text-xs">
              <span className="font-semibold text-pink-400 flex items-center gap-1">
                Framing Recommendation
              </span>
              <p className="text-muted-foreground text-[11px] leading-relaxed">
                Position the performer&apos;s face along the top-horizontal third line of the 3:4
                frame for the most flattering portrait card appearance.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-t border-border bg-card/95 backdrop-blur shrink-0">
          <span className="text-xs text-muted-foreground font-mono hidden sm:inline">
            Export resolution: {aspect === '3:4' ? '600 × 800 px (HD)' : '600 × 600 px (HD)'}
          </span>

          <div className="flex items-center gap-2 ml-auto">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={processing}
              onClick={onClose}
              className="text-xs h-9 px-4"
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={handleApplyCrop}
              disabled={loading || !!imageError || processing}
              className="bg-pink-600 hover:bg-pink-700 text-white text-xs h-9 px-5 shadow-sm font-medium"
            >
              {processing ? (
                <>
                  <Loader2 className="size-3.5 animate-spin mr-1.5" />
                  Generating HD crop...
                </>
              ) : (
                <>
                  <Check className="size-3.5 mr-1.5 stroke-[2.5]" />
                  Apply Crop
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
