'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  DownloadCloud,
  Search,
  Layers,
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
  Grid2X2,
  Grid3X3,
  Maximize2,
  X,
  ZoomIn,
  LayoutGrid,
  Columns,
  ChevronDown,
  Users,
  ArrowLeft,
  Tag,
  Code,
  HelpCircle,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav';
import { ModelSelector, type ModelOption as SelectorModelOption } from '@/components/model-selector';
import { Toaster, toast } from 'sonner';

const TOP_PORN_CATEGORIES = [
  { name: 'Amateur', slug: 'amateur', description: 'Real home-made and verified amateur content' },
  { name: 'Anal', slug: 'anal', description: 'Explicit back-door & anal photo shoots' },
  { name: 'Asian', slug: 'asian', description: 'Exotic Asian beauties, Japanese & Korean models' },
  { name: 'BBW', slug: 'bbw', description: 'Curvy, plus size & thick models' },
  { name: 'Big Ass', slug: 'big-ass', description: 'Curvy behinds, bubble butts & booty closeups' },
  { name: 'Big Tits', slug: 'big-tits', description: 'Huge natural & enhanced busts' },
  { name: 'Blonde', slug: 'blonde', description: 'Golden blonde babes & fair hair stunners' },
  { name: 'Blowjob', slug: 'blowjob', description: 'Oral sex & deep-throat photo shoots' },
  { name: 'Brunette', slug: 'brunette', description: 'Dark-haired vixens & natural brunettes' },
  { name: 'Cosplay', slug: 'cosplay', description: 'Anime, gaming & comic costume roleplay' },
  { name: 'Creampie', slug: 'creampie', description: 'Internal releases & messy climaxes' },
  { name: 'Cumshot', slug: 'cumshot', description: 'Facials, body shots & messy endings' },
  { name: 'Ebony', slug: 'ebony', description: 'Gorgeous Black & dark-skinned models' },
  { name: 'Fetish', slug: 'fetish', description: 'Latex, leather, stockings, high heels & feet' },
  { name: 'Hardcore', slug: 'hardcore', description: 'Explicit penetrative action and intense scenes' },
  { name: 'Hentai', slug: 'hentai', description: 'Animated & illustrated 2D/3D erotic art' },
  { name: 'Interracial', slug: 'interracial', description: 'Passionate multi-ethnic pairings' },
  { name: 'Japanese', slug: 'japanese', description: 'JAV idols, uncensored sets & cosplay' },
  { name: 'Latina', slug: 'latina', description: 'Fiery Latin, Brazilian & Hispanic stunners' },
  { name: 'Lesbian', slug: 'lesbian', description: 'Girl-on-girl passion & sensual lesbian love' },
  { name: 'Lingerie', slug: 'lingerie', description: 'Lace, silk, corsets, bras and sexy underwear' },
  { name: 'Masturbation', slug: 'masturbation', description: 'Solo play, toys, fingers and orgasms' },
  { name: 'MILF', slug: 'milf', description: 'Mature women, hot moms & experienced babes' },
  { name: 'Outdoor', slug: 'outdoor', description: 'Nature, beach, pool, woods and public places' },
  { name: 'Pantyhose', slug: 'pantyhose', description: 'Sheer tights, stockings, nylons & legs' },
  { name: 'POV', slug: 'pov', description: 'First-person viewpoint intimate experiences' },
  { name: 'Public', slug: 'public', description: 'Risky flashings & exhibitionist photo shoots' },
  { name: 'Redhead', slug: 'redhead', description: 'Natural fiery redheads & ginger beauties' },
  { name: 'Shemale', slug: 'shemale', description: 'Transgender & TS beauties with extra charm' },
  { name: 'Solo', slug: 'solo', description: 'Single model glamour, posing & tease' },
  { name: 'Striptease', slug: 'striptease', description: 'Sensual undressing & seductive tease' },
  { name: 'Tattoos', slug: 'tattoos', description: 'Inked babes, alt models & body art' },
  { name: 'Teen', slug: 'teen', description: 'Barely legal 18+ college girls & fresh faces' },
  { name: 'Threesome', slug: 'threesome', description: 'FFM, MMF and group sexual dynamic sets' },
  { name: 'Vintage', slug: 'vintage', description: 'Retro 70s, 80s & 90s classic erotica' },
  { name: 'Yoga Pants', slug: 'yoga-pants', description: 'Tight leggings, athletic wear & gym babes' },
];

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
  const [activeTab, setActiveTab] = useState<'url' | 'search'>('url');

  // --- DIRECT URL TAB STATE ---
  const [directUrl, setDirectUrl] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedModel, setSelectedModel] = useState<SelectorModelOption | null>(null);
  const [urlPreview, setUrlPreview] = useState<any | null>(null);
  const [urlPreviewLoading, setUrlPreviewLoading] = useState(false);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<Set<string>>(new Set());
  const [urlImporting, setUrlImporting] = useState(false);
  const [directMode, setDirectMode] = useState<'url' | 'html'>('url');
  const [pastedHtml, setPastedHtml] = useState('');
  const [showProxyInfo, setShowProxyInfo] = useState(false);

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
  const [searchModel, setSearchModel] = useState<SelectorModelOption | null>(null);
  const [searchCategoryId, setSearchCategoryId] = useState('');
  const [searchImporting, setSearchImporting] = useState(false);

  // --- PORNSTARS DIRECTORY STATE (https://www.pornpics.com/pornstars/) ---
  const [pornstars, setPornstars] = useState<any[]>([]);
  const [pornstarsLoading, setPornstarsLoading] = useState(false);
  const [pornstarsPage, setPornstarsPage] = useState(1);
  const [hasMorePornstars, setHasMorePornstars] = useState(true);
  const [loadingMorePornstars, setLoadingMorePornstars] = useState(false);
  const [browseView, setBrowseView] = useState<'pornstars' | 'categories' | 'galleries'>('pornstars');
  const [selectedPornstarName, setSelectedPornstarName] = useState<string>('');
  const [selectedCategoryName, setSelectedCategoryName] = useState<string>('');
  const [categoryFilterQuery, setCategoryFilterQuery] = useState<string>('');

  // --- RECENT IMPORTS LOG ---
  const [importHistory, setImportHistory] = useState<any[]>([]);

  // --- PREVIEW SIZING & LIGHTBOX STATE ---
  const [cardSize, setCardSize] = useState<'compact' | 'standard' | 'large'>('standard');
  const [lightboxImage, setLightboxImage] = useState<any | null>(null);
  const [uploadToCloudinary, setUploadToCloudinary] = useState(false);
  const [importAsCarousel, setImportAsCarousel] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('hph_admin_pornpics_grid_size') as 'compact' | 'standard' | 'large';
      if (saved === 'compact' || saved === 'standard' || saved === 'large') {
        setCardSize(saved);
      }
    } catch {}
  }, []);

  const handleCardSizeChange = (size: 'compact' | 'standard' | 'large') => {
    setCardSize(size);
    try {
      localStorage.setItem('hph_admin_pornpics_grid_size', size);
    } catch {}
  };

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

  const handleParsePastedHtml = async () => {
    const raw = pastedHtml.trim();
    if (!raw) {
      toast.error('Please paste the gallery page HTML source first');
      return;
    }

    setUrlPreviewLoading(true);
    setUrlPreview(null);
    setSelectedPhotoIds(new Set());

    try {
      const res = await fetch('/api/pornpics/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          html: raw,
          url: directUrl.trim() || 'https://www.pornpics.com/',
        }),
      });

      const data = await res.json();
      if (!data.success || !data.gallery) {
        throw new Error(data.error || 'Failed to parse gallery HTML source');
      }

      setUrlPreview(data.gallery);
      if (data.gallery.url && !directUrl) {
        setDirectUrl(data.gallery.url);
      }
      const defaultSelected = new Set<string>(
        data.gallery.images.slice(0, 10).map((img: any) => String(img.id))
      );
      setSelectedPhotoIds(defaultSelected);
      toast.success(
        `Loaded "${data.gallery.title}" (${data.gallery.images.length} photos) from HTML!`
      );
    } catch (err: any) {
      toast.error(err.message || 'Error parsing gallery HTML');
    } finally {
      setUrlPreviewLoading(false);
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
      const msg = err.message || 'Error loading gallery preview';
      toast.error(msg);
      if (msg.includes('blocked') || msg.includes('Datacenter') || msg.includes('fetch failed')) {
        setShowProxyInfo(true);
      }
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
          galleryData: urlPreview,
          selectedPhotoIds: Array.from(selectedPhotoIds),
          categoryId: selectedCategoryId || undefined,
          modelId: selectedModel?.id || undefined,
          uploadToCloudinary,
          importAsCarousel,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'Import failed');

      toast.success(
        data.importAsCarousel
          ? `Imported carousel post with ${data.photosCount || selectedPhotoIds.size} photos!`
          : `Successfully imported ${data.importedCount} photos!`
      );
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
    if (!query) {
      setBrowseView('pornstars');
      if (pornstars.length === 0) loadPornstars(1);
      return;
    }

    const limitToUse = overrideLimit ?? searchLimit;
    setBrowseView('galleries');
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
      const msg = err.message || 'Failed to search Pornpics';
      toast.error(msg);
      if (msg.includes('blocked') || msg.includes('Datacenter') || msg.includes('fetch failed')) {
        setShowProxyInfo(true);
      }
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

  const loadPornstars = async (page = 1) => {
    if (page === 1) {
      setPornstarsLoading(true);
    } else {
      setLoadingMorePornstars(true);
    }

    try {
      const res = await fetch(`/api/pornpics/pornstars?page=${page}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed to load pornstars');

      const items = data.pornstars || [];
      if (page === 1) {
        setPornstars(items);
        setBrowseView('pornstars');
      } else {
        setPornstars((prev) => [...prev, ...items]);
      }
      setPornstarsPage(page);
      setHasMorePornstars(data.hasMore !== false && items.length > 0);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load pornstars from Pornpics');
    } finally {
      setPornstarsLoading(false);
      setLoadingMorePornstars(false);
    }
  };

  // Auto-browse pornstars directory from https://www.pornpics.com/pornstars/ by default
  useEffect(() => {
    if (activeTab === 'search' && pornstars.length === 0 && !pornstarsLoading && !searchQuery) {
      loadPornstars(1);
    }
  }, [activeTab]);

  const handleSelectPornstar = (star: any) => {
    setSelectedPornstarName(star.name);
    setSearchQuery(star.name);
    setBrowseView('galleries');
    handleSearch(undefined, star.name, 60);
  };

  const handleBackToPornstars = () => {
    setBrowseView('pornstars');
    setSearchQuery('');
    setSelectedPornstarName('');
  };

  const handleSelectCategory = (categoryName: string) => {
    setSelectedCategoryName(categoryName);
    setSelectedPornstarName('');
    setSearchQuery(categoryName);
    setBrowseView('galleries');
    handleSearch(undefined, categoryName, 60);
  };

  const handleBackToCategories = () => {
    setBrowseView('categories');
    setSearchQuery('');
    setSelectedCategoryName('');
  };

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
          galleryData: selectedGallery,
          selectedPhotoIds: Array.from(searchSelectedPhotoIds),
          categoryId: searchCategoryId || undefined,
          modelId: searchModel?.id || undefined,
          uploadToCloudinary,
          importAsCarousel,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || 'Import failed');

      toast.success(
        data.importAsCarousel
          ? `Imported carousel post (${data.photosCount || searchSelectedPhotoIds.size} photos) from "${data.galleryTitle}"!`
          : `Imported ${data.importedCount} photos from "${data.galleryTitle}"!`
      );
      setImportHistory((prev) => [data, ...prev]);
      setSelectedGallery(null);
    } catch (err: any) {
      toast.error(err.message || 'Failed to import gallery photos');
    } finally {
      setSearchImporting(false);
    }
  };

  const dbCategorySlugs = new Set(categories.map((c) => c.slug.toLowerCase()));

  const allCategories = [
    ...TOP_PORN_CATEGORIES,
    ...categories
      .filter((c) => !TOP_PORN_CATEGORIES.some((tc) => tc.slug.toLowerCase() === c.slug.toLowerCase()))
      .map((c) => ({
        name: c.name,
        slug: c.slug,
        description: `Database category: ${c.name}`,
      })),
  ];

  const filteredCategories = categoryFilterQuery.trim()
    ? allCategories.filter((c) =>
        c.name.toLowerCase().includes(categoryFilterQuery.toLowerCase().trim())
      )
    : allCategories;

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
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Pornpics Remote Importer</h1>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Automated gallery scraping, channel feeds, and remote asset ingestion.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Paste any gallery link to inspect all photos, choose exactly which ones to import, or search & browse galleries.
              </p>
            </div>

            {/* Mode Tabs */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setShowProxyInfo((prev) => !prev)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border/60 bg-card text-xs font-medium text-muted-foreground hover:text-foreground hover:border-pink-500/40 transition shadow-sm"
                title="Proxy & Deployment Troubleshooting"
              >
                <ShieldAlert className="size-3.5 text-amber-400" />
                <span>Cloud Proxy Info</span>
              </button>
              <div className="flex rounded-xl bg-muted/60 p-1 border border-border/40 text-xs">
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
            </div>
            </div>
          </div>

          {/* Cloud Hosting / Proxy Notice Banner */}
          {showProxyInfo && (
            <div className="mb-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-amber-200 shadow-md animate-in fade-in duration-200">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="rounded-xl bg-amber-500/20 p-2 text-amber-400 mt-0.5 shrink-0 border border-amber-500/30">
                    <ShieldAlert className="size-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-amber-300">
                      Cloud Datacenter Block Detected (Vercel &amp; AWS IP Restrictions)
                    </h4>
                    <p className="text-xs text-amber-200/90 leading-relaxed max-w-3xl">
                      Target adult networks like Pornpics frequently drop direct inbound connections from major cloud provider datacenters (like Vercel &amp; AWS), which causes Node.js <em>&quot;fetch failed&quot;</em> errors on your deployed production site.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('url');
                          setDirectMode('html');
                          setShowProxyInfo(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold shadow-sm transition"
                      >
                        <Code className="size-3.5" />
                        Use Paste HTML Source (Instant &amp; 100% Free)
                      </button>
                      <div className="text-xs text-amber-300/80 font-mono">
                        Or set <code className="bg-black/40 px-1.5 py-0.5 rounded text-amber-200 font-bold">PORNPICS_PROXY</code> or <code className="bg-black/40 px-1.5 py-0.5 rounded text-amber-200 font-bold">SCRAPERAPI_KEY</code> in Vercel Environment Variables
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowProxyInfo(false)}
                  className="rounded-lg p-1.5 text-amber-400 hover:bg-amber-500/20 hover:text-amber-200 transition shrink-0"
                  aria-label="Dismiss notice"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
          )}

          {/* ================= TAB 1: PASTE LINK & CHOOSE PHOTOS ================= */}
          {activeTab === 'url' && (
            <div className="space-y-6">
              {/* Input Card */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
                  <div className="flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/40">
                    <button
                      type="button"
                      onClick={() => setDirectMode('url')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        directMode === 'url'
                          ? 'bg-background text-foreground shadow-sm font-semibold'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Paste Gallery URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setDirectMode('html')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        directMode === 'html'
                          ? 'bg-pink-600 text-white shadow-sm font-semibold'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Code className="size-3.5" />
                      Paste HTML Source
                      <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded font-mono font-medium">
                        100% Free / No Proxy
                      </span>
                    </button>
                  </div>

                  <span className="text-xs text-muted-foreground hidden md:inline">
                    {directMode === 'url' ? 'Direct URL scraper mode' : 'Bypasses Cloudflare & datacenter IP blocks completely'}
                  </span>
                </div>

                {directMode === 'url' ? (
                  <div>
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
                ) : (
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <label className="text-sm font-semibold text-foreground">
                        Gallery Page HTML Source
                      </label>
                      <span className="text-xs text-muted-foreground">
                        In your browser: Open gallery &rarr; Press <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[11px] border border-border">Ctrl+U</kbd> &rarr; Copy All (<kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[11px] border border-border">Ctrl+A</kbd>, <kbd className="px-1.5 py-0.5 rounded bg-muted font-mono text-[11px] border border-border">Ctrl+C</kbd>) &rarr; Paste here
                      </span>
                    </div>
                    <textarea
                      value={pastedHtml}
                      onChange={(e) => setPastedHtml(e.target.value)}
                      placeholder="Paste raw Pornpics gallery page source HTML here..."
                      rows={6}
                      className="w-full p-3 rounded-xl border border-input bg-background text-xs font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
                    />
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">
                        Extracts all 1280px images, models, categories &amp; tags with zero network blocks.
                      </p>
                      <Button
                        type="button"
                        onClick={handleParsePastedHtml}
                        disabled={urlPreviewLoading || !pastedHtml.trim()}
                        className="h-10 px-5 bg-pink-600 hover:bg-pink-700 text-white font-medium text-xs rounded-xl shadow-md"
                      >
                        {urlPreviewLoading ? (
                          <Loader2 className="size-3.5 animate-spin mr-1.5" />
                        ) : (
                          <Check className="size-3.5 mr-1.5" />
                        )}
                        Parse &amp; Inspect Photos
                      </Button>
                    </div>
                  </div>
                )}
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
                            Creator: <strong className="text-foreground">{urlPreview.channel.name}</strong>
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
                          onClick={() => handleCardSizeChange('large')}
                          className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'large'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          title="Large View (1-4 cols)"
                        >
                          <Square className="size-3" />
                          Large View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCardSizeChange('standard')}
                          className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'standard'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          title="Standard Grid (2-6 cols)"
                        >
                          <Grid2X2 className="size-3" />
                          Standard Grid
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCardSizeChange('compact')}
                          className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'compact'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          title="Compact Grid (3-8 cols)"
                        >
                          <Grid3X3 className="size-3" />
                          Compact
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
                        className="w-full h-11 px-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-ring/10"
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
                        Show Under Pornstar <span className="font-normal opacity-75">(Optional — auto-matches if empty)</span>
                      </label>
                      <ModelSelector
                        value={selectedModel}
                        onChange={setSelectedModel}
                        placeholder="Auto-match or select pornstar..."
                      />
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

                    <div className="sm:col-span-2 md:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/40">
                      <label className="flex items-center gap-2 text-xs font-medium cursor-pointer text-foreground select-none">
                        <input
                          type="checkbox"
                          checked={importAsCarousel}
                          onChange={(e) => setImportAsCarousel(e.target.checked)}
                          className="rounded border-input text-pink-600 focus:ring-pink-500 size-4 cursor-pointer"
                        />
                        <span>
                          Import as Carousel{' '}
                          <span className="text-muted-foreground font-normal">
                            (Group selected photos into 1 multi-photo carousel post)
                          </span>
                        </span>
                      </label>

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
                            (Unchecked = Direct CDN mode, instant 0.1s import)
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
                          : cardSize === 'compact'
                            ? 'columns-2 sm:columns-3 md:columns-5 lg:columns-6 xl:columns-8 gap-2'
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

                {/* Search / Directory Mode Selector */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setBrowseView('pornstars');
                        if (pornstars.length === 0) loadPornstars(1);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        browseView === 'pornstars'
                          ? 'bg-pink-600 text-white shadow-sm'
                          : 'bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <Users className="size-3.5" />
                      Browse Top Pornstars
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setBrowseView('categories');
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        browseView === 'categories'
                          ? 'bg-pink-600 text-white shadow-sm'
                          : 'bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <Layers className="size-3.5" />
                      Top Porn Categories
                    </button>

                    {searchResults.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setBrowseView('galleries')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          browseView === 'galleries'
                            ? 'bg-pink-600 text-white shadow-sm'
                            : 'bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`}
                      >
                        <ImageIcon className="size-3.5" />
                        Galleries {selectedCategoryName ? `(${selectedCategoryName})` : selectedPornstarName ? `(${selectedPornstarName})` : `(${searchResults.length})`}
                      </button>
                    )}
                  </div>

                  {browseView === 'galleries' && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={selectedCategoryName ? handleBackToCategories : handleBackToPornstars}
                      className="text-xs h-8 text-pink-400 hover:text-pink-300 hover:bg-pink-500/10"
                    >
                      <ArrowLeft className="size-3.5 mr-1" />
                      {selectedCategoryName ? 'Back to Categories' : 'Back to Top Pornstars'}
                    </Button>
                  )}
                </div>
              </div>

              {/* Top Pornstars Directory Grid (https://www.pornpics.com/pornstars/) */}
              {browseView === 'pornstars' && (
                <div>
                  <div className="flex items-center justify-between mb-3 bg-muted/20 p-2.5 rounded-xl border border-border/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        Top Pornstars Directory
                      </span>
                      <a
                        href="https://www.pornpics.com/pornstars/"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-pink-400 hover:underline flex items-center gap-1 font-mono bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/20"
                      >
                        https://www.pornpics.com/pornstars/ <ExternalLink className="size-2.5" />
                      </a>
                    </div>
                    <span className="text-xs text-muted-foreground hidden sm:inline">
                      Click any model to preview &amp; import their photo galleries
                    </span>
                  </div>

                  {pornstarsLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-3">
                      <Loader2 className="size-8 animate-spin text-pink-500" />
                      <p className="text-sm font-medium text-foreground">Loading pornstars from pornpics.com/pornstars/...</p>
                      <p className="text-xs text-muted-foreground">Connecting to Pornpics directory</p>
                    </div>
                  ) : pornstars.length > 0 ? (
                    <>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
                        {pornstars.map((star) => (
                          <div
                            key={star.id}
                            className="group relative rounded-2xl border border-border/80 bg-card overflow-hidden hover:border-pink-500 hover:ring-2 hover:ring-pink-500/20 transition-all cursor-pointer flex flex-col shadow-sm hover:shadow-lg"
                            onClick={() => handleSelectPornstar(star)}
                          >
                            <div className="aspect-[3/4] w-full overflow-hidden bg-muted relative">
                              <img
                                src={star.image}
                                alt={star.name}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              {star.country && (
                                <div className="absolute top-2 left-2 bg-black/75 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] text-white font-mono font-semibold">
                                  {star.country}
                                </div>
                              )}
                              <div className="absolute top-2 right-2 bg-black/75 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] text-pink-300 font-mono">
                                ID: {star.id}
                              </div>
                            </div>
                            <div className="p-3 flex-1 flex flex-col justify-between">
                              <p className="text-xs font-semibold text-foreground line-clamp-1 leading-snug group-hover:text-pink-400 transition-colors">
                                {star.name}
                              </p>
                              <div className="mt-2.5 pt-2 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                                <span className="font-mono text-[10px] text-pink-400 font-medium">
                                  {star.galleryCount ? `${star.galleryCount.toLocaleString()} galleries` : 'Galleries'}
                                </span>
                                <span className="text-pink-400 font-medium group-hover:underline flex items-center text-[10px]">
                                  Browse <ChevronRight className="size-3 ml-0.5" />
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Pagination for pornstars */}
                      {hasMorePornstars && (
                        <div className="flex flex-col items-center justify-center pt-8 pb-4">
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            disabled={loadingMorePornstars}
                            onClick={() => loadPornstars(pornstarsPage + 1)}
                            className="px-8 h-11 border-pink-500/40 text-pink-400 hover:bg-pink-500/10 hover:border-pink-500 rounded-xl font-medium shadow-sm"
                          >
                            {loadingMorePornstars ? (
                              <Loader2 className="size-4 animate-spin mr-2" />
                            ) : (
                              <ChevronDown className="size-4 mr-2" />
                            )}
                            Load More Pornstars (+40)
                          </Button>
                          <span className="text-xs text-muted-foreground mt-2 font-mono">
                            Viewing {pornstars.length} models from pornpics.com/pornstars/
                          </span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-16 bg-muted/20 rounded-2xl border border-dashed border-border/60">
                      <p className="text-sm font-medium text-foreground">No pornstars found</p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => loadPornstars(1)}
                        className="mt-3 text-xs"
                      >
                        Try Loading Again
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Top Porn Categories Directory Grid */}
              {browseView === 'categories' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-muted/20 p-3 rounded-xl border border-border/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                        <Layers className="size-4 text-pink-500" /> Top Porn Categories
                      </span>
                      <span className="text-[11px] text-muted-foreground font-mono bg-muted/60 px-2 py-0.5 rounded border border-border/60">
                        {filteredCategories.length} categories available
                      </span>
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                      <input
                        type="text"
                        value={categoryFilterQuery}
                        onChange={(e) => setCategoryFilterQuery(e.target.value)}
                        placeholder="Filter categories (e.g. Asian, MILF)..."
                        className="w-full h-8 pl-8 pr-3 rounded-lg border border-input bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                      />
                      {categoryFilterQuery && (
                        <button
                          type="button"
                          onClick={() => setCategoryFilterQuery('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          <X className="size-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                    {filteredCategories.map((cat) => {
                      const isDbCategory = dbCategorySlugs.has(cat.slug.toLowerCase());
                      return (
                        <div
                          key={cat.slug}
                          onClick={() => handleSelectCategory(cat.name)}
                          className="group relative rounded-xl border border-border/80 bg-card p-4 hover:border-pink-500 hover:ring-2 hover:ring-pink-500/20 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="size-7 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20 grid place-items-center group-hover:bg-pink-600 group-hover:text-white transition-colors">
                                <Tag className="size-3.5" />
                              </span>
                              {isDbCategory && (
                                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                                  Synced
                                </span>
                              )}
                            </div>
                            <h4 className="text-xs font-semibold text-foreground group-hover:text-pink-400 transition-colors line-clamp-1">
                              {cat.name}
                            </h4>
                            <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                              {cat.description || 'Explore top rated galleries and photos'}
                            </p>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-border/40 flex items-center justify-between text-[11px] text-pink-400 font-medium group-hover:underline">
                            <span>Browse Galleries</span>
                            <ChevronRight className="size-3" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Search Results Grid */}
              {browseView === 'galleries' && searchResults.length > 0 && (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3 bg-muted/20 p-2.5 rounded-xl border border-border/50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        Showing {searchResults.length} galleries
                      </span>
                      <span className="text-[11px] text-muted-foreground font-mono bg-muted/60 px-2 py-0.5 rounded border border-border/60">
                        Query: &quot;{searchQuery}&quot;
                      </span>
                    </div>

                    {/* Search Results Grid View Option */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground hidden md:inline">Grid:</span>
                      <div className="flex items-center gap-1 bg-muted/60 p-0.5 rounded-lg border border-border/60">
                        <button
                          type="button"
                          onClick={() => handleCardSizeChange('large')}
                          className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'large'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          title="Large Grid (1-4 cols)"
                        >
                          <Square className="size-3" />
                          <span className="hidden sm:inline">Large</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCardSizeChange('standard')}
                          className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'standard'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          title="Standard Grid (2-6 cols)"
                        >
                          <Grid2X2 className="size-3" />
                          <span className="hidden sm:inline">Standard</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCardSizeChange('compact')}
                          className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition-all ${
                            cardSize === 'compact'
                              ? 'bg-pink-600 text-white shadow-sm'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          title="Compact Grid (3-8 cols)"
                        >
                          <Grid3X3 className="size-3" />
                          <span className="hidden sm:inline">Compact</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div
                    className={
                      cardSize === 'large'
                        ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
                        : cardSize === 'compact'
                          ? 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 gap-2.5'
                          : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5'
                    }
                  >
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
                        {item.galleryTitle || 'Imported Content'}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.importedCount ? `${item.importedCount} photos imported` : ''}
                        {item.modelLinked ? ` • Linked to ${item.modelLinked}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                        <Check className="size-3.5" /> Done
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* ================= FLOATING GALLERY INSPECTOR MODAL ================= */}
          {(selectedGallery || galleryDetailsLoading) && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 overflow-hidden animate-in fade-in duration-200"
              onClick={() => {
                if (!searchImporting) {
                  setSelectedGallery(null);
                  setGalleryDetailsLoading(false);
                }
              }}
            >
              <div
                className="relative w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl border border-pink-500/40 bg-card text-card-foreground shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                {galleryDetailsLoading && !selectedGallery ? (
                  <div className="flex flex-col h-full min-h-[380px]">
                    {/* Loading Modal Header */}
                    <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-muted/20">
                      <div className="flex items-center gap-3">
                        <div className="grid size-9 place-items-center rounded-xl bg-pink-500/10 text-pink-500 border border-pink-500/20">
                          <DownloadCloud className="size-5 animate-pulse" />
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-pink-400 uppercase tracking-wider">
                            Loading Gallery Photos
                          </span>
                          <h3 className="text-base font-semibold text-foreground line-clamp-1">
                            {loadingGalleryTitle || 'Pornpics Gallery'}
                          </h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setGalleryDetailsLoading(false);
                          setSelectedGallery(null);
                        }}
                        className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        aria-label="Close"
                      >
                        <X className="size-5" />
                      </button>
                    </div>

                    {/* Loading Modal Body */}
                    <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                      <div className="relative mb-4">
                        <div className="size-16 rounded-2xl bg-pink-500/10 border border-pink-500/30 grid place-items-center animate-pulse">
                          <Loader2 className="size-8 text-pink-500 animate-spin" />
                        </div>
                      </div>
                      <h4 className="text-base font-medium text-foreground">
                        Fetching High-Resolution Photos...
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground max-w-sm">
                        Retrieving gallery images, performer tags, orientation data, and high-resolution sources from Pornpics.
                      </p>
                      <div className="mt-6 flex items-center gap-2 text-xs font-mono text-pink-400/80 bg-pink-500/5 px-3 py-1.5 rounded-lg border border-pink-500/10">
                        <span className="size-1.5 rounded-full bg-pink-500 animate-ping" />
                        Connecting to Pornpics...
                      </div>
                    </div>
                  </div>
                ) : selectedGallery ? (
                  <div className="flex flex-col h-full max-h-[92vh]">
                    {/* Modal Header */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border px-6 py-4 bg-muted/20 shrink-0">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-pink-400 uppercase tracking-wider">
                            Gallery Photo Selector
                          </span>
                          <span className="rounded-full bg-pink-500/10 px-2 py-0.5 text-[11px] font-medium text-pink-400 border border-pink-500/20">
                            {selectedGallery.imageCount || selectedGallery.images?.length || 0} Photos
                          </span>
                          {selectedGallery.channel && (
                            <span className="text-xs text-muted-foreground hidden sm:inline">
                              &bull; Channel: <strong className="text-foreground">{selectedGallery.channel.name}</strong>
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mt-1 line-clamp-1 leading-snug">
                          {selectedGallery.title}
                        </h3>
                        {selectedGallery.models?.length > 0 && (
                          <p className="text-xs text-muted-foreground mt-0.5 truncate">
                            Models:{' '}
                            <span className="text-pink-400 font-medium">
                              {selectedGallery.models.map((m: any) => m.name).join(', ')}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {/* Grid view selector in modal */}
                        <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border border-border/60">
                          <button
                            type="button"
                            onClick={() => handleCardSizeChange('large')}
                            className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md font-medium transition-all ${
                              cardSize === 'large'
                                ? 'bg-pink-600 text-white shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                            title="Large View"
                          >
                            <Square className="size-3" />
                            Large
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCardSizeChange('standard')}
                            className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md font-medium transition-all ${
                              cardSize === 'standard'
                                ? 'bg-pink-600 text-white shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                            title="Standard Grid"
                          >
                            <Grid2X2 className="size-3" />
                            Standard
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCardSizeChange('compact')}
                            className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md font-medium transition-all ${
                              cardSize === 'compact'
                                ? 'bg-pink-600 text-white shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                            title="Compact Grid"
                          >
                            <Grid3X3 className="size-3" />
                            Compact
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedGallery(null)}
                          disabled={searchImporting}
                          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-50"
                          aria-label="Close modal"
                        >
                          <X className="size-5" />
                        </button>
                      </div>
                    </div>

                    {/* Quick Selection Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 px-6 py-2.5 bg-muted/40 border-b border-border/60 shrink-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setSearchSelectedPhotoIds(
                              new Set<string>(selectedGallery.images.map((img: any) => String(img.id)))
                            )
                          }
                          className="text-xs h-7 px-2.5"
                        >
                          Select All ({selectedGallery.images?.length || 0})
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const ids = selectedGallery.images
                              .slice(0, 10)
                              .map((img: any) => String(img.id));
                            setSearchSelectedPhotoIds(new Set(ids));
                          }}
                          className="text-xs h-7 px-2.5"
                        >
                          Pick 10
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
                          className="text-xs h-7 px-2.5 text-blue-400 hover:text-blue-300 border-blue-500/30 hover:bg-blue-500/10"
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
                          className="text-xs h-7 px-2.5 text-emerald-400 hover:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/10"
                        >
                          Pick Portraits
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setSearchSelectedPhotoIds(new Set())}
                          className="text-xs h-7 px-2.5 text-muted-foreground hover:text-foreground"
                        >
                          Clear
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">
                          Selected: <strong className="text-pink-400">{searchSelectedPhotoIds.size}</strong> of {selectedGallery.images?.length || 0}
                        </span>
                      </div>
                    </div>

                    {/* Destination Pornstar & Category Bar */}
                    <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-3 px-6 py-3 bg-muted/25 border-b border-border/60 shrink-0">
                      <div>
                        <label className="text-xs font-medium text-muted-foreground block mb-1">
                          Show Under Pornstar <span className="font-normal opacity-75">(Optional — auto-matches if empty)</span>
                        </label>
                        <ModelSelector
                          value={searchModel}
                          onChange={setSearchModel}
                          placeholder="Auto-match performer or select pornstar..."
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground block mb-1">
                          Target Category <span className="font-normal opacity-75">(Optional)</span>
                        </label>
                        <select
                          value={searchCategoryId}
                          onChange={(e) => setSearchCategoryId(e.target.value)}
                          className="w-full h-11 px-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-ring/10"
                        >
                          <option value="">Auto / Default Category</option>
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Photo picker grid (Orientation & Aspect Ratio Aware) */}
                    <div className="flex-1 overflow-y-auto p-4 sm:p-6 min-h-[300px]">
                      <div
                        className={
                          cardSize === 'large'
                            ? 'columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4'
                            : cardSize === 'compact'
                              ? 'columns-2 sm:columns-3 md:columns-5 lg:columns-6 xl:columns-8 gap-2.5'
                              : 'columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-3.5'
                        }
                      >
                        {selectedGallery.images.map((img: any, idx: number) => {
                          const isSelected = searchSelectedPhotoIds.has(String(img.id));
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
                                const idStr = String(img.id);
                                setSearchSelectedPhotoIds((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(idStr)) next.delete(idStr);
                                  else next.add(idStr);
                                  return next;
                                });
                              }}
                              className={`group relative mb-3.5 break-inside-avoid rounded-2xl overflow-hidden border transition-all cursor-pointer select-none bg-muted/40 shadow-sm hover:shadow-lg ${
                                isSelected
                                  ? 'border-pink-500 ring-4 ring-pink-500/30 shadow-pink-500/10'
                                  : 'border-border/60 opacity-80 hover:opacity-100'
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
                                <ZoomIn className="size-3.5" />
                              </button>

                              {/* Orientation & Resolution badge */}
                              <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 bg-black/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] text-white/90 font-mono pointer-events-none">
                                <span
                                  className={`w-1 h-1 rounded-full ${
                                    isLandscape ? 'bg-blue-400' : 'bg-emerald-400'
                                  }`}
                                />
                                <span>{isLandscape ? 'Landscape' : 'Portrait'}</span>
                                {img.width ? <span className="text-white/60">&bull; {img.width}x{img.height}</span> : null}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Modal Sticky Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-3.5 bg-card/95 backdrop-blur-sm shrink-0">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="text-xs text-muted-foreground">
                          Ready to import <strong className="text-foreground">{searchSelectedPhotoIds.size}</strong> photos
                        </span>
                        <label className="flex items-center gap-1.5 text-xs font-medium cursor-pointer text-foreground select-none">
                          <input
                            type="checkbox"
                            checked={importAsCarousel}
                            onChange={(e) => setImportAsCarousel(e.target.checked)}
                            className="rounded border-input text-pink-600 focus:ring-pink-500 size-3.5 cursor-pointer"
                          />
                          <span>Import as Carousel</span>
                        </label>
                        <label className="flex items-center gap-1.5 text-xs font-medium cursor-pointer text-foreground select-none">
                          <input
                            type="checkbox"
                            checked={uploadToCloudinary}
                            onChange={(e) => setUploadToCloudinary(e.target.checked)}
                            className="rounded border-input text-pink-600 focus:ring-pink-500 size-3.5 cursor-pointer"
                          />
                          <span>Upload to Cloudinary</span>
                        </label>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedGallery(null)}
                          disabled={searchImporting}
                          className="text-xs h-9 px-4 rounded-xl"
                        >
                          Close
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          onClick={handleImportSearchSelected}
                          disabled={searchSelectedPhotoIds.size === 0 || searchImporting}
                          className="bg-pink-600 hover:bg-pink-700 text-white text-xs h-9 px-5 rounded-xl shadow-md font-medium"
                        >
                          {searchImporting ? (
                            <>
                              <Loader2 className="size-3.5 animate-spin mr-1.5" />
                              Importing...
                            </>
                          ) : (
                            <>
                              <DownloadCloud className="size-3.5 mr-1.5" />
                              Import Selected ({searchSelectedPhotoIds.size})
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          )}

          {/* ================= FULL RESOLUTION LIGHTBOX MODAL ================= */}
          {lightboxImage && (
            <div
              className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in"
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
