import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { getCategoryList } from '@/lib/data/public-gallery'
import { isUserAdmin } from '@/lib/auth-admin'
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
  Sparkles,
  ArrowRight,
  HelpCircle,
} from 'lucide-react'
import type { Metadata } from 'next'

export const revalidate = 1800 // Cache for 30 minutes

export const metadata: Metadata = {
  title: 'Top Uploaders & Contributor Leaderboard | HotPicsHub',
  description:
    'Discover the top photo uploaders and community contributors on HotPicsHub. Climb the reputation ranks through uploads, likes, and community engagement.',
  alternates: {
    canonical: 'https://www.hotpicshub.online/leaderboard',
  },
  openGraph: {
    title: 'Top Uploaders & Contributor Leaderboard | HotPicsHub',
    description:
      'Discover the top photo uploaders and community contributors on HotPicsHub. Climb the reputation ranks through uploads, likes, and community engagement.',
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
      'Discover the top photo uploaders and community contributors on HotPicsHub.',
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
  const remainingUsers = leaderboardUsers.slice(3)

  // Re-arrange top 3 for classic visual podium: [2nd, 1st, 3rd]
  const podium = [
    top3[1] ? { user: top3[1], place: 2 } : null,
    top3[0] ? { user: top3[0], place: 1 } : null,
    top3[2] ? { user: top3[2], place: 3 } : null,
  ].filter(Boolean) as { user: LeaderboardUser; place: number }[]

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
        <main className="mx-auto max-w-[1400px] px-4 py-6 md:px-8 md:py-10">
          <Breadcrumbs
            items={[{ name: 'Home', href: '/' }, { name: 'Leaderboard' }]}
            className="mb-6"
          />

          {/* Hero Header */}
          <div className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-card via-card/80 to-background/90 md:from-card/80 md:via-card/40 md:to-background/90 p-6 md:p-10 md:backdrop-blur-xl shadow-2xl">
            {/* Background Glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 size-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 right-10 size-80 rounded-full bg-red-500/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  <Trophy className="size-3.5 text-amber-400" />
                  <span>Contributor Hall of Fame</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">
                  Community Leaderboard
                </h1>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Top community members ranked by reputation points earned through photo uploads,
                  viewer likes, impressions, and discussions. Climb the 7 prestige tiers to become a Legend.
                </p>
              </div>

              {/* Upload CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/upload"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 hover:from-red-500 hover:to-amber-500 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Upload className="size-4" />
                  <span>Upload & Earn Points</span>
                </Link>
              </div>
            </div>

            {/* Reputation Points Formula Strip */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <HelpCircle className="size-3.5 text-amber-400" />
                <span>How Points Are Earned</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
                <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-background/50 px-3 py-2">
                  <Upload className="size-3.5 text-blue-400 shrink-0" />
                  <span><strong className="text-foreground">+{REPUTATION_WEIGHTS.UPLOAD}</strong> per Upload</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-background/50 px-3 py-2">
                  <Heart className="size-3.5 text-red-400 shrink-0" />
                  <span><strong className="text-foreground">+{REPUTATION_WEIGHTS.LIKE_RECEIVED}</strong> per Like</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-background/50 px-3 py-2">
                  <Eye className="size-3.5 text-emerald-400 shrink-0" />
                  <span><strong className="text-foreground">+1</strong> per {REPUTATION_WEIGHTS.VIEWS_PER_POINT} Views</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-background/50 px-3 py-2">
                  <MessageSquare className="size-3.5 text-amber-400 shrink-0" />
                  <span><strong className="text-foreground">+{REPUTATION_WEIGHTS.COMMENT_RECEIVED}</strong> per Comment Rx</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-white/5 bg-background/50 px-3 py-2 col-span-2 sm:col-span-1">
                  <Sparkles className="size-3.5 text-purple-400 shrink-0" />
                  <span><strong className="text-foreground">+{REPUTATION_WEIGHTS.COMMENT_POSTED}</strong> per Comment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {leaderboardUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-card/40 p-12 text-center backdrop-blur-md">
              <div className="grid size-16 place-items-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4">
                <Trophy className="size-8" />
              </div>
              <h2 className="text-xl font-bold text-foreground">No Ranked Contributors Yet</h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Be the very first community member to upload high-quality photo sets and claim the top spot on the leaderboard!
              </p>
              <Link
                href="/upload"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition"
              >
                <Upload className="size-4" />
                <span>Upload First Image</span>
              </Link>
            </div>
          ) : (
            <>
              {/* Podium Showcase (Top 3) */}
              {top3.length > 0 && (
                <div className="mb-12">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="size-4 text-amber-400" />
                    <h2 className="text-lg md:text-xl font-bold tracking-tight text-foreground">
                      Top Contributors
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-end">
                    {podium.map(({ user, place }) => {
                      const isFirst = place === 1
                      const isSecond = place === 2
                      const isThird = place === 3

                      const borderColor = isFirst
                        ? 'border-amber-400/60 shadow-amber-500/15'
                        : isSecond
                        ? 'border-slate-300/40 shadow-slate-400/10'
                        : 'border-amber-700/50 shadow-amber-700/10'

                      const bgGradient = isFirst
                        ? 'bg-gradient-to-b from-amber-500/15 via-card/90 to-card/70'
                        : isSecond
                        ? 'bg-gradient-to-b from-slate-400/10 via-card/90 to-card/70'
                        : 'bg-gradient-to-b from-amber-700/10 via-card/90 to-card/70'

                      const medalIcon = isFirst ? (
                        <Crown className="size-5 text-amber-300" />
                      ) : isSecond ? (
                        <Medal className="size-5 text-slate-300" />
                      ) : (
                        <Medal className="size-5 text-amber-600" />
                      )

                      const placeBadge = isFirst
                        ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 shadow-amber-500/40'
                        : isSecond
                        ? 'bg-gradient-to-r from-slate-200 to-slate-400 text-slate-950 shadow-slate-400/40'
                        : 'bg-gradient-to-r from-amber-600 to-amber-800 text-white shadow-amber-700/40'

                      const ringColor = isFirst
                        ? 'ring-amber-400/80 shadow-lg shadow-amber-500/30'
                        : isSecond
                        ? 'ring-slate-300/80 shadow-md shadow-slate-400/20'
                        : 'ring-amber-700/80 shadow-md shadow-amber-700/20'

                      return (
                        <div
                          key={user.id}
                          className={`relative rounded-3xl border ${borderColor} ${bgGradient} p-6 shadow-xl md:backdrop-blur-xl [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-300 [@media(hover:hover)]:hover:scale-[1.01] flex flex-col items-center text-center ${
                            isFirst ? 'md:-translate-y-4 md:py-8' : ''
                          }`}
                          style={{ contain: 'paint layout' }}
                        >
                          {/* Place Badge */}
                          <div
                            className={`absolute -top-3.5 flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black uppercase tracking-wider shadow-md ${placeBadge}`}
                          >
                            {medalIcon}
                            <span>#{place} Place</span>
                          </div>

                          {/* Avatar */}
                          <Link
                            href={`/user/${user.id}`}
                            className="group/avatar relative mt-4 block focus:outline-none"
                          >
                            <div
                              className={`relative grid size-20 place-items-center overflow-hidden rounded-full ring-4 ${ringColor} bg-muted text-foreground text-2xl font-black transition-transform duration-200 group-hover/avatar:scale-105`}
                            >
                              {user.avatar_url ? (
                                <img
                                  src={user.avatar_url}
                                  alt={user.name}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <span>{user.name.charAt(0).toUpperCase()}</span>
                              )}
                            </div>
                          </Link>

                          {/* User Info */}
                          <Link
                            href={`/user/${user.id}`}
                            className="mt-4 font-bold text-foreground text-lg hover:text-red-400 transition flex items-center gap-1.5"
                          >
                            <span className="truncate max-w-[220px]">{user.name}</span>
                          </Link>

                          {/* Rank Badge */}
                          <div className="mt-2">
                            <UserRankBadge
                              tier={user.rank.tier}
                              title={user.rank.title}
                              points={user.points}
                              size="md"
                            />
                          </div>

                          {/* Bio Snippet */}
                          {user.bio && (
                            <p className="mt-2 text-xs text-muted-foreground line-clamp-2 px-2">
                              {user.bio}
                            </p>
                          )}

                          {/* Metrics Grid */}
                          <div className="mt-5 w-full grid grid-cols-3 gap-2 rounded-2xl border border-white/5 bg-background/60 p-3 text-xs">
                            <div className="flex flex-col items-center">
                              <span className="text-muted-foreground flex items-center gap-1">
                                <Upload className="size-3" />
                                <span>Uploads</span>
                              </span>
                              <span className="mt-1 font-bold text-foreground">
                                {user.totalUploads.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex flex-col items-center border-x border-white/10">
                              <span className="text-muted-foreground flex items-center gap-1">
                                <Heart className="size-3 text-red-400" />
                                <span>Likes</span>
                              </span>
                              <span className="mt-1 font-bold text-foreground">
                                {user.totalLikes.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex flex-col items-center">
                              <span className="text-muted-foreground flex items-center gap-1">
                                <Eye className="size-3 text-blue-400" />
                                <span>Views</span>
                              </span>
                              <span className="mt-1 font-bold text-foreground">
                                {user.totalViews.toLocaleString()}
                              </span>
                            </div>
                          </div>

                          {/* Total Points Highlight */}
                          <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 text-amber-300">
                            <Flame className="size-4 text-amber-400" />
                            <span className="text-sm font-extrabold tabular-nums">
                              {formatPoints(user.points)}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400/80">
                              Rep
                            </span>
                          </div>

                          {/* View Profile Link */}
                          <Link
                            href={`/user/${user.id}`}
                            className="mt-4 text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1 group"
                          >
                            <span>View Contributor Profile</span>
                            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Full Leaderboard Table */}
              <div
                className="rounded-3xl border border-white/10 bg-card md:bg-card/60 md:backdrop-blur-xl overflow-hidden shadow-2xl"
                style={{ contain: 'paint layout' }}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <Trophy className="size-4 text-amber-400" />
                    <h3 className="font-bold text-foreground text-base md:text-lg">
                      Community Standings
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Showing top {leaderboardUsers.length} members
                  </span>
                </div>

                {/* Desktop & Tablet Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/5 bg-background/40 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        <th className="py-3.5 px-4 md:px-6 w-16 text-center">Rank</th>
                        <th className="py-3.5 px-4 md:px-6">Contributor</th>
                        <th className="py-3.5 px-4 md:px-6">Prestige Tier</th>
                        <th className="py-3.5 px-4 md:px-6 text-center">Uploads</th>
                        <th className="py-3.5 px-4 md:px-6 text-center">Likes</th>
                        <th className="py-3.5 px-4 md:px-6 text-center">Views</th>
                        <th className="py-3.5 px-4 md:px-6 text-center">Comments</th>
                        <th className="py-3.5 px-4 md:px-6 text-right">Reputation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {leaderboardUsers.map((u) => {
                        const isTop1 = u.rankNumber === 1
                        const isTop2 = u.rankNumber === 2
                        const isTop3 = u.rankNumber === 3

                        const rankBadgeColor = isTop1
                          ? 'bg-amber-400 text-slate-950 font-black'
                          : isTop2
                          ? 'bg-slate-300 text-slate-950 font-black'
                          : isTop3
                          ? 'bg-amber-700 text-white font-black'
                          : 'bg-muted text-muted-foreground font-semibold'

                        return (
                          <tr
                            key={u.id}
                            className="group transition-colors hover:bg-white/[0.03]"
                          >
                            {/* Rank Number */}
                            <td className="py-4 px-4 md:px-6 text-center">
                              <span
                                className={`inline-grid size-7 place-items-center rounded-full text-xs ${rankBadgeColor}`}
                              >
                                {u.rankNumber}
                              </span>
                            </td>

                            {/* Contributor */}
                            <td className="py-4 px-4 md:px-6">
                              <Link
                                href={`/user/${u.id}`}
                                className="flex items-center gap-3 group/user"
                              >
                                <div className="grid size-10 place-items-center rounded-full bg-muted text-foreground font-bold shrink-0 overflow-hidden ring-1 ring-white/10 group-hover/user:ring-white/30 transition">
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
                                  <span className="font-semibold text-foreground group-hover/user:text-red-400 transition truncate max-w-[180px] md:max-w-[240px]">
                                    {u.name}
                                  </span>
                                  {u.bio ? (
                                    <span className="text-xs text-muted-foreground truncate max-w-[180px] md:max-w-[240px]">
                                      {u.bio}
                                    </span>
                                  ) : (
                                    <span className="text-[11px] text-muted-foreground/60 capitalize">
                                      {u.role || 'Member'}
                                    </span>
                                  )}
                                </div>
                              </Link>
                            </td>

                            {/* Prestige Tier */}
                            <td className="py-4 px-4 md:px-6 whitespace-nowrap">
                              <UserRankBadge
                                tier={u.rank.tier}
                                title={u.rank.title}
                                points={u.points}
                                size="sm"
                              />
                            </td>

                            {/* Uploads */}
                            <td className="py-4 px-4 md:px-6 text-center font-semibold text-foreground tabular-nums">
                              {u.totalUploads.toLocaleString()}
                            </td>

                            {/* Likes */}
                            <td className="py-4 px-4 md:px-6 text-center font-semibold text-foreground tabular-nums">
                              <span className="inline-flex items-center gap-1">
                                <Heart className="size-3 text-red-400 shrink-0" />
                                <span>{u.totalLikes.toLocaleString()}</span>
                              </span>
                            </td>

                            {/* Views */}
                            <td className="py-4 px-4 md:px-6 text-center text-muted-foreground tabular-nums">
                              {u.totalViews.toLocaleString()}
                            </td>

                            {/* Comments */}
                            <td className="py-4 px-4 md:px-6 text-center text-muted-foreground tabular-nums">
                              {u.totalComments.toLocaleString()}
                            </td>

                            {/* Total Points */}
                            <td className="py-4 px-4 md:px-6 text-right whitespace-nowrap">
                              <span className="inline-flex items-center gap-1 font-extrabold text-amber-400 tabular-nums">
                                <Flame className="size-3.5 text-amber-400" />
                                <span>{formatPoints(u.points)}</span>
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </ExploreApp>
    </>
  )
}
