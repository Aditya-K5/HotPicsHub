'use client'

import React, { useState, useMemo } from 'react'
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Sparkles,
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
  const [viewMode, setViewMode] = useState<'bars' | 'area'>('bars')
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

  const maxCount = useMemo(() => {
    const maxVal = Math.max(...days.map((d) => d.count), 1)
    // Round up max for clean ceiling lines
    if (maxVal <= 5) return 5
    if (maxVal <= 10) return 10
    if (maxVal <= 25) return 25
    if (maxVal <= 50) return 50
    return Math.ceil(maxVal / 10) * 10
  }, [days])

  // Currently active/hovered day or default to latest day
  const activeHoverDay = hoveredIndex !== null && days[hoveredIndex] ? days[hoveredIndex] : null

  // SVG Area Path generator for smooth cubic spline
  const { linePath, areaPath, points } = useMemo(() => {
    if (days.length === 0) return { linePath: '', areaPath: '', points: [] }

    const svgWidth = 1000
    const svgHeight = 200
    const padX = 24
    const padTop = 18
    const padBottom = 24
    const chartHeight = svgHeight - padTop - padBottom
    const chartWidth = svgWidth - padX * 2

    const pts = days.map((day, i) => {
      const x = padX + (days.length === 1 ? chartWidth / 2 : (i / (days.length - 1)) * chartWidth)
      const ratio = day.count / maxCount
      const y = svgHeight - padBottom - ratio * chartHeight
      return { x, y, day, index: i }
    })

    if (pts.length === 1) {
      const p = pts[0]
      return {
        linePath: `M ${p.x - 20} ${p.y} L ${p.x + 20} ${p.y}`,
        areaPath: `M ${p.x - 20} ${svgHeight - padBottom} L ${p.x - 20} ${p.y} L ${p.x + 20} ${p.y} L ${p.x + 20} ${svgHeight - padBottom} Z`,
        points: pts,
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
    const area = `${line} L ${last.x.toFixed(1)} ${svgHeight - padBottom} L ${first.x.toFixed(1)} ${svgHeight - padBottom} Z`

    return { linePath: line, areaPath: area, points: pts }
  }, [days, maxCount])

  return (
    <div
      className={`rounded-2xl border border-border/80 bg-card/60 p-5 md:p-6 shadow-sm backdrop-blur-sm transition-all ${className}`}
    >
      {/* ── Header & Mode Controls ─────────────────────────────────── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
              Upload Activity
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
              <Sparkles className="size-2.5" />
              Live Library Metrics
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Daily image upload and publication volume over time
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Time range pills */}
          <div className="inline-flex items-center rounded-xl border border-border bg-muted/60 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setTimeRange('7')}
              className={`rounded-lg px-2.5 py-1 transition ${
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
              className={`rounded-lg px-2.5 py-1 transition ${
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
              className={`rounded-lg px-2.5 py-1 transition ${
                timeRange === '30'
                  ? 'bg-background font-semibold text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              30D
            </button>
          </div>

          {/* View mode toggle: Bars vs Area Curve */}
          <div className="inline-flex items-center rounded-xl border border-border bg-muted/60 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setViewMode('bars')}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 transition ${
                viewMode === 'bars'
                  ? 'bg-background font-semibold text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Bar chart view"
            >
              <BarChart3 className="size-3.5" />
              <span className="hidden sm:inline">Bars</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('area')}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 transition ${
                viewMode === 'area'
                  ? 'bg-background font-semibold text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Smooth trend curve"
            >
              <TrendingUp className="size-3.5" />
              <span className="hidden sm:inline">Trend</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Key Metrics Overview Row ───────────────────────────────── */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Total Uploads */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-3">
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Total Uploads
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
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Daily Average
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
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Peak Volume Day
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
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Period Velocity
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
          <div className="flex items-center justify-between w-full text-muted-foreground">
            <span className="flex items-center gap-1.5 text-xs">
              <Sparkles className="size-3.5 text-primary/70" />
              Hover over any day to inspect exact uploads and breakdown
            </span>
            <span className="text-[11px] text-muted-foreground/70 hidden sm:inline">
              Active upload days: <strong className="text-foreground font-semibold">{activeDaysCount}</strong> / {days.length}
            </span>
          </div>
        )}
      </div>

      {/* ── Chart Canvas ───────────────────────────────────────────── */}
      <div className="relative mt-6">
        {/* Background Y-Axis Reference Gridlines */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-8 pt-2">
          <div className="flex items-center border-b border-dashed border-border/30">
            <span className="text-[10px] font-mono text-muted-foreground/60 w-8 text-right pr-2 select-none">
              {maxCount}
            </span>
            <div className="flex-1" />
          </div>
          <div className="flex items-center border-b border-dashed border-border/30">
            <span className="text-[10px] font-mono text-muted-foreground/60 w-8 text-right pr-2 select-none">
              {Math.round(maxCount / 2)}
            </span>
            <div className="flex-1" />
          </div>
          <div className="flex items-center border-b border-border/60">
            <span className="text-[10px] font-mono text-muted-foreground/60 w-8 text-right pr-2 select-none">
              0
            </span>
            <div className="flex-1" />
          </div>
        </div>

        {/* ── VIEW 1: Bar Chart ─────────────────────────────────────── */}
        {viewMode === 'bars' && (
          <div
            className="relative z-10 flex h-48 items-end gap-1 sm:gap-2 pl-9 pr-1 pt-4 pb-8"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {days.map((item, index) => {
              const heightPercent = maxCount > 0 ? (item.count / maxCount) * 100 : 0
              const isHovered = hoveredIndex === index
              const isPeak = item.count === peakDay.count && peakDay.count > 0

              return (
                <div
                  key={item.date}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onClick={() => setHoveredIndex(index)}
                >
                  {/* Floating count pill on hover */}
                  {isHovered && (
                    <div className="absolute -top-7 z-30 whitespace-nowrap rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-bold text-background shadow-md animate-in fade-in-0 zoom-in-95 pointer-events-none">
                      {item.count}
                    </div>
                  )}

                  {/* Vertical bar */}
                  <div
                    className={`relative w-full rounded-t-md transition-all duration-200 ${
                      isHovered
                        ? 'bg-gradient-to-t from-primary via-primary to-violet-300 shadow-md shadow-primary/40 brightness-110'
                        : isPeak
                        ? 'bg-gradient-to-t from-emerald-500/80 to-emerald-400'
                        : item.isToday
                        ? 'bg-gradient-to-t from-primary/90 to-primary ring-1 ring-primary/50'
                        : item.count > 0
                        ? 'bg-gradient-to-t from-primary/50 to-primary/80 group-hover:from-primary/70 group-hover:to-primary'
                        : 'bg-muted/40 group-hover:bg-muted'
                    }`}
                    style={{
                      height: `${Math.max(heightPercent, 3)}%`,
                    }}
                  >
                    {/* Top highlight bar */}
                    {item.count > 0 && (
                      <div className="absolute inset-x-0 top-0 h-1 rounded-t-md bg-white/30" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* ── VIEW 2: SVG Area Trend Curve ──────────────────────────── */}
        {viewMode === 'area' && (
          <div
            className="relative z-10 h-48 pl-9 pr-1 pt-4 pb-8"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <svg
              className="h-full w-full overflow-visible"
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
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

              {/* Area fill */}
              {areaPath && (
                <path d={areaPath} fill="url(#uploadAreaGradient)" className="transition-all duration-300" />
              )}

              {/* Line path */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="url(#uploadLineGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300 filter drop-shadow-[0_2px_8px_rgba(139,92,246,0.35)]"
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
                    {/* Invisible larger hover hit area */}
                    <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />

                    {/* Outer glowing halo on hover */}
                    {isHovered && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="9"
                        fill="none"
                        stroke="#8b5cf6"
                        strokeWidth="2"
                        className="animate-ping opacity-75"
                      />
                    )}

                    {/* Point dot */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 6 : isPeak ? 4.5 : pt.day.count > 0 ? 3.5 : 2}
                      fill={isPeak ? '#10b981' : isHovered ? '#ffffff' : '#8b5cf6'}
                      stroke={isHovered ? '#8b5cf6' : '#1e1b4b'}
                      strokeWidth={isHovered ? 2.5 : 1.5}
                      className="transition-all duration-150"
                    />
                  </g>
                )
              })}
            </svg>
          </div>
        )}

        {/* ── X-Axis Labels ─────────────────────────────────────────── */}
        <div className="flex justify-between pl-9 pr-1 pt-1 text-[10px] text-muted-foreground select-none">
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
