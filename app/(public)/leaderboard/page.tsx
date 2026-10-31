import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { getCategoryList } from '@/lib/data/public-gallery'
import { ExploreApp } from '@/components/explore-app'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { UserRankBadge } from '@/components/user-rank-badge'
import { getLeaderboard, type LeaderboardUser } from '@/lib/actions/profile-actions'
import { formatPoints, REPUTATION_WEIGHTS } from '@/lib/reputation'
import {
  Trophy,
  Crown,
  Medal,
  Flame,
  Heart,
  Eye,
  MessageSquare,
  Upload,
  ArrowRight,
  HelpCircle,
  MessageSquarePlus,
} from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 1800 // Cache for 30 minutes

export const metadata: Metadata = {
  title: 'Top Uploaders & Contributor Leaderboard | HotPicsHub',
  description:
    'Discover top photo uploaders and community contributors on HotPicsHub. Climb reputation tiers through verified photo uploads, viewer likes, and community discussions.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/leaderboard',
  },
  openGraph: {
    title: 'Top Uploaders & Contributor Leaderboard | HotPicsHub',
    description:
      'Discover top photo uploaders and community contributors on HotPicsHub. Climb reputation tiers through verified photo uploads, viewer likes, and community discussions.',
    type: 'website',
    url: 'https://www.hotpicshub.online/leaderboard',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HotPicsHub Contributor Leaderboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Uploaders & Contributor Leaderboard | HotPicsHub',
    description:
      'Discover top photo uploaders and community contributors on HotPicsHub.',
    images: ['/og-image.png'],
  },
}

