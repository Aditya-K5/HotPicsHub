'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Images,
  RefreshCw,
  Tag,
  User,
} from 'lucide-react'
import { AdminMobileNav, AdminSidebar } from '@/components/admin-nav'
import { Button } from '@/components/ui/button'
import type { InstagramBootstrapPayload } from '@/lib/services/instagram-sync'

interface Props {
  initialData: InstagramBootstrapPayload | null
  extensionPath: string
}

export function AdminInstagramSyncPage({ initialData, extensionPath }: Props) {
  const [data, setData] = useState<InstagramBootstrapPayload | null>(initialData)
  const [refreshing, setRefreshing] = useState(false)
  const [copiedPath, setCopiedPath] = useState(false)
  const [testResult, setTestResult] = useState<string | null>(null)

  const handleRefresh = async () => {
    setRefreshing(true)
    setTestResult(null)
    try {
      const res = await fetch('/api/admin/instagram/bootstrap', { credentials: 'include' })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || `HTTP ${res.status}`)
      setData(json)
      setTestResult(
        `Sync API ready: ${json.models?.length ?? 0} models, ${json.celebrities?.length ?? 0} celebrities, ${json.creators?.length ?? 0} creators, ${json.importedKeys?.length ?? 0} synced IG photos.`
      )
    } catch (err: unknown) {
      setTestResult(err instanceof Error ? err.message : 'Failed to test endpoint')
    } finally {
      setRefreshing(false)
    }
  }

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText(extensionPath)
      setCopiedPath(true)
      setTimeout(() => setCopiedPath(false), 2000)
    } catch {
      // Clipboard blocked in non-focused context
    }
  }

  const entityMap = new Map<string, { name: string; href: string }>()
  if (data) {
    for (const m of data.models) entityMap.set(`m:${m.id}`, { name: m.name, href: `/models/${m.slug}` })
    for (const c of data.celebrities) entityMap.set(`c:${c.id}`, { name: c.name, href: `/celebrity/${c.slug}` })
    for (const r of data.creators) entityMap.set(`r:${r.id}`, { name: r.name, href: `/creator/${r.slug}` })
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-background text-foreground">
      <AdminSidebar active="/admin/instagram" />
      <AdminMobileNav active="/admin/instagram" />

      <main className="flex-1 p-5 md:p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-2">
              <Camera className="size-3.5" />
              Chrome Extension MV3
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Instagram Direct Sync</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Import full-resolution Instagram photos directly to this localhost server with automatic model matching, avatar sync, bio sync, categories, and tags.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="shrink-0 gap-2"
          >
            <RefreshCw className={`size-4 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Checking API...' : 'Verify Localhost API'}
          </Button>
        </div>

        {testResult && (
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm">
            <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
            <span>{testResult}</span>
          </div>
        )}

        {/* Status Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Cloudinary Storage</span>
              {data?.cloudinaryConfigured ? (
                <CheckCircle2 className="size-4 text-emerald-500" />
              ) : (
                <AlertCircle className="size-4 text-amber-500" />
              )}
            </div>
            <p className="mt-2 text-lg font-semibold">
              {data?.cloudinaryConfigured ? 'Configured' : 'Missing Env Vars'}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Profiles Ready</span>
              <User className="size-4" />
            </div>
            <p className="mt-2 text-lg font-semibold">
              {(data?.models.length ?? 0) + (data?.celebrities.length ?? 0) + (data?.creators.length ?? 0)}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {data?.models.length ?? 0} models · {data?.celebrities.length ?? 0} celebs · {data?.creators.length ?? 0} creators
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Taxonomy Ready</span>
              <Tag className="size-4" />
            </div>
            <p className="mt-2 text-lg font-semibold">
              {data?.categories.length ?? 0} categories
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {data?.tags.length ?? 0} existing search tags
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Synced IG Photos</span>
              <Images className="size-4" />
            </div>
            <p className="mt-2 text-lg font-semibold">{data?.importedKeys.length ?? 0}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Tracked for duplicate skipping</p>
          </div>
        </div>

        {/* Installation Guide */}
        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <h2 className="text-base font-semibold">Load the Extension in Chrome (3 Steps)</h2>
          <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
            <li>
              Open <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">chrome://extensions</code> in Chrome and turn on{' '}
              <strong className="text-foreground">Developer mode</strong> (top-right toggle).
            </li>
            <li>
              Click <strong className="text-foreground">Load unpacked</strong> and select the extension folder:
              <div className="mt-2 flex items-center gap-2">
                <code className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground overflow-x-auto">
                  {extensionPath}
                </code>
                <Button type="button" variant="outline" size="sm" onClick={handleCopyPath} className="gap-1.5 shrink-0">
                  {copiedPath ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                  {copiedPath ? 'Copied' : 'Copy'}
                </Button>
              </div>
            </li>
            <li>
              Browse any profile, post, carousel, or saved collection on{' '}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                instagram.com
              </a>{' '}
              and click the <strong className="text-foreground">HotPicsHub IG Sync</strong> extension icon to open the Side Panel.
            </li>
          </ol>
        </section>

        {/* Recent Synced Instagram Imports */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Recent Instagram Imports</h2>
            <Link href="/admin/images" className="text-xs text-primary hover:underline flex items-center gap-1">
              Open Image Library <ExternalLink className="size-3" />
            </Link>
          </div>

          {!data || data.recentImports.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              No Instagram photos imported yet. Open Instagram with the extension enabled to start syncing.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {data.recentImports.map((item) => {
                const entity =
                  (item.model_id && entityMap.get(`m:${item.model_id}`)) ||
                  (item.celebrity_id && entityMap.get(`c:${item.celebrity_id}`)) ||
                  (item.content_creator_id && entityMap.get(`r:${item.content_creator_id}`)) ||
                  null
                return (
                  <div
                    key={item.id}
                    className="group rounded-xl border border-border bg-card overflow-hidden flex flex-col"
                  >
                    <Link href={`/photo/${item.id}`} className="relative aspect-[3/4] bg-muted block overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.title || 'Instagram import'}
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-2.5 text-xs space-y-1">
                      <p className="font-medium truncate" title={item.title || item.igKey}>
                        {item.title || item.igKey}
                      </p>
                      {entity ? (
                        <Link href={entity.href} className="block truncate text-primary hover:underline">
                          {entity.name}
                        </Link>
                      ) : (
                        <span className="block text-muted-foreground truncate">Unassigned</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
