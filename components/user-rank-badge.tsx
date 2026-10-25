'use client'

import React from 'react'
import { Award, Medal, Star, Flame, Shield, Gem, Crown } from 'lucide-react'
import { RANK_TIERS, getUserRank, formatPoints } from '@/lib/reputation'

interface UserRankBadgeProps {
  tier?: number
  title?: string | null
  points?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
  showPoints?: boolean
  className?: string
}

export function UserRankBadge({
  tier,
  title,
  points,
  size = 'sm',
  showPoints = false,
  className = '',
}: UserRankBadgeProps) {
  // If points are provided without a tier, derive tier configuration
  let config = RANK_TIERS[0]
  if (typeof points === 'number' && points >= 0) {
    const calculated = getUserRank(points)
    config = calculated
  } else if (tier && tier >= 1 && tier <= 7) {
    config = RANK_TIERS[tier - 1] || RANK_TIERS[0]
  }

  const displayTitle = title || config.title

  // Icon selector based on tier config icon name
  const renderIcon = () => {
    const iconClass = size === 'xs' ? 'size-2.5' : size === 'sm' ? 'size-3' : size === 'md' ? 'size-3.5' : 'size-4'
    switch (config.icon) {
      case 'medal':
        return <Medal className={iconClass} />
      case 'star':
        return <Star className={iconClass} />
      case 'flame':
        return <Flame className={iconClass} />
      case 'shield':
        return <Shield className={iconClass} />
      case 'gem':
        return <Gem className={iconClass} />
      case 'crown':
        return <Crown className={iconClass} />
      case 'award':
      default:
        return <Award className={iconClass} />
    }
  }

  // Size styling classes
  const sizeClasses = {
    xs: 'text-[9px] px-1.5 py-0.5 gap-1',
    sm: 'text-[10px] px-2 py-0.5 gap-1.5 font-semibold',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-semibold',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-bold',
  }[size]

  return (
    <span
      className={`inline-flex items-center rounded-full border md:backdrop-blur-md transition-all select-none shadow-xs ${config.bgColor} ${config.borderColor} ${config.textColor} ${sizeClasses} ${className}`}
      title={`${displayTitle}${typeof points === 'number' ? ` (${formatPoints(points)})` : ''}`}
    >
      <span className={`${config.badgeColor} shrink-0`}>
        {renderIcon()}
      </span>
      <span className="truncate tracking-tight">{displayTitle}</span>
      {showPoints && typeof points === 'number' && (
        <span className="ml-1 opacity-75 tabular-nums text-[90%] border-l border-current/20 pl-1">
          {formatPoints(points)}
        </span>
      )}
    </span>
  )
}
