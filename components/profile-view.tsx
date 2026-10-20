'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Upload,
  Eye,
  Heart,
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
} from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { toast } from 'sonner'

import {
  deleteUserImage,
  updateUserProfile,
  type UserProfileData,
  type UserUploadItem,
} from '@/lib/actions/profile-actions'

interface ProfileViewProps {
  profile: UserProfileData
  initialUploads: UserUploadItem[]
}

export function ProfileView({ profile, initialUploads }: ProfileViewProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'uploads' | 'settings'>('uploads')
  const [uploads, setUploads] = useState<UserUploadItem[]>(initialUploads)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // Settings form state
  const [name, setName] = useState(profile.name || '')
  const [bio, setBio] = useState(profile.bio || '')
  const [savingSettings, setSavingSettings] = useState(false)

  const isOwner = profile.isOwner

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
    <div className="flex flex-col gap-8 w-full">
      {/* Profile Header Card */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Avatar */}
            <div className="size-20 sm:size-24 rounded-2xl bg-gradient-to-tr from-primary to-primary/60 text-primary-foreground font-black text-3xl sm:text-4xl grid place-items-center shadow-lg border-2 border-background shrink-0 select-none">
              {initialLetter}
            </div>

            {/* User Meta */}
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground truncate">
                  {profile.name || 'Anonymous User'}
                </h1>
                {profile.role === 'admin' && (
                  <span className="inline-flex items-center rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    Admin
                  </span>
                )}
              </div>

              {isOwner && profile.email && (
                <p className="text-xs text-muted-foreground truncate">{profile.email}</p>
              )}

              {profile.bio && (
                <p className="text-xs sm:text-sm text-foreground/80 mt-1 max-w-xl leading-relaxed">
                  {profile.bio}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs text-muted-foreground/80 mt-2">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5" />
                  Joined{' '}
                  {new Date(profile.created_at).toLocaleDateString(undefined, {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Upload CTA (for owner) */}
          {isOwner && (
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link
                href="/upload"
                className={buttonVariants({
                  variant: 'default',
                  className: 'h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-5 w-full sm:w-auto shadow-md flex items-center justify-center',
                })}
              >
                <Upload className="size-4 mr-2" /> Upload Photo
              </Link>
            </div>
          )}

        </div>

        {/* Aggregate Stats Cards */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-8 pt-6 border-t border-border/60">
          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-muted/30 border border-border/40 text-center">
            <span className="text-xl sm:text-2xl font-black text-foreground">
              {profile.stats.totalUploads.toLocaleString()}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
              Uploads
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-muted/30 border border-border/40 text-center">
            <span className="text-xl sm:text-2xl font-black text-foreground">
              {profile.stats.totalViews.toLocaleString()}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
              Views
            </span>
          </div>

          <div className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-muted/30 border border-border/40 text-center">
            <span className="text-xl sm:text-2xl font-black text-foreground">
              {profile.stats.totalFavorites.toLocaleString()}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-0.5">
              Favorites
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs (Only for owner) */}
      {isOwner && (
        <div className="flex items-center gap-2 border-b border-border/60 pb-1">
          <button
            onClick={() => setActiveTab('uploads')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'uploads'
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            My Uploads ({uploads.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === 'settings'
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
            }`}
          >
            Profile Settings
          </button>
        </div>
      )}

      {/* Tab: Uploads Grid */}
      {activeTab === 'uploads' && (
        <div>
          {uploads.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border bg-card">
              <div className="size-14 rounded-2xl bg-muted grid place-items-center mb-3.5 text-muted-foreground">
                <ImageIcon className="size-6" />
              </div>
              <h3 className="text-base font-bold tracking-tight text-foreground mb-1">
                {isOwner ? 'You haven’t uploaded any photos yet' : 'No photos uploaded yet'}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mb-5">
                {isOwner
                  ? 'Share your adult photo collection with the HotPicsHub community in seconds.'
                  : 'This user has not contributed any photos yet.'}
              </p>
              {isOwner && (
                <Link
                  href="/upload"
                  className={buttonVariants({
                    variant: 'default',
                    className: 'rounded-xl h-9 bg-primary text-primary-foreground font-semibold flex items-center justify-center',
                  })}
                >
                  <Upload className="size-4 mr-1.5" /> Upload Now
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
                    className="group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border shadow-sm transition-all duration-200 hover:shadow-md hover:border-foreground/20"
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
                          <span className="inline-flex items-center gap-1 rounded-md bg-black/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30 shadow-sm">
                            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-destructive/90 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white border border-destructive/40 shadow-sm">
                            <ShieldAlert className="size-3" />
                            Taken Down
                          </span>
                        )}
                      </div>

                      {/* View, Like & Dislike stats */}
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-semibold text-white/90 drop-shadow-md pointer-events-none">
                        <span className="flex items-center gap-1 bg-black/70 px-1.5 py-0.5 rounded-md backdrop-blur-sm" title={`${img.views} views`}>
                          <Eye className="size-3" /> {img.views.toLocaleString()}
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="flex items-center gap-1 bg-black/70 px-1.5 py-0.5 rounded-md backdrop-blur-sm text-rose-300" title={`${img.favorites_count} likes`}>
                            <Heart className="size-3 fill-current text-rose-400" /> {img.favorites_count.toLocaleString()}
                          </span>
                          {(img.dislikes_count ?? 0) > 0 && (
                            <span className="flex items-center gap-1 bg-black/70 px-1.5 py-0.5 rounded-md backdrop-blur-sm text-white/70" title={`${img.dislikes_count} dislikes`}>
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

      {/* Tab: Settings */}
      {isOwner && activeTab === 'settings' && (
        <div className="max-w-xl rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Edit3 className="size-5 text-primary" />
            <h2 className="text-lg font-bold tracking-tight">Edit Profile</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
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
                className="h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-6 min-w-[120px]"
              >
                {savingSettings ? (
                  <>
                    <Loader2 className="size-4 animate-spin mr-2" /> Saving...
                  </>
                ) : (
                  'Save Profile'
                )}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
