'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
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
  X,
  ZoomIn,
  LayoutGrid,
  Columns,
  ChevronDown,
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
  const [searchLimit, setSearchLimit] = useState(60);
  const [searchOffset, setSearchOffset] = useState(0);
  const [hasMoreSearch, setHasMoreSearch] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedGallery, setSelectedGallery] = useState<any | null>(null);
  const [galleryDetailsLoading, setGalleryDetailsLoading] = useState(false);
  const [loadingGalleryTitle, setLoadingGalleryTitle] = useState<string>('');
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

  // --- PREVIEW SIZING & LIGHTBOX STATE ---
  const [cardSize, setCardSize] = useState<'standard' | 'large'>('large');
  const [lightboxImage, setLightboxImage] = useState<any | null>(null);
  const [uploadToCloudinary, setUploadToCloudinary] = useState(false);

  // Prevent background scrolling when floating gallery modal or lightbox is open
  useEffect(() => {
    if (selectedGallery || galleryDetailsLoading || lightboxImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedGallery, galleryDetailsLoading, lightboxImage]);

  // Close modals on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if ((selectedGallery || galleryDetailsLoading) && !searchImporting) {
          setSelectedGallery(null);
          setGalleryDetailsLoading(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage, selectedGallery, galleryDetailsLoading, searchImporting]);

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

  const selectLandscapes = () => {
    if (!urlPreview?.images) return;
    const ids = urlPreview.images
      .filter((img: any) => (img.width && img.height ? img.width > img.height : false))
      .map((img: any) => String(img.id));
    if (ids.length === 0) {
      toast.info('No landscape photos found in this gallery');
      return;
    }
    setSelectedPhotoIds(new Set(ids));
    toast.success(`Selected ${ids.length} landscape photos`);
  };

  const selectPortraits = () => {
    if (!urlPreview?.images) return;
    const ids = urlPreview.images
      .filter((img: any) => (img.width && img.height ? img.height >= img.width : true))
      .map((img: any) => String(img.id));
    if (ids.length === 0) {
      toast.info('No portrait photos found in this gallery');
      return;
    }
    setSelectedPhotoIds(new Set(ids));
    toast.success(`Selected ${ids.length} portrait photos`);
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
          uploadToCloudinary,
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
  const handleSearch = async (
    e?: React.FormEvent,
    overrideQuery?: string,
    overrideLimit?: number
  ) => {
    if (e) e.preventDefault();
    const query = (overrideQuery ?? searchQuery).trim();
    if (!query) return;

    const limitToUse = overrideLimit ?? searchLimit;
    setSearchLoading(true);
    setSearchOffset(0);
    setHasMoreSearch(true);
    setSelectedGallery(null);

    try {
      const res = await fetch(
        `/api/pornpics/search?q=${encodeURIComponent(query)}&limit=${limitToUse}&offset=0`
      );
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Search failed');
      const results = data.results || [];
      setSearchResults(results);
      setHasMoreSearch(results.length >= limitToUse);

      if (results.length === 0) {
        toast.info(`No galleries found matching "${query}"`);
      } else {
        toast.success(`Loaded ${results.length} galleries for "${query}"`);
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to search Pornpics');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleLoadMoreSearch = async () => {
    const query = searchQuery.trim();
    if (!query || loadingMore) return;

    const nextOffset = searchOffset + searchLimit;
    setLoadingMore(true);

    try {
      const res = await fetch(
        `/api/pornpics/search?q=${encodeURIComponent(query)}&limit=${searchLimit}&offset=${nextOffset}`
      );
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to load more galleries');
      const newItems = data.results || [];

      if (newItems.length === 0) {
        setHasMoreSearch(false);
        toast.info('No more galleries available for this search');
      } else {
        setSearchResults((prev) => [...prev, ...newItems]);
        setSearchOffset(nextOffset);
        setHasMoreSearch(newItems.length >= searchLimit);
        toast.success(`Loaded +${newItems.length} more galleries!`);
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to load more');
    } finally {
      setLoadingMore(false);
    }
  };

  // Auto-browse initial galleries when search tab is first viewed
  useEffect(() => {
    if (activeTab === 'search' && searchResults.length === 0 && !searchLoading && !searchQuery) {
      const defaultTopic = 'Eva Elfie';
      setSearchQuery(defaultTopic);
      handleSearch(undefined, defaultTopic, 60);
    }
  }, [activeTab]);

  const handleInspectGallery = async (galleryUrl: string, title?: string) => {
    setLoadingGalleryTitle(title || '');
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
          uploadToCloudinary,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'Import failed');

      toast.success(`Imported ${data.importedCount} photos from "${data.galleryTitle}"!`);
      setImportHistory((prev) => [data, ...prev]);
      setSelectedGallery(null);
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
          uploadToCloudinary,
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
      <div className="flex min-h-screen w-full">
        <AdminSidebar active="/admin/pornpics" />
        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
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

                    {/* Quick Selection Buttons & View Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={selectAllPhotos}
                          className="text-xs h-8"
                        >
                          Select All ({urlPreview.imageCount})
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => selectFirstN(10)}
                          className="text-xs h-8"
                        >
                          Pick 10
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={selectLandscapes}
                          className="text-xs h-8 text-blue-400 hover:text-blue-300 border-blue-500/30 hover:bg-blue-500/10"
                        >
                          Pick Landscapes
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={selectPortraits}
                          className="text-xs h-8 text-emerald-400 hover:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/10"
                        >
                          Pick Portraits
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={deselectAllPhotos}
                          className="text-xs h-8 text-muted-foreground hover:text-foreground"
                        >
                          Clear
                        </Button>
                      </div>

                      {/* Preview Size Toggle */}
                      <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
                        <button
                          type="button"
                          onClick={() => setCardSize('large')}
                          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'large'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          Large View
                        </button>
                        <button
                          type="button"
                          onClick={() => setCardSize('standard')}
                          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'standard'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          Standard Grid
                        </button>
                      </div>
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

                    <div className="sm:col-span-2 md:col-span-3 flex items-center justify-between pt-2 border-t border-border/40">
                      <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-foreground select-none">
                        <input
                          type="checkbox"
                          checked={uploadToCloudinary}
                          onChange={(e) => setUploadToCloudinary(e.target.checked)}
                          className="rounded border-input text-pink-600 focus:ring-pink-500 size-4 cursor-pointer"
                        />
                        <span>
                          Upload to Cloudinary{' '}
                          <span className="text-muted-foreground font-normal">
                            (Unchecked = Direct Pornpics CDN mode: 100% free, instant 0.1s import, zero Cloudinary quota used)
                          </span>
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Interactive Photos Grid (Orientation & Size Aware) */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-foreground">
                        Click on any image to choose or unchoose (preserves original landscape &amp; portrait aspect ratios):
                      </span>
                      <span className="text-xs font-mono text-pink-400 font-semibold bg-pink-500/10 px-2.5 py-0.5 rounded-full border border-pink-500/20">
                        {selectedPhotoIds.size} of {urlPreview.imageCount} selected
                      </span>
                    </div>

                    <div
                      className={
                        cardSize === 'large'
                          ? 'columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4'
                          : 'columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-3'
                      }
                    >
                      {urlPreview.images.map((img: any, idx: number) => {
                        const isSelected = selectedPhotoIds.has(img.id);
                        const isLandscape =
                          img.width && img.height ? img.width > img.height : false;
                        const aspect =
                          img.width && img.height && img.width > 0 && img.height > 0
                            ? `${img.width} / ${img.height}`
                            : isLandscape
                              ? '16 / 10'
                              : '3 / 4';

                        return (
                          <div
                            key={img.id}
                            onClick={() => togglePhotoSelection(img.id)}
                            className={`group relative mb-4 break-inside-avoid rounded-2xl overflow-hidden border transition-all cursor-pointer select-none bg-muted/40 shadow-sm hover:shadow-xl ${
                              isSelected
                                ? 'border-pink-500 ring-4 ring-pink-500/30 shadow-pink-500/10'
                                : 'border-border/70 hover:border-border/90 opacity-75 hover:opacity-100'
                            }`}
                            style={{ aspectRatio: aspect }}
                          >
                            <img
                              src={img.thumbnailUrl}
                              alt={img.alt || `Photo ${idx + 1}`}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />

                            {/* Checkbox badge */}
                            <div
                              className={`absolute top-2.5 left-2.5 size-7 rounded-xl grid place-items-center transition-all ${
                                isSelected
                                  ? 'bg-pink-600 text-white shadow-lg ring-2 ring-white/30'
                                  : 'bg-black/65 text-white/80 border border-white/20 group-hover:bg-black/85'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="size-4 stroke-[3]" />
                              ) : (
                                <span className="text-[11px] font-mono font-medium">{idx + 1}</span>
                              )}
                            </div>

                            {/* Full-res Zoom Lightbox Trigger */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setLightboxImage(img);
                              }}
                              title="Inspect full resolution"
                              className="absolute top-2.5 right-2.5 size-7 rounded-xl grid place-items-center bg-black/60 hover:bg-black/90 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm shadow-md"
                            >
                              <Maximize2 className="size-3.5" />
                            </button>

                            {/* Orientation & Resolution badge */}
                            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded-lg border border-white/10 text-[10px] text-white/90 font-mono pointer-events-none">
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isLandscape ? 'bg-blue-400' : 'bg-emerald-400'
                                }`}
                              />
                              <span>{isLandscape ? 'Landscape' : 'Portrait'}</span>
                              {img.width ? (
                                <span className="text-white/60">• {img.width}x{img.height}</span>
                              ) : null}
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
              <div className="space-y-2.5">
                <form onSubmit={handleSearch} className="flex flex-wrap sm:flex-nowrap gap-2">
                  <div className="relative flex-1 min-w-[240px]">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search galleries by model, tag, or keyword (e.g. Eva Elfie, blonde, outdoor)..."
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <select
                    value={searchLimit}
                    onChange={(e) => setSearchLimit(Number(e.target.value))}
                    className="h-11 px-3 rounded-xl border border-input bg-card text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
                    title="Number of galleries to fetch per batch"
                  >
                    <option value="60">Show 60 per page</option>
                    <option value="100">Show 100 per page (Max)</option>
                    <option value="30">Show 30 per page</option>
                  </select>

                  <Button
                    type="submit"
                    disabled={searchLoading || !searchQuery.trim()}
                    className="h-11 px-6 bg-pink-600 hover:bg-pink-700 text-white font-medium"
                  >
                    {searchLoading ? (
                      <Loader2 className="size-4 animate-spin mr-1.5" />
                    ) : (
                      <Search className="size-4 mr-1.5" />
                    )}
                    Search
                  </Button>
                </form>

                {/* Popular Topics Quick-Click Pills */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
                    <Filter className="size-3" /> Popular:
                  </span>
                  {[
                    'Eva Elfie',
                    'Liya Silver',
                    'Sweetie Fox',
                    'Gia Derza',
                    'Blonde',
                    'Brunette',
                    'Teen',
                    'Milf',
                    'Asian',
                    'Russian',
                    'Redhead',
                    'Outdoor',
                    'Tattoos',
                    'Bikini',
                    'Lingerie',
                  ].map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setSearchQuery(topic);
                        handleSearch(undefined, topic);
                      }}
                      className="px-2.5 py-1 text-xs rounded-full bg-muted/60 hover:bg-pink-500/10 hover:text-pink-400 hover:border-pink-500/30 border border-border/60 transition-all text-muted-foreground font-medium"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Results Grid */}
              {searchResults.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3 bg-muted/20 p-2.5 rounded-xl border border-border/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        Showing {searchResults.length} galleries
                      </span>
                      <span className="text-[11px] text-muted-foreground font-mono bg-muted/60 px-2 py-0.5 rounded border border-border/60">
                        Query: &quot;{searchQuery}&quot;
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground hidden sm:inline">
                      Click any gallery to preview &amp; pick photos
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
                    {searchResults.map((item) => (
                      <div
                        key={item.id}
                        className="group relative rounded-2xl border border-border/80 bg-card overflow-hidden hover:border-pink-500 hover:ring-2 hover:ring-pink-500/20 transition-all cursor-pointer flex flex-col shadow-sm hover:shadow-lg"
                        onClick={() => handleInspectGallery(item.galleryUrl, item.title)}
                      >
                        <div className="aspect-[3/4] w-full overflow-hidden bg-muted relative">
                          <img
                            src={item.cover460 || item.cover300}
                            alt={item.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute top-2 right-2 bg-black/75 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] text-white font-mono">
                            ID: {item.id}
                          </div>
                        </div>
                        <div className="p-3 flex-1 flex flex-col justify-between">
                          <p className="text-xs font-medium text-foreground line-clamp-2 leading-snug group-hover:text-pink-400 transition-colors">
                            {item.title}
                          </p>
                          <div className="mt-2.5 pt-2 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                            <span className="font-mono text-[10px]">Photo Gallery</span>
                            <span className="text-pink-400 font-medium group-hover:underline flex items-center">
                              Pick Photos <ChevronRight className="size-3 ml-0.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Load More Galleries Pagination Button */}
                  {hasMoreSearch && (
                    <div className="flex flex-col items-center justify-center pt-8 pb-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        disabled={loadingMore}
                        onClick={handleLoadMoreSearch}
                        className="px-8 h-11 border-pink-500/40 text-pink-400 hover:bg-pink-500/10 hover:border-pink-500 rounded-xl font-medium shadow-sm"
                      >
                        {loadingMore ? (
                          <Loader2 className="size-4 animate-spin mr-2" />
                        ) : (
                          <ChevronDown className="size-4 mr-2" />
                        )}
                        Load More Galleries (+{searchLimit})
                      </Button>
                      <span className="text-xs text-muted-foreground mt-2 font-mono">
                        Currently viewing {searchResults.length} galleries
                      </span>
                    </div>
                  )}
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
                        className="text-xs h-8"
                      >
                        Select All
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const ids = selectedGallery.images
                            .filter((img: any) => (img.width && img.height ? img.width > img.height : false))
                            .map((img: any) => String(img.id));
                          setSearchSelectedPhotoIds(new Set(ids));
                          toast.info(`Selected ${ids.length} landscape photos`);
                        }}
                        className="text-xs h-8 text-blue-400 hover:text-blue-300 border-blue-500/30 hover:bg-blue-500/10"
                      >
                        Pick Landscapes
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const ids = selectedGallery.images
                            .filter((img: any) => (img.width && img.height ? img.height >= img.width : true))
                            .map((img: any) => String(img.id));
                          setSearchSelectedPhotoIds(new Set(ids));
                          toast.info(`Selected ${ids.length} portrait photos`);
                        }}
                        className="text-xs h-8 text-emerald-400 hover:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/10"
                      >
                        Pick Portraits
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSearchSelectedPhotoIds(new Set())}
                        className="text-xs h-8 text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </Button>
                      <Button
                        type="button"
                        onClick={handleImportSearchSelected}
                        disabled={searchImporting || searchSelectedPhotoIds.size === 0}
                        className="bg-pink-600 hover:bg-pink-700 text-white text-xs h-8 shadow-sm"
                      >
                        {searchImporting ? (
                          <Loader2 className="size-3.5 animate-spin mr-1" />
                        ) : (
                          <DownloadCloud className="size-3.5 mr-1" />
                        )}
                        Import Selected ({searchSelectedPhotoIds.size})
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedGallery(null)}
                        className="text-xs h-8"
                      >
                        Close
                      </Button>
                    </div>
                  </div>

                  {/* Photo picker grid (Orientation & Aspect Ratio Aware) */}
                  <div
                    className={
                      cardSize === 'large'
                        ? 'columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4 max-h-[600px] overflow-y-auto p-2 border border-border/40 rounded-xl bg-muted/20'
                        : 'columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-3 max-h-[600px] overflow-y-auto p-2 border border-border/40 rounded-xl bg-muted/20'
                    }
                  >
                    {selectedGallery.images.map((img: any, idx: number) => {
                      const isSelected = searchSelectedPhotoIds.has(img.id);
                      const isLandscape =
                        img.width && img.height ? img.width > img.height : false;
                      const aspect =
                        img.width && img.height && img.width > 0 && img.height > 0
                          ? `${img.width} / ${img.height}`
                          : isLandscape
                            ? '16 / 10'
                            : '3 / 4';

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
                          className={`group relative mb-3.5 break-inside-avoid rounded-2xl overflow-hidden border transition-all cursor-pointer select-none bg-muted/40 shadow-sm hover:shadow-lg ${
                            isSelected
                              ? 'border-pink-500 ring-4 ring-pink-500/30 shadow-pink-500/10'
                              : 'border-border/60 opacity-75 hover:opacity-100'
                          }`}
                          style={{ aspectRatio: aspect }}
                        >
                          <img
                            src={img.thumbnailUrl}
                            alt={img.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />

                          {/* Checkbox badge */}
                          <div
                            className={`absolute top-2 left-2 size-6 rounded-lg grid place-items-center transition-all ${
                              isSelected
                                ? 'bg-pink-600 text-white shadow-md ring-1 ring-white/30'
                                : 'bg-black/60 text-white/80 border border-white/20'
                            }`}
                          >
                            {isSelected ? <Check className="size-3.5 stroke-[3]" /> : idx + 1}
                          </div>

                          {/* Full-res Zoom Lightbox Trigger */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLightboxImage(img);
                            }}
                            title="Inspect full resolution"
                            className="absolute top-2 right-2 size-6 rounded-lg grid place-items-center bg-black/60 hover:bg-black/90 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm shadow-md"
                          >
                            <Maximize2 className="size-3" />
                          </button>

                          {/* Orientation & Resolution badge */}
                          <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 bg-black/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] text-white/90 font-mono pointer-events-none">
                            <span
                              className={`w-1 h-1 rounded-full ${
                                isLandscape ? 'bg-blue-400' : 'bg-emerald-400'
                              }`}
                            />
                            <span>{isLandscape ? 'Landscape' : 'Portrait'}</span>
                            {img.width ? <span className="text-white/60">• {img.width}x{img.height}</span> : null}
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

                <div className="flex items-center gap-2 pt-1 pb-1">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-foreground select-none">
                    <input
                      type="checkbox"
                      checked={uploadToCloudinary}
                      onChange={(e) => setUploadToCloudinary(e.target.checked)}
                      className="rounded border-input text-purple-600 focus:ring-purple-500 size-4 cursor-pointer"
                    />
                    <span>
                      Upload all photos to Cloudinary{' '}
                      <span className="text-muted-foreground font-normal">
                        (Unchecked = Direct Pornpics CDN mode: 100% free, instant import, zero Cloudinary quota used)
                      </span>
                    </span>
                  </label>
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
                  <div className="mt-4 rounded-xl border border-purple-500/30 bg-purple-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-purple-200">{channelPreview.name}</h4>
                      <p className="text-xs text-purple-300/80 mt-1">
                        Found {channelPreview.count} galleries matching this channel. Ready to import.
                      </p>
                    </div>
                    <Link
                      href={`/creator/${channelPreview.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40 text-xs font-semibold transition shrink-0"
                    >
                      View Creator
                      <ExternalLink className="size-3" />
                    </Link>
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
                  <div key={idx} className="py-3 flex items-center justify-between gap-3">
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
                    <div className="flex items-center gap-2 shrink-0">
                      {item.channel?.slug && (
                        <Link
                          href={`/creator/${item.channel.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition shadow-sm"
                        >
                          View Creator
                        </Link>
                      )}
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                        <Check className="size-3.5" /> Done
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* ================= FULL RESOLUTION LIGHTBOX MODAL ================= */}
          {lightboxImage && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in"
              onClick={() => setLightboxImage(null)}
            >
              <div
                className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
                  aria-label="Close Preview"
                >
                  <X className="size-6" />
                </button>

                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/50 shadow-2xl max-h-[80vh] flex items-center justify-center">
                  <img
                    src={lightboxImage.highResUrl || lightboxImage.thumbnailUrl}
                    alt={lightboxImage.alt || 'Full Resolution Preview'}
                    referrerPolicy="no-referrer"
                    className="max-h-[78vh] w-auto max-w-full object-contain select-none"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between w-full text-xs text-white/80 bg-white/10 px-4 py-2.5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white truncate max-w-md">
                      {lightboxImage.alt || 'Gallery Image'}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                        lightboxImage.width > lightboxImage.height
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {lightboxImage.width > lightboxImage.height ? 'Landscape' : 'Portrait'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {lightboxImage.width ? (
                      <span className="font-mono text-white/70">
                        {lightboxImage.width} x {lightboxImage.height} px
                      </span>
                    ) : null}
                    <a
                      href={lightboxImage.highResUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-pink-400 hover:text-pink-300 underline font-medium flex items-center gap-1"
                    >
                      Open Original CDN URL <ExternalLink className="size-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
          </div>
        </main>
      </div>
    </div>
  );
}
