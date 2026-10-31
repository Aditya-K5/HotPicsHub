'use client'

import React, { useState, useMemo } from 'react'
import {
  TrendingUp,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Upload,
  Layers,
  Award,
} from 'lucide-react'
import Link from 'next/link'

export type UploadActivityDay = {
  date: string       // YYYY-MM-DD
  label: string      // e.g. "Oct 28"
  dayOfWeek: string  // e.g. "Wed"
  count: number      // integer count
  isToday?: boolean
}

export interface AdminUploadChartProps {
  data?: UploadActivityDay[]
  legacyActivity?: number[]
  className?: string
}

export function AdminUploadChart({
  data,
  legacyActivity,
  className = '',
}: AdminUploadChartProps) {
  const [timeRange, setTimeRange] = useState<'7' | '14' | '30'>('30')
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // Standardize dataset from rich data or fallback legacy normalized activity
  const fullData: UploadActivityDay[] = useMemo(() => {
    if (data && data.length > 0) return data

    const now = new Date()
    const activity = legacyActivity && legacyActivity.length > 0 ? legacyActivity : Array(30).fill(0)
    return activity.map((val, idx) => {
      const diff = activity.length - 1 - idx
      const d = new Date(now)
      d.setDate(now.getDate() - diff)
      return {
        date: d.toISOString().slice(0, 10),
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        dayOfWeek: d.toLocaleDateString('en-US', { weekday: 'short' }),
        count: val,
        isToday: diff === 0,
      }
    })
  }, [data, legacyActivity])

  // Slice dataset to active time range (7, 14, or 30 days)
  const days = useMemo(() => {
    const rangeCount = parseInt(timeRange, 10)
    return fullData.slice(-rangeCount)
  }, [fullData, timeRange])

  // Summary statistics
  const totalUploads = useMemo(() => days.reduce((sum, d) => sum + d.count, 0), [days])
  const dailyAverage = useMemo(() => {
    if (days.length === 0) return '0'
    return (totalUploads / days.length).toFixed(1)
  }, [totalUploads, days.length])

  const peakDay = useMemo(() => {
    if (days.length === 0) return { count: 0, label: 'None', date: '' }
    return days.reduce((max, d) => (d.count > max.count ? d : max), days[0])
  }, [days])

  const activeDaysCount = useMemo(() => days.filter((d) => d.count > 0).length, [days])

  // Trend velocity: compare the recent half of the period vs the older half
  const trendPercent = useMemo(() => {
    if (days.length < 2) return 0
    const half = Math.floor(days.length / 2)
    const older = days.slice(0, half).reduce((sum, d) => sum + d.count, 0)
    const recent = days.slice(half).reduce((sum, d) => sum + d.count, 0)
    if (older === 0) return recent > 0 ? 100 : 0
    return Math.round(((recent - older) / older) * 100)
  }, [days])

  // Step by 20: 0, 20, 40, 60, ... with minimum ceiling of 40
  const { maxCount, displayTicks } = useMemo(() => {
    const rawMax = Math.max(...days.map((d) => d.count), 0)
    const step = 20
    const maxVal = Math.max(step * 2, Math.ceil(rawMax / step) * step)
    const ticks: number[] = []
    for (let v = 0; v <= maxVal; v += step) {
      ticks.push(v)
    }
    return {
      maxCount: maxVal,
      displayTicks: [...ticks].reverse(), // [..., 40, 20, 0]
    }
  }, [days])

  // Currently active/hovered day or default to latest day
  const activeHoverDay = hoveredIndex !== null && days[hoveredIndex] ? days[hoveredIndex] : null

  // SVG Area Path generator for smooth cubic spline
  const { linePath, areaPath, points, padTop, padBottom, svgHeight } = useMemo(() => {
    const defaultRes = {
      linePath: '',
      areaPath: '',
      points: [] as Array<{ x: number; y: number; day: UploadActivityDay; index: number }>,
      padTop: 18,
      padBottom: 24,
      svgHeight: 200,
    }
    if (days.length === 0) return defaultRes

    const svgWidth = 1000
    const h = 200
    const pX = 24
    const pTop = 18
    const pBottom = 24
    const chartHeight = h - pTop - pBottom
    const chartWidth = svgWidth - pX * 2

    const pts = days.map((day, i) => {
      const x = pX + (days.length === 1 ? chartWidth / 2 : (i / (days.length - 1)) * chartWidth)
      const ratio = day.count / maxCount
      const y = h - pBottom - ratio * chartHeight
      return { x, y, day, index: i }
    })

    if (pts.length === 1) {
      const p = pts[0]
      return {
        linePath: `M ${p.x - 20} ${p.y} L ${p.x + 20} ${p.y}`,
        areaPath: `M ${p.x - 20} ${h - pBottom} L ${p.x - 20} ${p.y} L ${p.x + 20} ${p.y} L ${p.x + 20} ${h - pBottom} Z`,
        points: pts,
        padTop: pTop,
        padBottom: pBottom,
        svgHeight: h,
      }
    }

    // Build smooth cubic bezier curve
    let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? 0 : i - 1]
      const p1 = pts[i]
      const p2 = pts[i + 1]
      const p3 = pts[i + 2 > pts.length - 1 ? pts.length - 1 : i + 2]

      const cp1x = p1.x + (p2.x - p0.x) / 6
      const cp1y = p1.y + (p2.y - p0.y) / 6
      const cp2x = p2.x - (p3.x - p1.x) / 6
      const cp2y = p2.y - (p3.y - p1.y) / 6

      line += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
    }

    const first = pts[0]
    const last = pts[pts.length - 1]
    const area = `${line} L ${last.x.toFixed(1)} ${h - pBottom} L ${first.x.toFixed(1)} ${h - pBottom} Z`

    return {
      linePath: line,
      areaPath: area,
      points: pts,
      padTop: pTop,
      padBottom: pBottom,
      svgHeight: h,
    }
  }, [days, maxCount])

  const hoveredPoint = hoveredIndex !== null && points[hoveredIndex] ? points[hoveredIndex] : null

  return (
    <div
      className={`rounded-2xl border border-border/80 bg-card/60 p-5 md:p-6 shadow-sm backdrop-blur-sm transition-colors ${className}`}
    >
      {/* ── Header & Time Range Controls ───────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl text-balance">
            Publishing Velocity
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Daily photo ingest volume and throughput distribution across the selected horizon.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Time range pills */}
          <div className="inline-flex items-center rounded-xl border border-border bg-muted/60 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setTimeRange('7')}
              className={`rounded-lg px-3 py-1 transition ${
                timeRange === '7'
                  ? 'bg-background font-semibold text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              7D
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('14')}
              className={`rounded-lg px-3 py-1 transition ${
                timeRange === '14'
                  ? 'bg-background font-semibold text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              14D
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('30')}
              className={`rounded-lg px-3 py-1 transition ${
                timeRange === '30'
                  ? 'bg-background font-semibold text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              30D
            </button>
          </div>
        </div>
      </div>

      {/* ── Key Metrics Overview Row ───────────────────────────────── */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Total Uploads */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
          <span className="text-xs font-medium text-muted-foreground">
            Total uploads
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
              {totalUploads.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">photos</span>
          </div>
        </div>

        {/* Daily Average */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
          <span className="text-xs font-medium text-muted-foreground">
            Daily average
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
              {dailyAverage}
            </span>
            <span className="text-xs text-muted-foreground">/ day</span>
          </div>
        </div>

        {/* Peak Volume Day */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
          <span className="text-xs font-medium text-muted-foreground">
            Peak volume day
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold tracking-tight text-emerald-400 md:text-2xl">
              {peakDay.count}
            </span>
            <span className="text-xs text-muted-foreground truncate">
              {peakDay.count > 0 ? `(${peakDay.label})` : '—'}
            </span>
          </div>
        </div>

        {/* Momentum / Velocity */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
          <span className="text-xs font-medium text-muted-foreground">
            Period velocity
          </span>
          <div className="mt-1 flex items-center gap-1.5">
            {trendPercent >= 0 ? (
              <div className="flex items-center text-emerald-400 font-bold text-lg md:text-xl">
                <ArrowUpRight className="size-4 mr-0.5" />
                +{trendPercent}%
              </div>
            ) : (
              <div className="flex items-center text-rose-400 font-bold text-lg md:text-xl">
                <ArrowDownRight className="size-4 mr-0.5" />
                {trendPercent}%
              </div>
            )}
            <span className="text-[11px] text-muted-foreground">vs prior half</span>
          </div>
        </div>
      </div>

      {/* ── Interactive Detail Banner on Hover ──────────────────────── */}
      <div className="mt-4 flex min-h-[36px] items-center justify-between rounded-xl border border-border/50 bg-background/80 px-3.5 py-2 text-xs">
        {activeHoverDay ? (
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 w-full">
            <div className="flex items-center gap-1.5 text-muted-foreground font-medium">
              <Calendar className="size-3.5 text-primary" />
              <span>
                {activeHoverDay.dayOfWeek}, {activeHoverDay.label}
              </span>
              {activeHoverDay.isToday && (
                <span className="rounded bg-primary/20 px-1.5 py-0.2 text-[10px] font-bold text-primary">
                  Today
                </span>
              )}
              {activeHoverDay.count === peakDay.count && peakDay.count > 0 && (
                <span className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-1.5 py-0.2 text-[10px] font-bold text-amber-400">
                  <Award className="size-2.5" />
                  Peak
                </span>
              )}
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="font-bold text-foreground text-sm">
                {activeHoverDay.count} {activeHoverDay.count === 1 ? 'upload' : 'uploads'}
              </span>
              {totalUploads > 0 && (
                <span className="text-muted-foreground/80">
                  ({Math.round((activeHoverDay.count / totalUploads) * 100)}% of period)
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-end w-full text-muted-foreground">
            <span className="text-[11px] text-muted-foreground/70">
              Active upload days: <strong className="text-foreground font-semibold">{activeDaysCount}</strong> / {days.length}
            </span>
          </div>
        )}
      </div>

      {/* ── Smooth SVG Area Trend Curve ────────────────────────────── */}
      <div className="relative mt-6">
        {/* Background Y-Axis Reference Gridlines with 0, 20, 40... in white text */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-8 pt-4">
          {displayTicks.map((val) => (
            <div
              key={val}
              className={`flex items-center ${
                val === 0
                  ? 'border-b border-border/70'
                  : 'border-b border-dashed border-border/30'
              }`}
            >
              <span className="text-[11px] font-mono font-medium text-white w-10 text-right pr-2.5 select-none drop-shadow-xs">
                {val}
              </span>
              <div className="flex-1" />
            </div>
          ))}
        </div>

        {/* SVG Curve Container */}
        <div
          className="relative z-10 h-52 pl-10 pr-1 pt-4 pb-8"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <svg
            className="h-full w-full overflow-visible"
            viewBox="0 0 1000 200"
            preserveAspectRatio="none"
            role="img"
            aria-label="30-day upload activity chart"
          >
            <defs>
              <linearGradient id="uploadAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary, #8b5cf6)" stopOpacity="0.45" />
                <stop offset="60%" stopColor="var(--color-primary, #8b5cf6)" stopOpacity="0.12" />
                <stop offset="100%" stopColor="var(--color-primary, #8b5cf6)" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="uploadLineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>

            {/* Area fill under curve */}
            {areaPath && (
              <path
                d={areaPath}
                fill="url(#uploadAreaGradient)"
                className="transition-opacity duration-300"
              />
            )}

            {/* Vertical crosshair guide line for hovered point */}
            {hoveredPoint && (
              <line
                x1={hoveredPoint.x}
                y1={padTop}
                x2={hoveredPoint.x}
                y2={svgHeight - padBottom}
                stroke="#8b5cf6"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-60 transition-opacity"
              />
            )}

            {/* Glowing line path */}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="url(#uploadLineGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-opacity duration-300 filter drop-shadow-sm"
              />
            )}

            {/* Points on curve */}
            {points.map((pt) => {
              const isHovered = hoveredIndex === pt.index
              const isPeak = pt.day.count === peakDay.count && peakDay.count > 0

              return (
                <g
                  key={pt.day.date}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(pt.index)}
                  onClick={() => setHoveredIndex(pt.index)}
                >
                  {/* Invisible wide hover hit column */}
                  <rect
                    x={pt.x - 15}
                    y={padTop}
                    width="30"
                    height={svgHeight - padTop - padBottom}
                    fill="transparent"
                  />

                  {/* Outer glowing halo on hover */}
                  {isHovered && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="10"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="2"
                      className="animate-ping opacity-75"
                    />
                  )}

                  {/* Point circle dot */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? 6.5 : isPeak ? 5 : pt.day.count > 0 ? 3.5 : 2}
                    fill={isPeak ? '#10b981' : isHovered ? '#ffffff' : '#8b5cf6'}
                    stroke={isHovered ? '#8b5cf6' : '#1e1b4b'}
                    strokeWidth={isHovered ? 2.5 : 1.5}
                    className="transition-transform duration-150"
                  />
                </g>
              )
            })}
          </svg>
        </div>

        {/* ── X-Axis Labels ─────────────────────────────────────────── */}
        <div className="flex justify-between pl-10 pr-1 pt-1 text-[10px] text-muted-foreground select-none">
          {days.length > 0 && (
            <>
              <span>{days[0]?.label}</span>
              {days.length >= 14 && (
                <span className="hidden sm:inline">
                  {days[Math.floor(days.length / 3)]?.label}
                </span>
              )}
              {days.length >= 14 && (
                <span className="hidden sm:inline">
                  {days[Math.floor((days.length * 2) / 3)]?.label}
                </span>
              )}
              {days.length >= 7 && days.length < 14 && (
                <span>{days[Math.floor(days.length / 2)]?.label}</span>
              )}
              <span className="font-semibold text-foreground">
                {days[days.length - 1]?.isToday ? 'Today' : days[days.length - 1]?.label}
              </span>
            </>
          )}
        </div>
      </div>

      {/* ── Empty State Fallback ────────────────────────────────────── */}
      {totalUploads === 0 && (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-muted/20 py-8 text-center">
          <Upload className="size-8 text-muted-foreground/50 mb-2" />
          <p className="text-sm font-semibold text-foreground">No uploads recorded yet in this window</p>
          <p className="text-xs text-muted-foreground max-w-sm mt-1">
            Publish single or batch image collections to populate this interactive studio graph.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Link
              href="/admin/upload"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/80 transition shadow-xs"
            >
              <Upload className="size-3.5" />
              Upload Image
            </Link>
            <Link
              href="/admin/bulk-upload"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition"
            >
              <Layers className="size-3.5 text-blue-400" />
              Bulk Upload
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}