import { NextResponse } from 'next/server';

/**
 * GET /api/pornpics
 *
 * Overview and documentation for the Pornpics API endpoints.
 */
export async function GET(request: Request) {
  const host = request.headers.get('host') || 'localhost:3000';
  const protocol = request.headers.get('x-forwarded-proto') || 'http';
  const baseUrl = `${protocol}://${host}`;

  const docs = {
    name: 'Pornpics Integration API',
    status: 'online',
    version: '1.0.0',
    description: 'API service for searching galleries, extracting high-resolution images, and proxying media from pornpics.com.',
    endpoints: {
      search: {
        method: 'GET',
        path: '/api/pornpics/search',
        description: 'Search galleries by performer, tag, category, or title.',
        parameters: {
          q: 'Search query string (required)',
          limit: 'Max results (optional, default: 20, max: 60)',
          offset: 'Pagination offset (optional, default: 0)',
        },
        example: `${baseUrl}/api/pornpics/search?q=eva+elfie&limit=10`,
      },
      gallery: {
        method: 'GET',
        path: '/api/pornpics/gallery',
        description: 'Extract full gallery metadata and all 1280px high-res source images.',
        parameters: {
          url: 'Full gallery URL (e.g. https://www.pornpics.com/galleries/...)',
          slug: 'Gallery slug (alternative to url)',
        },
        example: `${baseUrl}/api/pornpics/gallery?url=https://www.pornpics.com/galleries/sample-gallery-12345/`,
      },
      pornstar: {
        method: 'GET',
        path: '/api/pornpics/pornstar',
        description: 'Fetch performer profile details and their associated galleries.',
        parameters: {
          slug: 'Pornstar slug or stage name (required, e.g. eva-elfie)',
          limit: 'Max results (optional, default: 20)',
          offset: 'Pagination offset (optional, default: 0)',
        },
        example: `${baseUrl}/api/pornpics/pornstar?slug=eva-elfie&limit=10`,
      },
      channelImport: {
        method: 'POST',
        path: '/api/admin/pornpics/import-channel',
        description: 'Import all galleries and photos from a studio channel into creators and library.',
        parameters: {
          channelUrl: 'Channel slug or URL (required, e.g. met-art)',
          maxGalleries: 'Number of galleries to import (optional, default: 3)',
          photosPerGallery: 'Photos per gallery (optional, default: 5)',
        },
      },
      imageProxy: {
        method: 'GET',
        path: '/api/pornpics/image-proxy',
        description: 'Stream images from cdni.pornpics.com bypassing hotlink blocks and CORS.',
        parameters: {
          url: 'Encoded CDN image URL (required)',
        },
        example: `${baseUrl}/api/pornpics/image-proxy?url=https://cdni.pornpics.com/460/7/776/24731876/24731876_014_67b3.jpg`,
      },
    },
  };

  return NextResponse.json(docs, {
    headers: {
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

