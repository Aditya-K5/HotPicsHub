/**
 * HotPicsHub Reputation & Ranking System
 *
 * Awards community reputation points based on content contributions and engagement.
 * Computes progressive tier ranks from Novice Contributor up to Hall of Fame Legend.
 */

export const REPUTATION_WEIGHTS = {
  UPLOAD: 25,             // Points awarded per published photo upload
  LIKE_RECEIVED: 5,       // Points awarded per like received on uploaded photos
  VIEWS_PER_POINT: 50,    // 1 point per 50 views on uploaded photos
  COMMENT_RECEIVED: 3,    // Points awarded when another user comments on your upload
  COMMENT_POSTED: 2,      // Points awarded for posting a constructive comment
} as const

export interface UserRankTierConfig {
  tier: number
  title: string
  minPoints: number
  maxPoints: number | null
  icon: 'award' | 'medal' | 'star' | 'flame' | 'shield' | 'gem' | 'crown'
  badgeColor: string
  textColor: string
  bgColor: string
  borderColor: string
}

export const RANK_TIERS: UserRankTierConfig[] = [
  {
    tier: 1,
    title: 'Novice Contributor',
    minPoints: 0,
    maxPoints: 99,
    icon: 'award',
    badgeColor: 'text-slate-400',
    textColor: 'text-slate-300',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/30',
  },
  {
    tier: 2,
    title: 'Bronze Uploader',
    minPoints: 100,
    maxPoints: 299,
    icon: 'medal',
    badgeColor: 'text-amber-600',
    textColor: 'text-amber-500',
    bgColor: 'bg-amber-600/10',
    borderColor: 'border-amber-600/30',
  },
  {
    tier: 3,
    title: 'Silver Uploader',
    minPoints: 300,
    maxPoints: 999,
    icon: 'star',
    badgeColor: 'text-zinc-300',
    textColor: 'text-zinc-200',
    bgColor: 'bg-zinc-400/10',
    borderColor: 'border-zinc-400/30',
  },
  {
    tier: 4,
    title: 'Gold Creator',
    minPoints: 1000,
    maxPoints: 2499,
    icon: 'flame',
    badgeColor: 'text-yellow-400',
    textColor: 'text-yellow-300',
    bgColor: 'bg-yellow-500/15',
    borderColor: 'border-yellow-500/40',
  },
  {
    tier: 5,
    title: 'Platinum VIP',
    minPoints: 2500,
    maxPoints: 4999,
    icon: 'shield',
    badgeColor: 'text-cyan-400',
    textColor: 'text-cyan-300',
    bgColor: 'bg-cyan-500/15',
    borderColor: 'border-cyan-500/40',
  },
  {
    tier: 6,
    title: 'Diamond Elite',
    minPoints: 5000,
    maxPoints: 9999,
    icon: 'gem',
    badgeColor: 'text-indigo-400',
    textColor: 'text-indigo-300',
    bgColor: 'bg-indigo-500/20',
    borderColor: 'border-indigo-500/45',
  },
  {
    tier: 7,
    title: 'Hall of Fame Legend',
    minPoints: 10000,
    maxPoints: null,
    icon: 'crown',
    badgeColor: 'text-purple-400',
    textColor: 'text-purple-300',
    bgColor: 'bg-gradient-to-r from-purple-500/20 to-amber-500/20',
    borderColor: 'border-purple-500/50',
  },
]

export interface ReputationStatsInput {
  totalUploads: number
  totalViews: number
  totalLikes: number
  commentsGiven?: number
  commentsReceived?: number
}

export interface ReputationBreakdown {
  uploadPoints: number
  likePoints: number
  viewPoints: number
  commentGivenPoints: number
  commentReceivedPoints: number
  totalPoints: number
}

export interface UserRankInfo extends UserRankTierConfig {
  points: number
  nextTierTitle: string | null
  pointsToNext: number
  progressPercent: number
  breakdown: ReputationBreakdown
}

/**
 * Calculate total points breakdown based on community activities.
 */
export function getReputationBreakdown(stats: ReputationStatsInput): ReputationBreakdown {
  const uploads = Math.max(0, stats.totalUploads || 0)
  const views = Math.max(0, stats.totalViews || 0)
  const likes = Math.max(0, stats.totalLikes || 0)
  const commentsGiven = Math.max(0, stats.commentsGiven || 0)
  const commentsReceived = Math.max(0, stats.commentsReceived || 0)

  const uploadPoints = uploads * REPUTATION_WEIGHTS.UPLOAD
  const likePoints = likes * REPUTATION_WEIGHTS.LIKE_RECEIVED
  const viewPoints = Math.floor(views / REPUTATION_WEIGHTS.VIEWS_PER_POINT)
  const commentReceivedPoints = commentsReceived * REPUTATION_WEIGHTS.COMMENT_RECEIVED
  const commentGivenPoints = commentsGiven * REPUTATION_WEIGHTS.COMMENT_POSTED

  const totalPoints = uploadPoints + likePoints + viewPoints + commentReceivedPoints + commentGivenPoints

  return {
    uploadPoints,
    likePoints,
    viewPoints,
    commentGivenPoints,
    commentReceivedPoints,
    totalPoints,
  }
}

/**
 * Calculate total reputation points.
 */
export function calculatePoints(stats: ReputationStatsInput): number {
  return getReputationBreakdown(stats).totalPoints
}

/**
 * Get comprehensive ranking information for a given points score or stats.
 */
export function getUserRank(input: number | ReputationStatsInput): UserRankInfo {
  let stats: ReputationStatsInput
  let points: number

  if (typeof input === 'number') {
    points = Math.max(0, Math.floor(input || 0))
    stats = { totalUploads: 0, totalViews: 0, totalLikes: 0 }
  } else {
    stats = input
    points = calculatePoints(stats)
  }

  const breakdown = getReputationBreakdown(stats)

  // Find the highest qualifying tier
  let activeTier = RANK_TIERS[0]
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (points >= RANK_TIERS[i].minPoints) {
      activeTier = RANK_TIERS[i]
      break
    }
  }

  const nextTier = RANK_TIERS.find((t) => t.tier === activeTier.tier + 1) || null

  let pointsToNext = 0
  let progressPercent = 100

  if (nextTier) {
    const tierRange = nextTier.minPoints - activeTier.minPoints
    const pointsInTier = points - activeTier.minPoints
    pointsToNext = Math.max(0, nextTier.minPoints - points)
    progressPercent = tierRange > 0 ? Math.min(100, Math.max(0, Math.round((pointsInTier / tierRange) * 100))) : 100
  }

  return {
    ...activeTier,
    points,
    nextTierTitle: nextTier ? nextTier.title : null,
    pointsToNext,
    progressPercent,
    breakdown,
  }
}

/**
 * Format points count nicely (e.g. 1,450 pts).
 */
export function formatPoints(points: number): string {
  return `${(points || 0).toLocaleString()} pts`
}
