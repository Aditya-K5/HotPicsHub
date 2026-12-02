'use client'

import { useState, useRef, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Upload,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  Trash2,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Edit3,
  Loader2,
  Folder,
  Image as ImageIcon,
  Bookmark,
  Activity,
  Compass,
  LogOut,
  Camera,
  Check,
  X,
  Pencil,
  FolderHeart,
  Globe,
  Link2,
  Lock,
  UserPlus,
  UserCheck,
  Users,
} from 'lucide-react'
import { logout } from '@/lib/actions/auth-actions'
import { UNIQUE_AVATAR_STYLES, SUPPORTED_DICEBEAR_STYLES } from '@/lib/data/avatar-styles'
import { Button, buttonVariants } from '@/components/ui/button'
import { toast } from 'sonner'
import { toggleReaction, toggleFavorite } from '@/lib/actions/image-actions'
import { UserRankBadge } from '@/components/user-rank-badge'
import { UserEditImageModal } from '@/components/user-edit-image-modal'

import {
  deleteUserImage,
  updateUserProfile,
  type UserProfileData,
  type UserUploadItem,
  type UserActivityItem,
} from '@/lib/actions/profile-actions'
import type { CollectionSummary } from '@/lib/data/collection-queries'
import { toggleFollowUser } from '@/lib/actions/collection-actions'

interface ProfileViewProps {
  profile: UserProfileData
  initialUploads: UserUploadItem[]
  initialLikedImages?: UserActivityItem[]
  initialSavedImages?: UserActivityItem[]
  initialCollections?: CollectionSummary[]
  initialFollowerCount?: number
  initialIsFollowing?: boolean
  isViewerLoggedIn?: boolean
  initialTab?: 'uploads' | 'collections' | 'activity' | 'settings'
  initialSubTab?: 'liked' | 'saved'
  categories?: Array<{ id: string; name: string; slug?: string }>
}

