'use client'

import { useState, useTransition, useMemo } from 'react'
import {
  Users,
  Search,
  Shield,
  ShieldCheck,
  ShieldAlert,
  User,
  CheckCircle2,
  Clock,
  ExternalLink,
  Copy,
  Check,
  Trash2,
  Download,
  RefreshCw,
  Eye,
  AlertTriangle,
  Upload,
  MessageSquare,
  Heart,
  X,
  ChevronDown,
  UserCheck,
  UserX,
  Mail,
  Calendar,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { Toaster, toast } from 'sonner'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import {
  AdminUserAccount,
  updateUserRoleAction,
  deleteUserAccountAction,
  getAdminUserAccounts,
} from '@/lib/actions/user-actions'

function formatDate(dateStr?: string | null): string {
  if (!dateStr) return 'Never'
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return 'Invalid date'
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(d)
  } catch {
    return dateStr
  }
}

function formatRelative(dateStr?: string | null): string {
  if (!dateStr) return 'Never'
  try {
    const d = new Date(dateStr)
    const now = new Date()
    const diffSec = Math.floor((now.getTime() - d.getTime()) / 1000)

    if (diffSec < 60) return 'Just now'
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`
    if (diffSec < 2592000) return `${Math.floor(diffSec / 86400)}d ago`
    if (diffSec < 31536000) return `${Math.floor(diffSec / 2592000)}mo ago`
    return `${Math.floor(diffSec / 31536000)}y ago`
  } catch {
    return dateStr
  }
}

interface UserManagementProps {
  initialUsers: AdminUserAccount[]
  currentAdminId?: string
}

type FilterTab = 'all' | 'admins' | 'users' | 'verified' | 'unverified' | 'contributors'
type SortOption = 'newest' | 'oldest' | 'uploads' | 'comments' | 'favorites' | 'name'

export function UserManagement({ initialUsers, currentAdminId }: UserManagementProps) {
  const [users, setUsers] = useState<AdminUserAccount[]>(initialUsers)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterTab, setFilterTab] = useState<FilterTab>('all')
  const [sortOption, setSortOption] = useState<SortOption>('newest')
  const [selectedUser, setSelectedUser] = useState<AdminUserAccount | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [isRefreshing, startRefresh] = useTransition()
  const [isUpdating, setIsUpdating] = useState<string | null>(null)

  // Role toggle dialog state
  const [roleModalUser, setRoleModalUser] = useState<AdminUserAccount | null>(null)
  const [deleteModalUser, setDeleteModalUser] = useState<AdminUserAccount | null>(null)

  // Copy helper with feedback
  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(text)
    toast.success(`${type} copied to clipboard`)
    setTimeout(() => setCopiedId(null), 2000)
  }

  // Refresh user list
  const handleRefresh = () => {
    startRefresh(async () => {
      const res = await getAdminUserAccounts()
      if (res.error) {
        toast.error(res.error)
      } else {
        setUsers(res.users)
        toast.success(`Refreshed ${res.users.length} accounts`)
      }
    })
  }

  // Export to CSV
  const handleExportCSV = () => {
    if (!users.length) {
      toast.error('No accounts to export')
      return
    }

    const headers = [
      'ID',
      'Display Name',
      'Email',
      'Role',
      'Email Verified',
      'Created At',
      'Last Sign In',
      'Uploads',
      'Comments',
      'Favorites',
    ]

    const rows = filteredAndSortedUsers.map((u) => [
      `"${u.id}"`,
      `"${(u.name || '').replace(/"/g, '""')}"`,
      `"${u.email}"`,
      `"${u.role}"`,
      u.is_verified ? 'Yes' : 'No',
      `"${u.created_at}"`,
      `"${u.last_sign_in_at || ''}"`,
      u.stats.uploadsCount,
      u.stats.commentsCount,
      u.stats.favoritesCount,
    ])

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `user-accounts-${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    toast.success(`Exported ${filteredAndSortedUsers.length} user accounts to CSV`)
  }

  // Role change confirmation
  const handleConfirmRoleChange = async () => {
    if (!roleModalUser) return
    const target = roleModalUser
    const newRole: 'admin' | 'user' = target.role === 'admin' ? 'user' : 'admin'

    setIsUpdating(target.id)
    try {
      const res = await updateUserRoleAction(target.id, newRole)
      if (!res.success) {
        toast.error(res.error || 'Failed to update user role')
        return
      }

      setUsers((prev) =>
        prev.map((u) => (u.id === target.id ? { ...u, role: newRole } : u))
      )
      toast.success(
        newRole === 'admin'
          ? `Promoted "${target.name || target.email}" to Admin`
          : `Demoted "${target.name || target.email}" to standard User`
      )
      setRoleModalUser(null)
    } finally {
      setIsUpdating(null)
    }
  }

  // Delete user confirmation
  const handleConfirmDelete = async () => {
    if (!deleteModalUser) return
    const target = deleteModalUser

    setIsUpdating(target.id)
    try {
      const res = await deleteUserAccountAction(target.id)
      if (!res.success) {
        toast.error(res.error || 'Failed to delete user account')
        return
      }

      setUsers((prev) => prev.filter((u) => u.id !== target.id))
      toast.success(`Account "${target.name || target.email}" has been deleted`)
      setDeleteModalUser(null)
      if (selectedUser?.id === target.id) {
        setSelectedUser(null)
      }
    } finally {
      setIsUpdating(null)
    }
  }

  // Quick stats calculations
  const totalCount = users.length
  const verifiedCount = users.filter((u) => u.is_verified).length
  const adminCount = users.filter((u) => u.role === 'admin').length
  const contributorCount = users.filter((u) => u.stats.uploadsCount > 0).length

  // Filter and sort
  const filteredAndSortedUsers = useMemo(() => {
    return users
      .filter((u) => {
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim()
          const nameMatch = (u.name || '').toLowerCase().includes(q)
          const emailMatch = u.email.toLowerCase().includes(q)
          const idMatch = u.id.toLowerCase().includes(q)
          if (!nameMatch && !emailMatch && !idMatch) return false
        }

        // Tab filter
        if (filterTab === 'admins') return u.role === 'admin'
        if (filterTab === 'users') return u.role === 'user'
        if (filterTab === 'verified') return u.is_verified
        if (filterTab === 'unverified') return !u.is_verified
        if (filterTab === 'contributors') return u.stats.uploadsCount > 0
        return true
      })
      .sort((a, b) => {
        if (sortOption === 'newest') {
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        }
        if (sortOption === 'oldest') {
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        }
        if (sortOption === 'uploads') {
          return b.stats.uploadsCount - a.stats.uploadsCount
        }
        if (sortOption === 'comments') {
          return b.stats.commentsCount - a.stats.commentsCount
        }
        if (sortOption === 'favorites') {
          return b.stats.favoritesCount - a.stats.favoritesCount
        }
        if (sortOption === 'name') {
          const nameA = a.name || a.email
          const nameB = b.name || b.email
          return nameA.localeCompare(nameB)
        }
        return 0
      })
  }, [users, searchQuery, filterTab, sortOption])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" position="bottom-right" />
      <AdminMobileNav active="/admin/users" />

      <div className="flex min-h-screen w-full">
        <AdminSidebar active="/admin/users" />

        {/* Main Content Area */}
        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-primary">Member Accounts</span>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                  {totalCount} Total
                </span>
              </div>
              <h1 className="mt-1 text-2xl md:text-3xl font-semibold tracking-tight">User Accounts</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Inspect registered member accounts, sign-up history, and platform activity.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
                title="Refresh user list"
              >
                <RefreshCw className={`size-4 ${isRefreshing ? 'animate-spin text-primary' : 'text-muted-foreground'}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium transition hover:bg-muted"
                title="Export accounts to CSV"
              >
                <Download className="size-4 text-emerald-400" />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Total Accounts</span>
                <Users className="size-4 text-violet-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{totalCount.toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">All registered members</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Verified Emails</span>
                <CheckCircle2 className="size-4 text-emerald-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{verifiedCount.toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {totalCount > 0 ? `${Math.round((verifiedCount / totalCount) * 100)}% confirmation rate` : '0%'}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Staff Admins</span>
                <ShieldCheck className="size-4 text-amber-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{adminCount.toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Full studio access</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Uploaders</span>
                <Upload className="size-4 text-cyan-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{contributorCount.toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Contributed content</p>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name, email, or user ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-full rounded-xl border border-border bg-background pl-9 pr-8 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground whitespace-nowrap">Sort by:</span>
                <div className="relative">
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="h-9 appearance-none rounded-xl border border-border bg-background px-3 pr-8 text-xs font-medium focus:border-primary focus:outline-none"
                  >
                    <option value="newest">Newest registered</option>
                    <option value="oldest">Oldest registered</option>
                    <option value="uploads">Most uploads</option>
                    <option value="comments">Most comments</option>
                    <option value="favorites">Most favorites</option>
                    <option value="name">Name / Email (A-Z)</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/60">
              {[
                { id: 'all', label: 'All Accounts', count: totalCount },
                { id: 'admins', label: 'Admins', count: adminCount },
                { id: 'users', label: 'Standard Users', count: totalCount - adminCount },
                { id: 'verified', label: 'Verified', count: verifiedCount },
                { id: 'unverified', label: 'Unconfirmed', count: totalCount - verifiedCount },
                { id: 'contributors', label: 'Uploaders', count: contributorCount },
              ].map((tab) => {
                const isActive = filterTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setFilterTab(tab.id as FilterTab)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                      isActive
                        ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                        : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                        isActive ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-background/80 text-muted-foreground'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Results Summary */}
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground px-1">
            <span>
              Showing {filteredAndSortedUsers.length} of {totalCount} accounts
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
          </div>

          {/* Accounts Table & Grid */}
          <div className="mt-3 overflow-hidden rounded-2xl border border-border bg-card">
            {filteredAndSortedUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <div className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground mb-3">
                  <Users className="size-6" />
                </div>
                <h3 className="font-semibold text-foreground">No accounts found</h3>
                <p className="mt-1 text-xs text-muted-foreground max-w-sm">
                  {searchQuery
                    ? `No registered accounts match "${searchQuery}". Try modifying your query or clearing active filters.`
                    : 'There are no created accounts in this category yet.'}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      setFilterTab('all')
                    }}
                    className="mt-4 inline-flex h-8 items-center justify-center rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-muted/40 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-4 py-3.5 font-semibold">User</th>
                      <th scope="col" className="px-4 py-3.5 font-semibold">Role</th>
                      <th scope="col" className="px-4 py-3.5 font-semibold">Status</th>
                      <th scope="col" className="px-4 py-3.5 font-semibold">Created Date</th>
                      <th scope="col" className="px-4 py-3.5 font-semibold">Last Active</th>
                      <th scope="col" className="px-4 py-3.5 font-semibold text-center">Activity</th>
                      <th scope="col" className="px-4 py-3.5 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filteredAndSortedUsers.map((user) => {
                      const isCurrentUser = user.id === currentAdminId
                      const fallbackAvatar = `https://api.dicebear.com/7.x/notionists-neutral/svg?seed=${encodeURIComponent(
                        user.name || user.email || 'user'
                      )}`
                      const avatarSrc = user.avatar_url || fallbackAvatar

                      return (
                        <tr
                          key={user.id}
                          className="group transition hover:bg-muted/40 cursor-pointer"
                          onClick={() => setSelectedUser(user)}
                        >
                          {/* User Column */}
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={avatarSrc}
                                alt={user.name || user.email}
                                className="size-9 rounded-full object-cover border border-border/80 bg-muted shrink-0"
                                onError={(e) => {
                                  ;(e.target as HTMLImageElement).src = fallbackAvatar
                                }}
                              />
                              <div className="min-w-0 max-w-xs">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-semibold text-foreground truncate">
                                    {user.name || user.email.split('@')[0]}
                                  </span>
                                  {isCurrentUser && (
                                    <span className="rounded-full bg-primary/10 border border-primary/20 px-1.5 py-0.2 text-[10px] font-semibold text-primary">
                                      You
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                  <span className="truncate">{user.email}</span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleCopy(user.email, 'Email')
                                    }}
                                    className="text-muted-foreground/60 hover:text-foreground transition"
                                    title="Copy email"
                                  >
                                    {copiedId === user.email ? (
                                      <Check className="size-3 text-emerald-400" />
                                    ) : (
                                      <Copy className="size-3" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* Role Column */}
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            {user.role === 'admin' ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-xs font-medium text-amber-400">
                                <ShieldCheck className="size-3 shrink-0" />
                                <span>Admin</span>
                                {user.is_env_admin && (
                                  <span className="text-[10px] text-amber-400/80 font-bold" title="Hardcoded in ADMIN_USER_ID">
                                    (ENV)
                                  </span>
                                )}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-muted border border-border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                                <User className="size-3 shrink-0" />
                                <span>User</span>
                              </span>
                            )}
                          </td>

                          {/* Verification Status */}
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            {user.is_verified ? (
                              <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                                <CheckCircle2 className="size-3.5 shrink-0" />
                                <span>Verified</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-amber-400 font-medium" title="Email not yet confirmed">
                                <Clock className="size-3.5 shrink-0" />
                                <span>Pending</span>
                              </span>
                            )}
                          </td>

                          {/* Created Date */}
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <div>
                              <p className="text-xs text-foreground font-medium">{formatDate(user.created_at)}</p>
                              <p className="text-[11px] text-muted-foreground">{formatRelative(user.created_at)}</p>
                            </div>
                          </td>

                          {/* Last Active */}
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            {user.last_sign_in_at ? (
                              <div>
                                <p className="text-xs text-foreground font-medium">{formatRelative(user.last_sign_in_at)}</p>
                                <p className="text-[11px] text-muted-foreground">{formatDate(user.last_sign_in_at)}</p>
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground/60 italic">Never signed in</span>
                            )}
                          </td>

                          {/* Activity Metrics */}
                          <td className="px-4 py-3.5 whitespace-nowrap text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
                                  user.stats.uploadsCount > 0
                                    ? 'bg-cyan-500/10 text-cyan-400'
                                    : 'bg-muted/40 text-muted-foreground'
                                }`}
                                title={`${user.stats.uploadsCount} images uploaded`}
                              >
                                <Upload className="size-3" />
                                <span>{user.stats.uploadsCount}</span>
                              </span>

                              <span
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
                                  user.stats.commentsCount > 0
                                    ? 'bg-blue-500/10 text-blue-400'
                                    : 'bg-muted/40 text-muted-foreground'
                                }`}
                                title={`${user.stats.commentsCount} comments posted`}
                              >
                                <MessageSquare className="size-3" />
                                <span>{user.stats.commentsCount}</span>
                              </span>

                              <span
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
                                  user.stats.favoritesCount > 0
                                    ? 'bg-rose-500/10 text-rose-400'
                                    : 'bg-muted/40 text-muted-foreground'
                                }`}
                                title={`${user.stats.favoritesCount} favorites saved`}
                              >
                                <Heart className="size-3" />
                                <span>{user.stats.favoritesCount}</span>
                              </span>
                            </div>
                          </td>

                          {/* Action Buttons */}
                          <td className="px-4 py-3.5 whitespace-nowrap text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-1.5">
                              {/* View Details */}
                              <button
                                onClick={() => setSelectedUser(user)}
                                className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition"
                                title="View account details"
                              >
                                <Eye className="size-3.5" />
                              </button>

                              {/* Public Profile */}
                              <Link
                                href={`/user/${user.id}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition"
                                title="Open public profile"
                              >
                                <ExternalLink className="size-3.5" />
                              </Link>

                              {/* Toggle Role */}
                              <button
                                onClick={() => setRoleModalUser(user)}
                                disabled={isCurrentUser || user.is_env_admin}
                                className={`inline-flex size-7 items-center justify-center rounded-lg border border-border bg-card transition ${
                                  isCurrentUser || user.is_env_admin
                                    ? 'opacity-40 cursor-not-allowed text-muted-foreground'
                                    : user.role === 'admin'
                                    ? 'text-amber-400 hover:bg-amber-500/10 hover:border-amber-500/30'
                                    : 'text-violet-400 hover:bg-violet-500/10 hover:border-violet-500/30'
                                }`}
                                title={
                                  isCurrentUser
                                    ? 'You cannot change your own role'
                                    : user.is_env_admin
                                    ? 'Role is locked in environment config'
                                    : user.role === 'admin'
                                    ? 'Demote to regular user'
                                    : 'Promote to admin'
                                }
                              >
                                <Shield className="size-3.5" />
                              </button>

                              {/* Delete User */}
                              <button
                                onClick={() => setDeleteModalUser(user)}
                                disabled={isCurrentUser || user.is_env_admin}
                                className={`inline-flex size-7 items-center justify-center rounded-lg border border-border bg-card transition ${
                                  isCurrentUser || user.is_env_admin
                                    ? 'opacity-40 cursor-not-allowed text-muted-foreground'
                                    : 'text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30'
                                }`}
                                title={
                                  isCurrentUser
                                    ? 'Cannot delete your own active account'
                                    : user.is_env_admin
                                    ? 'Environment admin cannot be deleted'
                                    : 'Delete user account'
                                }
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
      </div>

      {/* Account Details Slide-Over / Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl transition animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={
                    selectedUser.avatar_url ||
                    `https://api.dicebear.com/7.x/notionists-neutral/svg?seed=${encodeURIComponent(
                      selectedUser.name || selectedUser.email
                    )}`
                  }
                  alt={selectedUser.name || selectedUser.email}
                  className="size-12 rounded-full border border-border object-cover bg-muted"
                />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {selectedUser.name || selectedUser.email.split('@')[0]}
                  </h3>
                  <p className="text-xs text-muted-foreground">{selectedUser.email}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedUser.role === 'admin' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-400">
                  <ShieldCheck className="size-3" />
                  Staff Administrator {selectedUser.is_env_admin && '(ENV)'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted border border-border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                  <User className="size-3" />
                  Standard User
                </span>
              )}

              {selectedUser.is_verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                  <CheckCircle2 className="size-3" />
                  Email Confirmed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-400">
                  <Clock className="size-3" />
                  Email Unconfirmed
                </span>
              )}
            </div>

            {/* Bio if exists */}
            {selectedUser.bio && (
              <div className="mt-4 rounded-xl bg-muted/40 p-3 text-xs text-muted-foreground">
                <p className="font-semibold text-foreground mb-1">Bio:</p>
                <p className="italic">"{selectedUser.bio}"</p>
              </div>
            )}

            {/* Details Fields */}
            <div className="mt-5 space-y-3 rounded-xl border border-border bg-background/50 p-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Account User ID:</span>
                <div className="flex items-center gap-1 font-mono text-[11px] text-foreground">
                  <span>{selectedUser.id}</span>
                  <button
                    onClick={() => handleCopy(selectedUser.id, 'User ID')}
                    className="p-1 text-muted-foreground hover:text-foreground"
                    title="Copy UUID"
                  >
                    {copiedId === selectedUser.id ? (
                      <Check className="size-3 text-emerald-400" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Registered on:</span>
                <span className="font-medium text-foreground">{formatDate(selectedUser.created_at)}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Last sign-in:</span>
                <span className="font-medium text-foreground">{formatDate(selectedUser.last_sign_in_at)}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Email confirmation:</span>
                <span className="font-medium text-foreground">{formatDate(selectedUser.email_confirmed_at)}</span>
              </div>
            </div>

            {/* Engagement Metrics */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-border bg-muted/30 p-2.5">
                <p className="text-lg font-bold text-foreground">{selectedUser.stats.uploadsCount}</p>
                <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                  <Upload className="size-3" /> Uploads
                </p>
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-2.5">
                <p className="text-lg font-bold text-foreground">{selectedUser.stats.commentsCount}</p>
                <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                  <MessageSquare className="size-3" /> Comments
                </p>
              </div>

              <div className="rounded-xl border border-border bg-muted/30 p-2.5">
                <p className="text-lg font-bold text-foreground">{selectedUser.stats.favoritesCount}</p>
                <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                  <Heart className="size-3" /> Favorites
                </p>
              </div>
            </div>

            {/* Actions in Modal */}
            <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-border">
              <Link
                href={`/user/${selectedUser.id}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-muted"
              >
                <ExternalLink className="size-3.5" />
                <span>Public profile</span>
              </Link>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const u = selectedUser
                    setSelectedUser(null)
                    setRoleModalUser(u)
                  }}
                  disabled={selectedUser.id === currentAdminId || selectedUser.is_env_admin}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium hover:bg-muted disabled:opacity-40"
                >
                  <Shield className="size-3.5" />
                  <span>{selectedUser.role === 'admin' ? 'Demote' : 'Promote'}</span>
                </button>

                <button
                  onClick={() => setSelectedUser(null)}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Role Change Confirmation Modal */}
      {roleModalUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setRoleModalUser(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl transition animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div
                className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                  roleModalUser.role === 'admin' ? 'bg-amber-500/10 text-amber-400' : 'bg-violet-500/10 text-violet-400'
                }`}
              >
                <Shield className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">
                  {roleModalUser.role === 'admin' ? 'Demote Admin Account?' : 'Promote to Administrator?'}
                </h3>
                <p className="text-xs text-muted-foreground">{roleModalUser.email}</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              {roleModalUser.role === 'admin' ? (
                <>
                  Are you sure you want to demote{' '}
                  <strong className="text-foreground">{roleModalUser.name || roleModalUser.email}</strong> to a regular user?
                  They will immediately lose access to the studio admin panel and moderation controls.
                </>
              ) : (
                <>
                  Are you sure you want to grant administrator privileges to{' '}
                  <strong className="text-foreground">{roleModalUser.name || roleModalUser.email}</strong>?
                  They will be able to access the studio dashboard, upload/moderate photos, edit categories, and view analytics.
                </>
              )}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setRoleModalUser(null)}
                className="inline-flex h-9 items-center rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRoleChange}
                disabled={Boolean(isUpdating)}
                className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-medium text-white ${
                  roleModalUser.role === 'admin' ? 'bg-amber-600 hover:bg-amber-500' : 'bg-primary hover:bg-primary/90'
                }`}
              >
                {isUpdating ? 'Updating...' : roleModalUser.role === 'admin' ? 'Demote User' : 'Grant Admin'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete User Confirmation Modal */}
      {deleteModalUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setDeleteModalUser(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-destructive/30 bg-card p-6 shadow-2xl transition animate-in fade-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-rose-500/10 text-rose-400">
                <AlertTriangle className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Delete Account?</h3>
                <p className="text-xs text-muted-foreground">{deleteModalUser.email}</p>
              </div>
            </div>

            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              This will permanently delete the account for{' '}
              <strong className="text-foreground">{deleteModalUser.name || deleteModalUser.email}</strong> from Supabase Auth
              and remove their profile record. This action cannot be undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteModalUser(null)}
                className="inline-flex h-9 items-center rounded-lg border border-border bg-card px-3.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={Boolean(isUpdating)}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-rose-600 px-4 text-xs font-medium text-white hover:bg-rose-500 disabled:opacity-50"
              >
                {isUpdating ? 'Deleting...' : 'Delete Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
