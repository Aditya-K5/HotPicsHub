import { NextResponse } from 'next/server'
import { getRedis, getRedisHealth, isRedisConfigured } from '@/lib/cache'
import { createPublicClient } from '@/lib/supabase/public'

export const dynamic = 'force-dynamic'

/**
 * GET /api/health
 *
 * System health & telemetry endpoint for uptime monitoring (e.g. BetterStack, Datadog, UptimeRobot).
 *
 * Distinctly identifies:
 *   - 'healthy': Redis cache and Supabase database are both operational.
 *   - 'degraded': Redis is unreachable/failing, but requests are surviving via Supabase fallback.
 *   - 'unhealthy': Primary database is unreachable (service failure).
 */
export async function GET() {
  const startTime = Date.now()

  // 1. Check Primary Database (Supabase)
  let dbStatus: 'connected' | 'error' = 'error'
  let dbLatencyMs = 0
  let dbError: string | null = null

  try {
    const dbStart = Date.now()
    const supabase = createPublicClient()
    const { error } = await supabase
      .from('categories')
      .select('count', { count: 'exact', head: true })

    dbLatencyMs = Date.now() - dbStart
    if (error) {
      dbError = error.message
    } else {
      dbStatus = 'connected'
    }
  } catch (err) {
    dbError = err instanceof Error ? err.message : 'Unknown database error'
  }

  // 2. Check Redis Cache
  let redisStatus: 'connected' | 'unreachable' | 'disabled' = 'disabled'
  let redisLatencyMs = 0
  let redisPingError: string | null = null
  const telemetry = getRedisHealth()

  if (isRedisConfigured()) {
    try {
      const redis = getRedis()
      if (redis) {
        const redisStart = Date.now()
        // 2-second timeout guard on ping
        const pingPromise = redis.ping()
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Redis ping timed out after 2000ms')), 2000)
        )
        const pong = await Promise.race([pingPromise, timeoutPromise])
        redisLatencyMs = Date.now() - redisStart
        if (pong === 'PONG') {
          redisStatus = 'connected'
        }
      }
    } catch (err) {
      redisStatus = 'unreachable'
      redisPingError = err instanceof Error ? err.message : 'Redis ping failed'
    }
  }

  // 3. Compute overall status
  let overallStatus: 'healthy' | 'degraded' | 'unhealthy'
  let httpStatusCode = 200

  if (dbStatus !== 'connected') {
    overallStatus = 'unhealthy'
    httpStatusCode = 503
  } else if (isRedisConfigured() && (redisStatus === 'unreachable' || telemetry.status === 'degraded')) {
    overallStatus = 'degraded'
    httpStatusCode = 200
  } else {
    overallStatus = 'healthy'
    httpStatusCode = 200
  }

  const responseBody = {
    status: overallStatus,
    timestamp: new Date().toISOString(),
    totalDurationMs: Date.now() - startTime,
    database: {
      status: dbStatus,
      latencyMs: dbLatencyMs,
      ...(dbError && { error: dbError }),
    },
    redis: {
      status: redisStatus,
      configured: isRedisConfigured(),
      latencyMs: redisLatencyMs,
      telemetry: {
        consecutiveFailures: telemetry.consecutiveFailures,
        totalFailures: telemetry.totalFailures,
        lastError: telemetry.lastError,
        lastSuccess: telemetry.lastSuccess,
      },
      ...(redisPingError && { error: redisPingError }),
    },
    ...(overallStatus === 'degraded' && {
      warning:
        'Redis cache is degraded or unreachable. Traffic is actively serving from Supabase database fallback.',
    }),
  }

  return NextResponse.json(responseBody, {
    status: httpStatusCode,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
      'X-Health-Status': overallStatus,
    },
  })
}