export default async function LeaderboardPage() {
  const supabase = await createClient()

  const [{ data: userResp }, categories, { users: leaderboardUsers = [] }] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryList(),
    getLeaderboard(50),
  ])

  const currentUser = userResp?.user
  const isAdmin = isUserAdmin(currentUser)

  const top3 = leaderboardUsers.slice(0, 3)

  // Top 3 arranged in visual hierarchy: [2nd, 1st, 3rd]
  const podium = [
    top3[1] ? { user: top3[1], place: 2, label: '2nd place' } : null,
    top3[0] ? { user: top3[0], place: 1, label: '1st place' } : null,
    top3[2] ? { user: top3[2], place: 3, label: '3rd place' } : null,
  ].filter(Boolean) as { user: LeaderboardUser; place: number; label: string }[]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.hotpicshub.online/leaderboard#webpage',
        url: 'https://www.hotpicshub.online/leaderboard',
        name: 'Top Uploaders & Contributor Leaderboard | HotPicsHub',
        description:
          'Discover top adult photo uploaders, prestige tiers, and community rankings on HotPicsHub.',
        breadcrumb: {
          '@id': 'https://www.hotpicshub.online/leaderboard#breadcrumb',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.hotpicshub.online/leaderboard#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.hotpicshub.online/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Leaderboard',
            item: 'https://www.hotpicshub.online/leaderboard',
          },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExploreApp
        initialCategories={categories || []}
        isLoggedIn={!!currentUser}
        isAdmin={isAdmin}
      >
        <main className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
          <Breadcrumbs
            items={[{ name: 'Home', href: '/' }, { name: 'Leaderboard' }]}
            className="mb-6"
          />

          {/* Editorial Header Section */}
          <section className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm mb-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl space-y-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
                  Community leaderboard
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Top contributors ranked by uploads, views, likes, and community discussions.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/upload"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                >
                  <Upload className="size-4" />
                  <span>Upload and earn points</span>
                </Link>
              </div>
            </div>

            {/* Reputation Formula Bar */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center gap-2 mb-3 text-xs font-medium text-muted-foreground">
                <HelpCircle className="size-3.5 text-muted-foreground" />
                <span>How points are earned</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
                <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-muted-foreground">
                  <Upload className="size-3.5 text-foreground shrink-0" />
                  <span><strong className="font-semibold text-foreground">+{REPUTATION_WEIGHTS.UPLOAD}</strong> per upload</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-muted-foreground">
                  <Heart className="size-3.5 text-foreground shrink-0" />
                  <span><strong className="font-semibold text-foreground">+{REPUTATION_WEIGHTS.LIKE_RECEIVED}</strong> per like</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-muted-foreground">
                  <Eye className="size-3.5 text-foreground shrink-0" />
                  <span><strong className="font-semibold text-foreground">+1</strong> per {REPUTATION_WEIGHTS.VIEWS_PER_POINT} views</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-muted-foreground">
                  <MessageSquare className="size-3.5 text-foreground shrink-0" />
                  <span><strong className="font-semibold text-foreground">+{REPUTATION_WEIGHTS.COMMENT_RECEIVED}</strong> per comment rx</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-muted-foreground col-span-2 sm:col-span-1">
                  <MessageSquarePlus className="size-3.5 text-foreground shrink-0" />
                  <span><strong className="font-semibold text-foreground">+{REPUTATION_WEIGHTS.COMMENT_POSTED}</strong> per comment posted</span>
                </div>
              </div>
            </div>
          </section>

          {/* Empty State */}
          {leaderboardUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <div className="grid size-12 place-items-center rounded-xl bg-muted text-muted-foreground mb-4">
                <Trophy className="size-6" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">No ranked contributors yet</h2>
              <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                Be the first community member to publish verified photo sets and take the top spot on the leaderboard.
              </p>
              <Link
                href="/upload"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
              >
                <Upload className="size-3.5" />
                <span>Upload first image</span>
              </Link>
            </div>
          ) : (
            <>
              {/* Top 3 Spotlight */}
              {top3.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Trophy className="size-4 text-amber-500" />
                      <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
                        Top contributors
                      </h2>
                    </div>
                    <span className="text-xs text-muted-foreground">Ranked by total points</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                    {podium.map(({ user, place, label }) => {
                      const isFirst = place === 1

                      const rankAccent = isFirst
                        ? 'border-amber-500/40 bg-card ring-1 ring-amber-500/20'
                        : 'border-border bg-card'

                      const medalIcon = isFirst ? (
                        <Crown className="size-4 text-amber-400" />
                      ) : (
                        <Medal className="size-4 text-muted-foreground" />
                      )

                      return (
                        <div
                          key={user.id}
                          className={`rounded-2xl border ${rankAccent} p-5 flex flex-col justify-between transition-colors shadow-sm`}
                        >
                          <div>
                            {/* Card Header with Rank Pill */}
                            <div className="flex items-center justify-between gap-2 mb-4">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">
                                {medalIcon}
                                <span>{label}</span>
                              </span>
                              <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500 tabular-nums">
                                <Flame className="size-3.5" />
                                <span>{formatPoints(user.points)} pts</span>
                              </div>
                            </div>

                            {/* Contributor Profile */}
                            <div className="flex items-center gap-3 mb-3">
                              <Link
                                href={`/user/${user.id}`}
                                className="relative grid size-12 place-items-center overflow-hidden rounded-full bg-muted text-foreground font-bold shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {user.avatar_url ? (
                                  <img
                                    src={user.avatar_url}
                                    alt={user.name}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <span className="text-base">{user.name.charAt(0).toUpperCase()}</span>
                                )}
                              </Link>

                              <div className="min-w-0">
                                <Link
                                  href={`/user/${user.id}`}
                                  className="font-semibold text-foreground text-sm hover:underline block truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  {user.name}
                                </Link>
                                <div className="mt-1">
                                  <UserRankBadge
                                    tier={user.rank.tier}
                                    title={user.rank.title}
                                    points={user.points}
                                    size="xs"
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Bio */}
                            {user.bio && (
                              <p className="text-xs text-muted-foreground line-clamp-2 mb-4">
                                {user.bio}
                              </p>
                            )}
                          </div>

                          <div>
                            {/* Metrics Strip */}
                            <div className="grid grid-cols-3 gap-2 rounded-xl border border-border bg-muted/30 p-2.5 text-center text-xs mb-3">
                              <div>
                                <span className="text-[11px] text-muted-foreground block">Uploads</span>
                                <span className="font-semibold text-foreground tabular-nums">
                                  {user.totalUploads.toLocaleString()}
                                </span>
                              </div>
                              <div className="border-x border-border">
                                <span className="text-[11px] text-muted-foreground block">Likes</span>
                                <span className="font-semibold text-foreground tabular-nums">
                                  {user.totalLikes.toLocaleString()}
                                </span>
                              </div>
                              <div>
                                <span className="text-[11px] text-muted-foreground block">Views</span>
                                <span className="font-semibold text-foreground tabular-nums">
                                  {user.totalViews.toLocaleString()}
                                </span>
                              </div>
                            </div>

                            {/* Profile Link */}
                            <Link
                              href={`/user/${user.id}`}
                              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-border py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                            >
                              <span>View profile</span>
                              <ArrowRight className="size-3" />
                            </Link>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </section>
              )}

              {/* Master Standings Table */}
              <section className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="size-4 text-muted-foreground" />
                    <h3 className="font-semibold text-foreground text-sm sm:text-base">
                      All standings
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Top {leaderboardUsers.length} members
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
                        <th className="py-3 px-4 w-14 text-center">Rank</th>
                        <th className="py-3 px-4">Contributor</th>
                        <th className="py-3 px-4">Prestige tier</th>
                        <th className="py-3 px-4 text-center">Uploads</th>
                        <th className="py-3 px-4 text-center">Likes</th>
                        <th className="py-3 px-4 text-center">Views</th>
                        <th className="py-3 px-4 text-center">Comments</th>
                        <th className="py-3 px-4 text-right">Reputation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {leaderboardUsers.map((u) => {
                        const isTop1 = u.rankNumber === 1
                        const isTop2 = u.rankNumber === 2
                        const isTop3 = u.rankNumber === 3

                        const rankBadgeColor = isTop1
                          ? 'bg-amber-500/15 text-amber-500 font-bold border border-amber-500/30'
                          : isTop2
                          ? 'bg-muted text-foreground font-semibold border border-border'
                          : isTop3
                          ? 'bg-muted text-foreground font-semibold border border-border'
                          : 'text-muted-foreground font-medium'

                        return (
                          <tr
                            key={u.id}
                            className="transition-colors hover:bg-muted/20"
                          >
                            {/* Rank */}
                            <td className="py-3 px-4 text-center">
                              <span
                                className={`inline-grid size-6 place-items-center rounded-md text-xs tabular-nums ${rankBadgeColor}`}
                              >
                                {u.rankNumber}
                              </span>
                            </td>

                            {/* Contributor */}
                            <td className="py-3 px-4">
                              <Link
                                href={`/user/${u.id}`}
                                className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
                              >
                                <div className="grid size-8 place-items-center rounded-full bg-muted text-foreground text-xs font-semibold shrink-0 overflow-hidden border border-border">
                                  {u.avatar_url ? (
                                    <img
                                      src={u.avatar_url}
                                      alt={u.name}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <span>{u.name.charAt(0).toUpperCase()}</span>
                                  )}
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="font-medium text-foreground group-hover:underline truncate max-w-[160px] sm:max-w-[220px]">
                                    {u.name}
                                  </span>
                                  {u.bio ? (
                                    <span className="text-[11px] text-muted-foreground truncate max-w-[160px] sm:max-w-[220px]">
                                      {u.bio}
                                    </span>
                                  ) : (
                                    <span className="text-[11px] text-muted-foreground/70 capitalize">
                                      {u.role || 'Member'}
                                    </span>
                                  )}
                                </div>
                              </Link>
                            </td>

                            {/* Prestige Tier */}
                            <td className="py-3 px-4 whitespace-nowrap">
                              <UserRankBadge
                                tier={u.rank.tier}
                                title={u.rank.title}
                                points={u.points}
                                size="sm"
                              />
                            </td>

                            {/* Uploads */}
                            <td className="py-3 px-4 text-center font-medium text-foreground tabular-nums">
                              {u.totalUploads.toLocaleString()}
                            </td>

                            {/* Likes */}
                            <td className="py-3 px-4 text-center font-medium text-foreground tabular-nums">
                              <span className="inline-flex items-center gap-1">
                                <Heart className="size-3 text-muted-foreground shrink-0" />
                                <span>{u.totalLikes.toLocaleString()}</span>
                              </span>
                            </td>

                            {/* Views */}
                            <td className="py-3 px-4 text-center text-muted-foreground tabular-nums">
                              {u.totalViews.toLocaleString()}
                            </td>

                            {/* Comments */}
                            <td className="py-3 px-4 text-center text-muted-foreground tabular-nums">
                              {u.totalComments.toLocaleString()}
                            </td>

                            {/* Reputation */}
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-500 tabular-nums">
                                <Flame className="size-3.5 text-amber-500" />
                                <span>{formatPoints(u.points)}</span>
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </main>
      </ExploreApp>
    </>
  )
}