export function ProfileView({
  profile,
  initialUploads,
  initialLikedImages = [],
  initialSavedImages = [],
  initialCollections = [],
  initialFollowerCount = 0,
  initialIsFollowing = false,
  isViewerLoggedIn = false,
  initialTab = 'uploads',
  initialSubTab = 'liked',
  categories = [],
}: ProfileViewProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'uploads' | 'collections' | 'activity' | 'settings'>(initialTab)
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
  const [followerCount, setFollowerCount] = useState(initialFollowerCount)
  const [followLoading, setFollowLoading] = useState(false)
  const [activitySubTab, setActivitySubTab] = useState<'liked' | 'saved'>(initialSubTab)
  const [uploads, setUploads] = useState<UserUploadItem[]>(initialUploads)
  const [likedImages, setLikedImages] = useState<UserActivityItem[]>(initialLikedImages)
  const [savedImages, setSavedImages] = useState<UserActivityItem[]>(initialSavedImages)
  const [actionInProgressId, setActionInProgressId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [editingImage, setEditingImage] = useState<UserUploadItem | null>(null)

  // Settings form state
  const [name, setName] = useState(profile.name || '')
  const [bio, setBio] = useState(profile.bio || '')
  const [savingSettings, setSavingSettings] = useState(false)

  // Profile Avatar state
  const [currentAvatarUrl, setCurrentAvatarUrl] = useState<string | null>(profile.avatar_url || null)
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false)
  const [stagedAvatarPreview, setStagedAvatarPreview] = useState<string | null>(profile.avatar_url || null)
  const [stagedAvatarFile, setStagedAvatarFile] = useState<File | null>(null)
  const [stagedStyleUrl, setStagedStyleUrl] = useState<string | null>(null)
  const [stagedRemoveAvatar, setStagedRemoveAvatar] = useState(false)
  const [selectedStyleFilter, setSelectedStyleFilter] = useState<string>('all')
  const [savingAvatar, setSavingAvatar] = useState(false)
  const modalFileInputRef = useRef<HTMLInputElement>(null)

  const displayedAvatarStyles = useMemo(() => {
    if (selectedStyleFilter === 'all') return UNIQUE_AVATAR_STYLES
    return UNIQUE_AVATAR_STYLES.filter((s) => s.style === selectedStyleFilter)
  }, [selectedStyleFilter])

  const isOwner = profile.isOwner

  const openAvatarModal = () => {
    if (!profile.isOwner) return
    setStagedAvatarPreview(currentAvatarUrl)
    setStagedAvatarFile(null)
    setStagedStyleUrl(null)
    setStagedRemoveAvatar(false)
    setIsAvatarModalOpen(true)
  }

  const closeAvatarModal = () => {
    if (savingAvatar) return
    setIsAvatarModalOpen(false)
    setStagedAvatarFile(null)
    setStagedStyleUrl(null)
    setStagedRemoveAvatar(false)
    setStagedAvatarPreview(currentAvatarUrl)
    if (modalFileInputRef.current) modalFileInputRef.current.value = ''
  }

  // Handle ESC key to close modal & lock background scroll
  useEffect(() => {
    if (!isAvatarModalOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAvatarModal()
    }
    window.addEventListener('keydown', handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [isAvatarModalOpen, savingAvatar, currentAvatarUrl])

  const handleModalFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please choose a valid image file (JPG, PNG, WEBP, GIF)')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Avatar file is too large (maximum 5MB)')
      return
    }
    setStagedAvatarFile(file)
    setStagedStyleUrl(null)
    setStagedRemoveAvatar(false)
    const previewUrl = URL.createObjectURL(file)
    setStagedAvatarPreview(previewUrl)
  }

  const handleModalSelectStyle = (styleUrl: string) => {
    setStagedStyleUrl(styleUrl)
    setStagedAvatarFile(null)
    setStagedRemoveAvatar(false)
    setStagedAvatarPreview(styleUrl)
  }

  const handleModalRemoveAvatar = () => {
    setStagedAvatarFile(null)
    setStagedStyleUrl(null)
    setStagedRemoveAvatar(true)
    setStagedAvatarPreview(null)
    if (modalFileInputRef.current) modalFileInputRef.current.value = ''
  }

  const hasAvatarChanges =
    stagedAvatarFile !== null ||
    stagedStyleUrl !== null ||
    (stagedRemoveAvatar && currentAvatarUrl !== null)

  const handleSaveAvatar = async () => {
    if (!hasAvatarChanges) {
      closeAvatarModal()
      return
    }

    setSavingAvatar(true)
    const formData = new FormData()

    if (stagedRemoveAvatar) {
      formData.append('remove_avatar', 'true')
    } else if (stagedAvatarFile) {
      formData.append('avatar_file', stagedAvatarFile)
    } else if (stagedStyleUrl) {
      formData.append('avatar_url', stagedStyleUrl)
    }

    const res = await updateUserProfile(formData)
    setSavingAvatar(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Avatar updated successfully!')
      if (res.avatar_url !== undefined) {
        setCurrentAvatarUrl(res.avatar_url)
      } else if (stagedRemoveAvatar) {
        setCurrentAvatarUrl(null)
      }
      setIsAvatarModalOpen(false)
      router.refresh()
    }
  }

  const handleUnlike = async (image: UserActivityItem) => {
    setActionInProgressId(image.id)
    // Optimistic removal from liked list
    setLikedImages((prev) => prev.filter((img) => img.id !== image.id))

    // Keep localStorage cache in sync
    try {
      const raw = localStorage.getItem('hotpicshub_reactions_v1')
      if (raw) {
        const parsed = JSON.parse(raw)
        delete parsed[image.id]
        localStorage.setItem('hotpicshub_reactions_v1', JSON.stringify(parsed))
      }
    } catch {}

    const res = await toggleReaction(image.id, 'like', 'like')
    setActionInProgressId(null)

    if (res.error) {
      setLikedImages((prev) => [image, ...prev])
      toast.error('Failed to remove like: ' + res.error)
    } else {
      toast.success('Removed from liked photos')
      router.refresh()
    }
  }

  const handleUnsave = async (image: UserActivityItem) => {
    setActionInProgressId(image.id)
    // Optimistic removal from saved list
    setSavedImages((prev) => prev.filter((img) => img.id !== image.id))

    const res = await toggleFavorite(image.id)
    setActionInProgressId(null)

    if (res.error) {
      setSavedImages((prev) => [image, ...prev])
      toast.error('Failed to remove save: ' + res.error)
    } else {
      toast.success('Removed from saved photos')
      router.refresh()
    }
  }

  const handleDelete = async (image: UserUploadItem) => {
    if (!confirm(`Are you sure you want to delete "${image.title}"? This cannot be undone.`)) {
      return
    }

    setDeletingId(image.id)
    const res = await deleteUserImage(image.id)
    setDeletingId(null)

    if (res.error) {
      toast.error(res.error)
    } else {
      setUploads((prev) => prev.filter((img) => img.id !== image.id))
      toast.success('Image deleted successfully.')
      router.refresh()
    }
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingSettings(true)

    const formData = new FormData()
    formData.append('name', name)
    formData.append('bio', bio)

    const res = await updateUserProfile(formData)
    setSavingSettings(false)

    if (res.error) {
      toast.error(res.error)
    } else {
      toast.success('Profile updated successfully!')
      router.refresh()
    }
  }

  const initialLetter = (profile.name || profile.email || 'U').charAt(0).toUpperCase()

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Profile Header Card */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:px-8 sm:py-7 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            {/* Avatar Container */}
            <div className="relative shrink-0 select-none">
              <div
                {...(isOwner
                  ? {
                      role: 'button',
                      tabIndex: 0,
                      onClick: openAvatarModal,
                      onKeyDown: (e: React.KeyboardEvent) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          openAvatarModal()
                        }
                      },
                      'aria-label': 'Click to change profile avatar',
                      title: 'Click to change avatar',
                    }
                  : {})}
                className={`relative size-20 sm:size-22 rounded-2xl bg-gradient-to-tr from-primary to-primary/60 text-primary-foreground font-black text-3xl sm:text-4xl grid place-items-center shadow-lg border-2 border-background overflow-hidden ${
                  isOwner ? 'cursor-pointer group hover:ring-4 hover:ring-primary/25 transition-all' : ''
                }`}
              >
                {currentAvatarUrl ? (
                  <img
                    src={currentAvatarUrl}
                    alt={profile.name || 'User avatar'}
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  initialLetter
                )}

                {/* Hover Overlay for Profile Owner */}
                {isOwner && (
                  <div className="absolute inset-0 bg-black/55 text-white flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[1px]">
                    <Camera className="size-5" />
                    <span className="text-[10px] font-bold tracking-wide uppercase">Change</span>
                  </div>
                )}
              </div>

              {/* Mobile/Quick Camera Badge for Profile Owner */}
              {isOwner && (
                <button
                  type="button"
                  onClick={openAvatarModal}
                  aria-label="Change profile avatar"
                  title="Change avatar"
                  className="absolute -bottom-1 -right-1 size-7 rounded-full bg-primary text-primary-foreground shadow-md border-2 border-background flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                >
                  <Camera className="size-3.5" />
                </button>
              )}
            </div>

            {/* User Meta */}
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground truncate">
                  {profile.name || 'Anonymous User'}
                </h1>
                {profile.role === 'admin' && (
                  <span className="inline-flex items-center rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    Admin
                  </span>
                )}
                {profile.rank && (
                  <UserRankBadge
                    tier={profile.rank.tier}
                    title={profile.rank.title}
                    points={profile.stats.points}
                    size="sm"
                    showPoints={true}
                  />
                )}
              </div>

              {isOwner && profile.email && (
                <p className="text-xs text-muted-foreground truncate">{profile.email}</p>
              )}

              {profile.bio && (
                <p className="text-xs sm:text-sm text-foreground/80 mt-0.5 max-w-xl leading-relaxed">
                  {profile.bio}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs text-muted-foreground/80 mt-1">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5" />
                  Joined{' '}
                  {new Date(profile.created_at).toLocaleDateString(undefined, {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-3.5" />
                  <strong className="text-foreground">{followerCount}</strong> followers
                </span>
              </div>
            </div>
          </div>

          {/* Quick Create CTA (for owner) or Follow button (for visitors) */}
          {isOwner ? (
            <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
              <Link
                href="/upload"
                className={buttonVariants({
                  variant: 'default',
                  className: 'h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-5 flex-1 sm:flex-initial shadow-md flex items-center justify-center transition hover:opacity-90',
                })}
              >
                <Upload className="size-4 mr-2" /> Create
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
              <button
                type="button"
                disabled={followLoading}
                onClick={async () => {
                  if (!isViewerLoggedIn) {
                    toast.error('Please log in to follow contributors.')
                    return
                  }
                  setFollowLoading(true)
                  const prev = isFollowing
                  setIsFollowing(!prev)
                  setFollowerCount((c) => Math.max(0, c + (prev ? -1 : 1)))
                  const res = await toggleFollowUser(profile.id)
                  setFollowLoading(false)
                  if (res.error) {
                    setIsFollowing(prev)
                    setFollowerCount((c) => Math.max(0, c + (prev ? 1 : -1)))
                    toast.error(res.error)
                    return
                  }
                  if (typeof res.followerCount === 'number') setFollowerCount(res.followerCount)
                  toast.success(!prev ? 'Following contributor' : 'Unfollowed')
                }}
                className={`h-10 rounded-xl px-5 font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                  isFollowing
                    ? 'border border-border bg-muted text-foreground hover:bg-muted/80'
                    : 'bg-primary text-primary-foreground hover:opacity-90'
                }`}
              >
                {isFollowing ? <UserCheck className="size-4" /> : <UserPlus className="size-4" />}
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-border/60 pb-1 overflow-x-auto scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveTab('uploads')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shrink-0 flex items-center gap-2 cursor-pointer ${
            activeTab === 'uploads'
              ? 'bg-muted text-foreground shadow-sm'
              : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
          }`}
        >
          <Upload className="size-4" />
          <span>{isOwner ? 'My Posts' : 'Posts'} ({uploads.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('collections')}
          className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shrink-0 flex items-center gap-2 cursor-pointer ${
            activeTab === 'collections'
              ? 'bg-muted text-foreground shadow-sm'
              : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
          }`}
        >
          <FolderHeart className="size-4 text-primary" />
          <span>Collections ({initialCollections.length})</span>
        </button>

        {isOwner && (
          <>
            <button
              type="button"
              onClick={() => setActiveTab('activity')}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shrink-0 flex items-center gap-2 cursor-pointer ${
                activeTab === 'activity'
                  ? 'bg-muted text-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Activity className="size-4 text-primary" />
              <span>My Activity ({likedImages.length + savedImages.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shrink-0 flex items-center gap-2 cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-muted text-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <Edit3 className="size-4" />
              <span>Profile Settings</span>
            </button>
          </>
        )}
      </div>

      {/* Tab: Uploads Grid */}
      {activeTab === 'uploads' && (
        <div>
          {uploads.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border bg-card">
              <div className="size-14 rounded-2xl bg-muted grid place-items-center mb-3.5 text-muted-foreground">
                <ImageIcon className="size-6" />
              </div>
              <h3 className="text-base font-bold tracking-tight text-foreground mb-1">
                {isOwner ? 'You haven’t posted any photos yet' : 'No posts yet'}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mb-5">
                {isOwner
                  ? 'Share your photo collection with the HotPicsHub community in seconds.'
                  : 'This user has not contributed any posts yet.'}
              </p>
              {isOwner && (
                <Link
                  href="/upload"
                  className={buttonVariants({
                    variant: 'default',
                    className: 'rounded-xl h-9 bg-primary text-primary-foreground font-semibold flex items-center justify-center',
                  })}
                >
                  <Upload className="size-4 mr-1.5" /> Post Now
                </Link>
              )}

            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {uploads.map((img) => {
                const isLive = img.is_published

                return (
                  <div
                    key={img.id}
                    className="group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border shadow-sm [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-200 [@media(hover:hover)]:hover:shadow-md [@media(hover:hover)]:hover:border-foreground/20"
                    style={{ contain: 'paint layout' }}
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-[3/4] w-full bg-black overflow-hidden">
                      <img
                        src={img.image_url}
                        alt={img.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />

                      {/* Status Badge */}
                      <div className="absolute top-2 left-2 z-10">
                        {isLive ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-black/90 md:bg-black/80 md:backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30 shadow-sm">
                            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-destructive md:bg-destructive/90 md:backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white border border-destructive/40 shadow-sm">
                            <ShieldAlert className="size-3" />
                            Taken Down
                          </span>
                        )}
                      </div>

                      {/* View, Like & Dislike stats */}
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-semibold text-white/90 drop-shadow-md pointer-events-none">
                        <span className="flex items-center gap-1 bg-black/85 md:bg-black/70 px-1.5 py-0.5 rounded-md md:backdrop-blur-sm" title={`${img.views} views`}>
                          <Eye className="size-3" /> {img.views.toLocaleString()}
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="flex items-center gap-1 bg-black/85 md:bg-black/70 px-1.5 py-0.5 rounded-md md:backdrop-blur-sm text-white" title={`${img.favorites_count} likes`}>
                            <ThumbsUp className="size-3 fill-white text-white" /> {img.favorites_count.toLocaleString()}
                          </span>
                          {(img.dislikes_count ?? 0) > 0 && (
                            <span className="flex items-center gap-1 bg-black/85 md:bg-black/70 px-1.5 py-0.5 rounded-md md:backdrop-blur-sm text-white/70" title={`${img.dislikes_count} dislikes`}>
                              <ThumbsDown className="size-2.5 text-white/60" /> {(img.dislikes_count ?? 0).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Meta & Actions */}
                    <div className="p-3 flex flex-col justify-between flex-1 gap-2">
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-foreground truncate" title={img.title}>
                          {img.title}
                        </h4>
                        {img.category && (
                          <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                            {img.category.name}
                          </p>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-between pt-2 border-t border-border/40">
                        {isLive ? (
                          <Link
                            href={`/photo/${img.id}`}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                          >
                            <ExternalLink className="size-3" /> View
                          </Link>
                        ) : (
                          <span className="text-[11px] text-muted-foreground/70 italic">
                            Unpublished
                          </span>
                        )}

                        {isOwner && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setEditingImage(img)}
                              className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition"
                              title="Edit photo details"
                              aria-label={`Edit ${img.title}`}
                            >
                              <Pencil className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(img)}
                              disabled={deletingId === img.id}
                              className="grid size-7 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition"
                              title="Delete this image"
                              aria-label={`Delete ${img.title}`}
                            >
                              {deletingId === img.id ? (
                                <Loader2 className="size-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="size-3.5" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab: Collections */}
      {activeTab === 'collections' && (
        <div className="flex flex-col gap-4">
          {isOwner && (
            <div className="flex justify-end">
              <Link
                href="/collections"
                className={buttonVariants({
                  variant: 'outline',
                  className: 'rounded-xl h-9 text-xs font-semibold flex items-center gap-1.5',
                })}
              >
                <FolderHeart className="size-3.5 text-primary" />
                Manage in Community Space
              </Link>
            </div>
          )}

          {initialCollections.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border bg-card">
              <div className="size-14 rounded-2xl bg-muted grid place-items-center mb-3.5 text-muted-foreground">
                <FolderHeart className="size-6" />
              </div>
              <h3 className="text-base font-bold tracking-tight text-foreground mb-1">
                {isOwner ? 'No collections yet' : 'No public collections'}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mb-5">
                {isOwner
                  ? 'Create a collection to store and share your favorite links and photos.'
                  : 'This contributor has not shared any public collections yet.'}
              </p>
              {isOwner && (
                <Link
                  href="/collections"
                  className={buttonVariants({
                    variant: 'default',
                    className: 'rounded-xl h-9 bg-primary text-primary-foreground font-semibold flex items-center justify-center',
                  })}
                >
                  <FolderHeart className="size-4 mr-1.5" /> Open Community Space
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {initialCollections.map((col) => {
                const VisIcon =
                  col.visibility === 'private'
                    ? Lock
                    : col.visibility === 'unlisted'
                    ? Link2
                    : Globe
                return (
                  <Link
                    key={col.id}
                    href={`/collections/${col.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-foreground/25 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] w-full bg-muted/50 overflow-hidden">
                      {col.cover_image_url ? (
                        <img
                          src={col.cover_image_url}
                          alt={col.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground/50">
                          <FolderHeart className="size-8" />
                        </div>
                      )}
                      {isOwner && (
                        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                          <VisIcon className="size-3" />
                          {col.visibility}
                        </span>
                      )}
                    </div>
                    <div className="p-4 flex flex-col gap-1">
                      <h4 className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                        {col.title}
                      </h4>
                      {col.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">{col.description}</p>
                      )}
                      <div className="mt-2 pt-2 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{col.items_count} items</span>
                        <span>{col.views} views</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab: My Activity (Liked & Saved Photos) */}
      {isOwner && activeTab === 'activity' && (
        <div className="flex flex-col gap-4 sm:gap-5 w-full">
          {/* Sub-tab toggle pills */}
          <div className="flex items-center">
            <div className="inline-flex items-center p-1 rounded-xl bg-muted/60 border border-border/60 shadow-inner">
              <button
                type="button"
                onClick={() => setActivitySubTab('liked')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activitySubTab === 'liked'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <ThumbsUp className={`size-3.5 ${activitySubTab === 'liked' ? 'fill-foreground text-foreground' : ''}`} />
                <span>Liked Photos</span>
                <span className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  activitySubTab === 'liked' ? 'bg-muted text-foreground' : 'bg-muted/70 text-muted-foreground'
                }`}>
                  {likedImages.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActivitySubTab('saved')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activitySubTab === 'saved'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Bookmark className={`size-3.5 ${activitySubTab === 'saved' ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span>Saved Photos</span>
                <span className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  activitySubTab === 'saved' ? 'bg-muted text-foreground' : 'bg-muted/70 text-muted-foreground'
                }`}>
                  {savedImages.length}
                </span>
              </button>
            </div>
          </div>

          {/* Sub-tab: Liked Photos */}
          {activitySubTab === 'liked' && (
            <div>
              {likedImages.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border bg-card">
                  <div className="size-14 rounded-2xl bg-muted text-foreground grid place-items-center mb-3.5 shadow-sm">
                    <ThumbsUp className="size-6 fill-foreground/30" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-foreground mb-1">
                    No liked photos yet
                  </h3>
                  <p className="text-xs text-muted-foreground max-w-sm mb-5 leading-relaxed">
                    Whenever you like photos while exploring the gallery, they will be saved here so you can easily revisit them anytime.
                  </p>
                  <Link
                    href="/"
                    className={buttonVariants({
                      variant: 'default',
                      className: 'rounded-xl h-9 bg-primary text-primary-foreground font-semibold px-5 flex items-center justify-center shadow-md',
                    })}
                  >
                    <Compass className="size-4 mr-1.5" /> Explore Gallery
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                  {likedImages.map((img) => (
                    <ActivityCard
                      key={`liked-${img.id}`}
                      image={img}
                      type="liked"
                      isLoading={actionInProgressId === img.id}
                      onRemove={() => handleUnlike(img)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Sub-tab: Saved Photos */}
          {activitySubTab === 'saved' && (
            <div>
              {savedImages.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border bg-card">
                  <div className="size-14 rounded-2xl bg-amber-500/10 text-amber-500 grid place-items-center mb-3.5 shadow-sm">
                    <Bookmark className="size-6 fill-amber-500/30" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-foreground mb-1">
                    No saved photos yet
                  </h3>
                  <p className="text-xs text-muted-foreground max-w-sm mb-5 leading-relaxed">
                    Bookmark photos you want to keep in your private collection. Saved photos stay organized and readily accessible here.
                  </p>
                  <Link
                    href="/"
                    className={buttonVariants({
                      variant: 'default',
                      className: 'rounded-xl h-9 bg-primary text-primary-foreground font-semibold px-5 flex items-center justify-center shadow-md',
                    })}
                  >
                    <Compass className="size-4 mr-1.5" /> Explore Gallery
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
                  {savedImages.map((img) => (
                    <ActivityCard
                      key={`saved-${img.id}`}
                      image={img}
                      type="saved"
                      isLoading={actionInProgressId === img.id}
                      onRemove={() => handleUnsave(img)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab: Settings */}
      {isOwner && activeTab === 'settings' && (
        <div className="max-w-2xl rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Edit3 className="size-5 text-primary" />
            <h2 className="text-lg font-bold tracking-tight">Edit Profile</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="flex flex-col gap-6">

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your public display name"
                className="h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                placeholder="Tell the community a little about yourself..."
                className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-none"
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={savingSettings}
                className="h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-6 min-w-[140px]"
              >
                {savingSettings ? (
                  <>
                    <Loader2 className="size-4 animate-spin mr-2" /> Saving Changes...
                  </>
                ) : (
                  'Save Profile'
                )}
              </Button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-border flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Account Session
            </h3>
            <form action={logout}>
              <Button
                type="submit"
                variant="destructive"
                className="h-10 rounded-xl flex items-center gap-2 font-semibold"
              >
                <LogOut className="size-4" />
                Log out
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Avatar Modal */}
      {isAvatarModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 md:bg-black/60 md:backdrop-blur-sm animate-in fade-in duration-200"
          onClick={closeAvatarModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="avatar-modal-title"
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] flex flex-col rounded-3xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Camera className="size-4" />
                </div>
                <div>
                  <h3 id="avatar-modal-title" className="text-base font-bold tracking-tight text-foreground">
                    Change Profile Avatar
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Upload your own photo or choose a unique avatar
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAvatarModal}
                disabled={savingAvatar}
                className="size-8 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors disabled:opacity-50"
                aria-label="Close modal"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* Staged Avatar Preview & Custom Upload Bar */}
              <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-muted/40 border border-border/70">
                <div className="relative size-20 rounded-2xl bg-gradient-to-tr from-primary to-primary/60 text-primary-foreground font-black text-3xl grid place-items-center shadow-md border-2 border-background shrink-0 select-none overflow-hidden">
                  {stagedAvatarPreview ? (
                    <img
                      src={stagedAvatarPreview}
                      alt="Avatar preview"
                      className="size-full object-cover"
                    />
                  ) : (
                    initialLetter
                  )}
                </div>

                <div className="flex flex-col gap-2 min-w-0 flex-1 text-center sm:text-left">
                  <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
                    <input
                      ref={modalFileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleModalFileSelect(e.target.files[0])
                        }
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => modalFileInputRef.current?.click()}
                      className="h-9 rounded-xl gap-1.5 text-xs font-semibold"
                    >
                      <Upload className="size-3.5" />
                      Upload Custom Avatar
                    </Button>

                    {(stagedAvatarPreview || currentAvatarUrl) && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleModalRemoveAvatar}
                        className="h-9 rounded-xl gap-1.5 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-3.5" />
                        Remove
                      </Button>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Supports JPG, PNG, WEBP, or GIF up to 5MB.
                  </p>
                </div>
              </div>

              {/* Unique Avatar Styles (DiceBear) */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Choose from Unique Avatars
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {displayedAvatarStyles.length} styles
                  </span>
                </div>

                {/* Style Filter Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  <button
                    type="button"
                    onClick={() => setSelectedStyleFilter('all')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                      selectedStyleFilter === 'all'
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    All Styles ({UNIQUE_AVATAR_STYLES.length})
                  </button>
                  {SUPPORTED_DICEBEAR_STYLES.map((st) => (
                    <button
                      key={st.slug}
                      type="button"
                      onClick={() => setSelectedStyleFilter(st.slug)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                        selectedStyleFilter === st.slug
                          ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                          : 'bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      {st.name}
                    </button>
                  ))}
                </div>

                {/* Avatars Grid */}
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 max-h-[280px] overflow-y-auto p-1 rounded-xl">
                  {displayedAvatarStyles.map((style) => {
                    const isSelected = stagedAvatarPreview === style.url
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => handleModalSelectStyle(style.url)}
                        title={`${style.name} (${style.styleName})`}
                        className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all p-1 bg-muted/30 ${
                          isSelected
                            ? 'border-primary ring-2 ring-primary/20 scale-105 shadow-md bg-primary/5'
                            : 'border-border hover:border-foreground/40 hover:scale-102 hover:bg-muted/60'
                        }`}
                      >
                        <img
                          src={style.url}
                          alt={style.name}
                          className="size-full rounded-lg object-contain"
                          loading="lazy"
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-primary/25 flex items-center justify-center rounded-lg backdrop-blur-[1px]">
                            <Check className="size-4 text-white drop-shadow-md stroke-[3]" />
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-border bg-muted/30 flex items-center justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={closeAvatarModal}
                disabled={savingAvatar}
                className="h-9 rounded-xl font-medium"
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={savingAvatar || !hasAvatarChanges}
                onClick={handleSaveAvatar}
                className="h-9 rounded-xl bg-primary text-primary-foreground font-semibold px-4 min-w-[110px]"
              >
                {savingAvatar ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin mr-1.5" />
                    Saving...
                  </>
                ) : (
                  'Save Avatar'
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Photo Details Modal */}
      {editingImage && (
        <UserEditImageModal
          open={!!editingImage}
          image={editingImage}
          categories={categories}
          onClose={() => setEditingImage(null)}
          onSuccess={(updated) => {
            setUploads((prev) =>
              prev.map((item) =>
                item.id === updated.id
                  ? {
                      ...item,
                      title: updated.title,
                      category_id: updated.category_id,
                      category: updated.category
                        ? { id: updated.category.id, name: updated.category.name, slug: updated.category.slug || '' }
                        : null,
                      tags: updated.tags,
                    }
                  : item
              )
            )
          }}
        />
      )}
    </div>
  )
}

interface ActivityCardProps {
  image: UserActivityItem
  type: 'liked' | 'saved'
  isLoading: boolean
  onRemove: () => void
}

function ActivityCard({ image, type, isLoading, onRemove }: ActivityCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border shadow-sm transition-all duration-200 hover:shadow-md hover:border-foreground/20">
      {/* Thumbnail */}
      <Link href={`/photo/${image.id}`} className="relative aspect-[3/4] w-full bg-black overflow-hidden block">
        <img
          src={image.image_url}
          alt={image.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Activity Tag Badge (Top Left) */}
        <div className="absolute top-2 left-2 z-10 pointer-events-none">
          {type === 'liked' ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-zinc-900 md:bg-zinc-800/90 md:backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white border border-white/20 shadow-sm">
              <ThumbsUp className="size-2.5 fill-white text-white" />
              Liked
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-950 md:bg-amber-950/80 md:backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/40 shadow-sm">
              <Bookmark className="size-2.5 fill-amber-400 text-amber-400" />
              Saved
            </span>
          )}
        </div>

        {/* View, Like & Dislike stats overlay */}
        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-semibold text-white/90 drop-shadow-md pointer-events-none">
          <span className="flex items-center gap-1 bg-black/85 md:bg-black/70 px-1.5 py-0.5 rounded-md md:backdrop-blur-sm" title={`${image.views} views`}>
            <Eye className="size-3" /> {image.views.toLocaleString()}
          </span>
          <div className="flex items-center gap-1">
            <span className="flex items-center gap-1 bg-black/85 md:bg-black/70 px-1.5 py-0.5 rounded-md md:backdrop-blur-sm text-white" title={`${image.favorites_count} likes`}>
              <ThumbsUp className="size-3 fill-white text-white" /> {image.favorites_count.toLocaleString()}
            </span>
            {(image.dislikes_count ?? 0) > 0 && (
              <span className="flex items-center gap-1 bg-black/85 md:bg-black/70 px-1.5 py-0.5 rounded-md md:backdrop-blur-sm text-white/70" title={`${image.dislikes_count} dislikes`}>
                <ThumbsDown className="size-2.5 text-white/60" /> {(image.dislikes_count ?? 0).toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Card Body & Actions */}
      <div className="p-3 flex flex-col justify-between flex-1 gap-2">
        <div className="min-w-0">
          <Link href={`/photo/${image.id}`} className="hover:underline">
            <h4 className="text-xs sm:text-sm font-bold text-foreground truncate" title={image.title}>
              {image.title}
            </h4>
          </Link>
          {image.category && (
            <p className="text-[11px] text-muted-foreground truncate mt-0.5">
              {image.category.name}
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40">
          <Link
            href={`/photo/${image.id}`}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
          >
            <ExternalLink className="size-3" /> View
          </Link>

          <button
            type="button"
            onClick={onRemove}
            disabled={isLoading}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
              type === 'liked'
                ? 'text-rose-500 hover:bg-rose-500/10'
                : 'text-amber-500 hover:bg-amber-500/10'
            }`}
            title={type === 'liked' ? 'Remove from Liked' : 'Remove from Saved'}
            aria-label={type === 'liked' ? `Unlike ${image.title}` : `Unsave ${image.title}`}
          >
            {isLoading ? (
              <Loader2 className="size-3 animate-spin" />
            ) : type === 'liked' ? (
              <>
                <ThumbsUp className="size-3 fill-foreground" />
                <span className="hidden sm:inline">Unlike</span>
              </>
            ) : (
              <>
                <Bookmark className="size-3 fill-amber-500" />
                <span className="hidden sm:inline">Unsave</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

