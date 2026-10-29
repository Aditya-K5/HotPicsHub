'use client';

import { useState, useEffect, useRef } from 'react';
import {
  DownloadCloud,
  Search,
  Layers,
  Tv,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Image as ImageIcon,
  ChevronRight,
  Filter,
  Eye,
  Check,
  CheckSquare,
  Square,
  Maximize2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav';
import { Toaster, toast } from 'sonner';

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
}

interface ModelOption {
  id: string;
  name: string;
  slug: string;
}

interface Props {
  categories: CategoryOption[];
  models: ModelOption[];
}

export function AdminPornpicsImportPage({ categories, models }: Props) {
  const [activeTab, setActiveTab] = useState<'url' | 'search' | 'channel'>('url');

  // --- DIRECT URL TAB STATE ---
  const [directUrl, setDirectUrl] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedModelId, setSelectedModelId] = useState('');
  const [urlPreview, setUrlPreview] = useState<any | null>(null);
  const [urlPreviewLoading, setUrlPreviewLoading] = useState(false);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<Set<string>>(new Set());
  const [urlImporting, setUrlImporting] = useState(false);

  // --- SEARCH TAB STATE ---
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedGallery, setSelectedGallery] = useState<any | null>(null);
  const [galleryDetailsLoading, setGalleryDetailsLoading] = useState(false);
  const [searchSelectedPhotoIds, setSearchSelectedPhotoIds] = useState<Set<string>>(new Set());
  const [searchImporting, setSearchImporting] = useState(false);

  // --- CHANNEL TAB STATE ---
  const [channelInput, setChannelInput] = useState('');
  const [channelMaxGalleries, setChannelMaxGalleries] = useState('3');
  const [channelPhotosPerGallery, setChannelPhotosPerGallery] = useState('5');
  const [channelLoading, setChannelLoading] = useState(false);
  const [channelPreview, setChannelPreview] = useState<any | null>(null);
  const [channelPreviewLoading, setChannelPreviewLoading] = useState(false);

  // --- RECENT IMPORTS LOG ---
  const [importHistory, setImportHistory] = useState<any[]>([]);

  // Auto-fetch gallery preview when a valid URL is pasted
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleUrlChange = (value: string) => {
    setDirectUrl(value);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    const trimmed = value.trim();
    if (trimmed.startsWith('http') && trimmed.includes('pornpics.com/galleries/')) {
      debounceTimerRef.current = setTimeout(() => {
        fetchDirectGallery(trimmed);
      }, 400);
    }
  };

  const fetchDirectGallery = async (urlToFetch?: string) => {
    const target = urlToFetch || directUrl.trim();
    if (!target) return;

    setUrlPreviewLoading(true);
    setUrlPreview(null);
    setSelectedPhotoIds(new Set());

    try {
      const res = await fetch(`/api/pornpics/gallery?url=${encodeURIComponent(target)}`);
      const data = await res.json();
      if (!data.success || !data.gallery) {
        throw new Error(data.error || 'Failed to fetch gallery details');
      }

      setUrlPreview(data.gallery);
      // Default: Select first 10 photos or all if fewer
      const defaultSelected = new Set<string>(data.gallery.images.slice(0, 10).map((img: any) => String(img.id)));
      setSelectedPhotoIds(defaultSelected);

      toast.success(`Loaded "${data.gallery.title}" (${data.gallery.images.length} photos)`);
    } catch (err: any) {
      toast.error(err.message || 'Error loading gallery preview');
    } finally {
      setUrlPreviewLoading(false);
    }
  };

  // Toggle selection for a photo in Direct URL mode
  const togglePhotoSelection = (id: string) => {
    setSelectedPhotoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAllPhotos = () => {
    if (!urlPreview?.images) return;
    const all = new Set<string>(urlPreview.images.map((img: any) => String(img.id)));
    setSelectedPhotoIds(all);
  };

  const deselectAllPhotos = () => {
    setSelectedPhotoIds(new Set());
  };

  const selectFirstN = (n: number) => {
    if (!urlPreview?.images) return;
    const subset = new Set<string>(urlPreview.images.slice(0, n).map((img: any) => String(img.id)));
    setSelectedPhotoIds(subset);
  };

  // Import Selected Photos in Direct URL mode
  const handleImportSelectedPhotos = async () => {
    if (!urlPreview || selectedPhotoIds.size === 0) {
      toast.error('Please select at least 1 photo to import');
      return;
    }

    setUrlImporting(true);
    try {
      const res = await fetch('/api/admin/pornpics/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          galleryUrl: urlPreview.url,
          selectedPhotoIds: Array.from(selectedPhotoIds),
          categoryId: selectedCategoryId || undefined,
          modelId: selectedModelId || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'Import failed');

      toast.success(`Successfully imported ${data.importedCount} photos!`);
      setImportHistory((prev) => [data, ...prev]);
    } catch (err: any) {
      toast.error(err.message || 'Failed to import selected photos');
    } finally {
      setUrlImporting(false);
    }
  };

  // --- SEARCH TAB HANDLERS ---
  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    try {
      const res = await fetch(`/api/pornpics/search?q=${encodeURIComponent(searchQuery.trim())}&limit=24`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Search failed');
      setSearchResults(data.results || []);
      if ((data.results || []).length === 0) {
        toast.info('No galleries found matching your query');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to search Pornpics');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleInspectGallery = async (galleryUrl: string) => {
    setGalleryDetailsLoading(true);
    setSelectedGallery(null);
    setSearchSelectedPhotoIds(new Set());

    try {
      const res = await fetch(`/api/pornpics/gallery?url=${encodeURIComponent(galleryUrl)}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to load gallery');
      setSelectedGallery(data.gallery);
      // Select first 10 by default
      const defaultSel = new Set<string>(data.gallery.images.slice(0, 10).map((img: any) => String(img.id)));
      setSearchSelectedPhotoIds(defaultSel);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load gallery details');
    } finally {
      setGalleryDetailsLoading(false);
    }
  };

  const handleImportSearchSelected = async () => {
    if (!selectedGallery || searchSelectedPhotoIds.size === 0) return;
    setSearchImporting(true);
    try {
      const res = await fetch('/api/admin/pornpics/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          galleryUrl: selectedGallery.url,
          selectedPhotoIds: Array.from(searchSelectedPhotoIds),
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'Import failed');

      toast.success(`Imported ${data.importedCount} photos from "${data.galleryTitle}"!`);
      setImportHistory((prev) => [data, ...prev]);
    } catch (err: any) {
      toast.error(err.message || 'Failed to import gallery photos');
    } finally {
      setSearchImporting(false);
    }
  };

  // --- CHANNEL TAB HANDLERS ---
  const handlePreviewChannel = async () => {
    if (!channelInput.trim()) return;
    setChannelPreviewLoading(true);
    setChannelPreview(null);
    try {
      const cleanSlug = channelInput.trim().replace(/^.*\/channels\//, '').replace(/\/.*$/, '');
      const res = await fetch(`/api/pornpics/search?q=${encodeURIComponent(cleanSlug)}&limit=6`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Channel not found');
      setChannelPreview({
        slug: cleanSlug,
        name: cleanSlug.replace(/-/g, ' ').toUpperCase(),
        galleries: data.results || [],
        count: data.count || 0,
      });
    } catch (err: any) {
      toast.error(err.message || 'Failed to fetch channel');
    } finally {
      setChannelPreviewLoading(false);
    }
  };

  const handleImportChannel = async () => {
    if (!channelInput.trim()) return;
    setChannelLoading(true);
    try {
      const res = await fetch('/api/admin/pornpics/import-channel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelUrl: channelInput.trim(),
          maxGalleries: parseInt(channelMaxGalleries, 10) || 3,
          photosPerGallery: parseInt(channelPhotosPerGallery, 10) || 5,
          categoryId: selectedCategoryId || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'Channel import failed');

      toast.success(`Imported studio channel "${data.channel?.name}" with ${data.totalPhotosImported} photos!`);
      setImportHistory((prev) => [data, ...prev]);
    } catch (err: any) {
      toast.error(err.message || 'Failed to import channel');
    } finally {
      setChannelLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" position="bottom-right" />
      <AdminMobileNav active="/admin/pornpics" />
      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar active="/admin/pornpics" />
        <main className="min-w-0 flex-1 p-5 md:p-10">
          {/* Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="grid size-9 place-items-center rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20">
                  <DownloadCloud className="size-5" />
                </div>
                <h1 className="text-3xl font-semibold tracking-tight">Pornpics Importer</h1>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Paste any gallery link to inspect all photos, choose exactly which ones to import, or batch-import studio channels.
              </p>
            </div>

            {/* Mode Tabs */}
            <div className="flex rounded-xl bg-muted/60 p-1 border border-border/40 text-xs self-start md:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('url')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition ${
                  activeTab === 'url'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Layers className="size-3.5" />
                Paste Link & Pick Photos
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('search')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition ${
                  activeTab === 'search'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Search className="size-3.5" />
                Search & Browse
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('channel')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition ${
                  activeTab === 'channel'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Tv className="size-3.5" />
                Studio / Channel
              </button>
            </div>
          </div>

          {/* ================= TAB 1: PASTE LINK & CHOOSE PHOTOS ================= */}
          {activeTab === 'url' && (
            <div className="space-y-6">
              {/* Input Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <label className="text-sm font-semibold text-foreground block mb-2">
                  Pornpics Gallery Link
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={directUrl}
                      onChange={(e) => handleUrlChange(e.target.value)}
                      placeholder="Paste gallery URL (e.g. https://www.pornpics.com/galleries/...)"
                      className="w-full h-11 px-4 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <Button
                    type="button"
                    onClick={() => fetchDirectGallery()}
                    disabled={urlPreviewLoading || !directUrl.trim()}
                    className="h-11 px-5 bg-pink-600 hover:bg-pink-700 text-white font-medium shrink-0"
                  >
                    {urlPreviewLoading ? (
                      <Loader2 className="size-4 animate-spin mr-1.5" />
                    ) : (
                      <Search className="size-4 mr-1.5" />
                    )}
                    Inspect Photos
                  </Button>
                </div>
              </div>

              {/* Photo Selector & Gallery Inspector */}
              {urlPreview && (
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-6">
                  {/* Gallery Metadata Bar */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-pink-500/10 px-2.5 py-0.5 text-xs font-semibold text-pink-400 border border-pink-500/20">
                          {urlPreview.imageCount} Photos in Gallery
                        </span>
                        {urlPreview.channel && (
                          <span className="text-xs text-muted-foreground">
                            Channel: <strong className="text-foreground">{urlPreview.channel.name}</strong>
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mt-1.5 leading-snug">
                        {urlPreview.title}
                      </h3>
                      {urlPreview.models?.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Models:{' '}
                          <span className="text-pink-400 font-medium">
                            {urlPreview.models.map((m: any) => m.name).join(', ')}
                          </span>
                        </p>
                      )}
                    </div>

                    {/* Quick Selection Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={selectAllPhotos}
                        className="text-xs h-9"
                      >
                        Select All ({urlPreview.imageCount})
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => selectFirstN(10)}
                        className="text-xs h-9"
                      >
                        Pick 10
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={deselectAllPhotos}
                        className="text-xs h-9"
                      >
                        Clear
                      </Button>
                    </div>
                  </div>

                  {/* Destination Settings (Category / Model) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 bg-muted/30 p-3.5 rounded-xl border border-border/60">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground block mb-1">
                        Target Category
                      </label>
                      <select
                        value={selectedCategoryId}
                        onChange={(e) => setSelectedCategoryId(e.target.value)}
                        className="w-full h-9 px-2.5 rounded-lg border border-input bg-background text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Auto / Default Category</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-muted-foreground block mb-1">
                        Link to Model
                      </label>
                      <select
                        value={selectedModelId}
                        onChange={(e) => setSelectedModelId(e.target.value)}
                        className="w-full h-9 px-2.5 rounded-lg border border-input bg-background text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Auto-match performer name</option>
                        {models.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-end">
                      <Button
                        type="button"
                        onClick={handleImportSelectedPhotos}
                        disabled={urlImporting || selectedPhotoIds.size === 0}
                        className="w-full h-9 bg-pink-600 hover:bg-pink-700 text-white font-medium text-xs shadow-md"
                      >
                        {urlImporting ? (
                          <Loader2 className="size-4 animate-spin mr-1.5" />
                        ) : (
                          <DownloadCloud className="size-4 mr-1.5" />
                        )}
                        Import Selected ({selectedPhotoIds.size})
                      </Button>
                    </div>
                  </div>

                  {/* Interactive Photos Grid */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-foreground">
                        Click on any image to choose or unchoose:
                      </span>
                      <span className="text-xs font-mono text-pink-400 font-semibold bg-pink-500/10 px-2.5 py-0.5 rounded-full border border-pink-500/20">
                        {selectedPhotoIds.size} of {urlPreview.imageCount} selected
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                      {urlPreview.images.map((img: any, idx: number) => {
                        const isSelected = selectedPhotoIds.has(img.id);
                        return (
                          <div
                            key={img.id}
                            onClick={() => togglePhotoSelection(img.id)}
                            className={`group relative rounded-xl overflow-hidden border transition-all cursor-pointer select-none aspect-[3/4] bg-muted ${
                              isSelected
                                ? 'border-pink-500 ring-2 ring-pink-500 shadow-lg'
                                : 'border-border/70 hover:border-border opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={img.thumbnailUrl}
                              alt={img.alt || `Photo ${idx + 1}`}
                              referrerPolicy="no-referrer"
                              className="size-full object-cover transition-transform group-hover:scale-105"
                            />

                            {/* Checkbox badge */}
                            <div
                              className={`absolute top-2 left-2 size-6 rounded-lg grid place-items-center transition-all ${
                                isSelected
                                  ? 'bg-pink-600 text-white shadow-md'
                                  : 'bg-black/60 text-white/70 border border-white/30 group-hover:bg-black/80'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="size-4 stroke-[3]" />
                              ) : (
                                <span className="text-[10px] font-mono">{idx + 1}</span>
                              )}
                            </div>

                            {/* Resolution badge */}
                            <div className="absolute bottom-1.5 right-1.5 bg-black/75 px-1.5 py-0.5 rounded text-[10px] text-white font-mono pointer-events-none">
                              {img.width ? `${img.width}x${img.height}` : `#${idx + 1}`}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 2: LIVE SEARCH & BROWSE ================= */}
          {activeTab === 'search' && (
            <div className="space-y-6">
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search galleries by model, tag, or keyword (e.g. Eva Elfie, blonde, outdoor)..."
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={searchLoading || !searchQuery.trim()}
                  className="h-11 px-5 bg-pink-600 hover:bg-pink-700 text-white"
                >
                  {searchLoading ? (
                    <Loader2 className="size-4 animate-spin mr-1" />
                  ) : (
                    <Search className="size-4 mr-1" />
                  )}
                  Search
                </Button>
              </form>

              {/* Search Results Grid */}
              {searchResults.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-muted-foreground font-mono">
                      Found {searchResults.length} galleries
                    </span>
                    <span className="text-xs text-muted-foreground">Click a gallery to choose photos</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {searchResults.map((item) => (
                      <div
                        key={item.id}
                        className="group relative rounded-xl border border-border bg-card overflow-hidden hover:border-pink-500/50 transition cursor-pointer flex flex-col"
                        onClick={() => handleInspectGallery(item.galleryUrl)}
                      >
                        <div className="aspect-[3/4] w-full overflow-hidden bg-muted">
                          <img
                            src={item.cover460 || item.cover300}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="size-full object-cover transition group-hover:scale-105"
                          />
                        </div>
                        <div className="p-2.5 flex-1 flex flex-col justify-between">
                          <p className="text-xs font-medium text-foreground line-clamp-2 leading-snug">
                            {item.title}
                          </p>
                          <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                            <span>ID: {item.id}</span>
                            <span className="text-pink-400 group-hover:underline flex items-center">
                              Choose Photos <ChevronRight className="size-3 ml-0.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Gallery Inspector & Photo Selector */}
              {selectedGallery && (
                <div className="rounded-2xl border border-pink-500/30 bg-card p-6 shadow-xl space-y-4">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                        Gallery Photo Selector
                      </span>
                      <h3 className="text-lg font-semibold text-foreground mt-1">{selectedGallery.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Total Photos: <strong className="text-foreground">{selectedGallery.imageCount}</strong>
                        {selectedGallery.models?.length > 0 && (
                          <> &bull; Models: {selectedGallery.models.map((m: any) => m.name).join(', ')}</>
                        )}
                        {selectedGallery.channel && <> &bull; Channel: {selectedGallery.channel.name}</>}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setSearchSelectedPhotoIds(
                            new Set<string>(selectedGallery.images.map((img: any) => String(img.id)))
                          )
                        }
                      >
                        Select All
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSearchSelectedPhotoIds(new Set())}
                      >
                        Clear
                      </Button>
                      <Button
                        type="button"
                        onClick={handleImportSearchSelected}
                        disabled={searchImporting || searchSelectedPhotoIds.size === 0}
                        className="bg-pink-600 hover:bg-pink-700 text-white"
                      >
                        {searchImporting ? (
                          <Loader2 className="size-4 animate-spin mr-1" />
                        ) : (
                          <DownloadCloud className="size-4 mr-1" />
                        )}
                        Import Selected ({searchSelectedPhotoIds.size})
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedGallery(null)}
                      >
                        Close
                      </Button>
                    </div>
                  </div>

                  {/* Photo picker grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5 max-h-96 overflow-y-auto p-1">
                    {selectedGallery.images.map((img: any, idx: number) => {
                      const isSelected = searchSelectedPhotoIds.has(img.id);
                      return (
                        <div
                          key={img.id}
                          onClick={() => {
                            setSearchSelectedPhotoIds((prev) => {
                              const next = new Set(prev);
                              if (next.has(img.id)) next.delete(img.id);
                              else next.add(img.id);
                              return next;
                            });
                          }}
                          className={`group relative rounded-xl overflow-hidden border transition-all cursor-pointer aspect-[3/4] bg-muted ${
                            isSelected
                              ? 'border-pink-500 ring-2 ring-pink-500 shadow-md'
                              : 'border-border/60 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={img.thumbnailUrl}
                            alt={img.alt}
                            referrerPolicy="no-referrer"
                            className="size-full object-cover"
                          />
                          <div
                            className={`absolute top-1.5 left-1.5 size-5 rounded-md grid place-items-center ${
                              isSelected ? 'bg-pink-600 text-white' : 'bg-black/60 text-white/70'
                            }`}
                          >
                            {isSelected ? <Check className="size-3.5 stroke-[3]" /> : idx + 1}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: CHANNEL / STUDIO IMPORT ================= */}
          {activeTab === 'channel' && (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm max-w-3xl">
              <h2 className="text-lg font-semibold">Import Studio / Channel</h2>
              <p className="text-xs text-muted-foreground mt-1 mb-4">
                Enter a studio or channel name (e.g. <code className="bg-muted px-1 py-0.5 rounded">met-art</code>).
                This registers the Creator profile in your database, uploads their studio logo, and batches their photo galleries into your library.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1.5">Channel Slug or Link</label>
                  <input
                    type="text"
                    value={channelInput}
                    onChange={(e) => setChannelInput(e.target.value)}
                    placeholder="met-art or https://www.pornpics.com/channels/met-art/"
                    className="w-full h-11 px-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-foreground block mb-1.5">Number of Galleries</label>
                    <select
                      value={channelMaxGalleries}
                      onChange={(e) => setChannelMaxGalleries(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="1">1 Gallery</option>
                      <option value="3">3 Galleries</option>
                      <option value="5">5 Galleries</option>
                      <option value="10">10 Galleries</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-foreground block mb-1.5">Photos per Gallery</label>
                    <select
                      value={channelPhotosPerGallery}
                      onChange={(e) => setChannelPhotosPerGallery(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="3">3 Photos</option>
                      <option value="5">5 Photos</option>
                      <option value="10">10 Photos</option>
                      <option value="20">20 Photos</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePreviewChannel}
                    disabled={channelPreviewLoading || !channelInput.trim()}
                    className="h-11 px-4"
                  >
                    {channelPreviewLoading ? (
                      <Loader2 className="size-4 animate-spin mr-1" />
                    ) : (
                      <Eye className="size-4 mr-1" />
                    )}
                    Preview Channel
                  </Button>
                  <Button
                    type="button"
                    onClick={handleImportChannel}
                    disabled={channelLoading || !channelInput.trim()}
                    className="h-11 px-6 bg-purple-600 hover:bg-purple-700 text-white font-medium"
                  >
                    {channelLoading ? (
                      <Loader2 className="size-4 animate-spin mr-1" />
                    ) : (
                      <Tv className="size-4 mr-1" />
                    )}
                    Import Entire Channel
                  </Button>
                </div>

                {channelPreview && (
                  <div className="mt-4 rounded-xl border border-purple-500/30 bg-purple-500/10 p-4">
                    <h4 className="text-sm font-semibold text-purple-200">{channelPreview.name}</h4>
                    <p className="text-xs text-purple-300/80 mt-1">
                      Found {channelPreview.count} galleries matching this channel. Ready to import.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= RECENT IMPORT HISTORY ================= */}
          {importHistory.length > 0 && (
            <div className="mt-10 rounded-2xl border border-border bg-card p-6">
              <h3 className="text-base font-semibold mb-3">Recent Imports in this Session</h3>
              <div className="divide-y divide-border">
                {importHistory.map((item, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {item.galleryTitle || item.channel?.name || 'Imported Content'}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.importedCount ? `${item.importedCount} photos imported` : ''}
                        {item.totalPhotosImported
                          ? `${item.totalPhotosImported} photos across ${item.importedGalleriesCount} galleries`
                          : ''}
                        {item.modelLinked ? ` • Linked to ${item.modelLinked}` : ''}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <Check className="size-3.5" /> Done
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
