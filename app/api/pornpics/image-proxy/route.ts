import { NextResponse } from 'next/server';
import { ProxyAgent } from 'undici';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

function getProxyDispatcher(): ProxyAgent | undefined {
  const proxyUrl =
    process.env.PORNPICS_PROXY ||
    process.env.SCRAPER_PROXY ||
    process.env.HTTPS_PROXY ||
    process.env.HTTP_PROXY ||
    process.env.ALL_PROXY ||
    null;

  if (proxyUrl) {
    try {
      return new ProxyAgent(proxyUrl);
    } catch {
      // ignore
    }
  }
  return undefined;
}

/**
 * GET /api/pornpics/image-proxy?url=<encoded_cdn_url>
 *
 * Streams image binaries from Pornpics CDN (cdni.pornpics.com)
 * with Referer and User-Agent headers to avoid hotlink blocks and CORS issues.
 *
 * Security: Only proxies requests to *.pornpics.com domains.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return NextResponse.json({ error: 'Missing "url" parameter' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(imageUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  // Security check: Only allow *.pornpics.com
  if (!parsed.hostname.endsWith('pornpics.com')) {
    return NextResponse.json({ error: 'Forbidden host' }, { status: 403 });
  }

  const dispatcher = getProxyDispatcher();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const fetchOptions: any = {
      method: 'GET',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
        'Referer': 'https://www.pornpics.com/',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      },
      redirect: 'follow',
      signal: controller.signal,
    };

    if (dispatcher) {
      fetchOptions.dispatcher = dispatcher;
    }

    const res = await fetch(imageUrl, fetchOptions);
    clearTimeout(timeoutId);

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream CDN returned status ${res.status}` },
        { status: res.status }
      );
    }

    const contentType = res.headers.get('content-type') || 'image/jpeg';
    const contentLength = res.headers.get('content-length');

    const headers: Record<string, string> = {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      'Access-Control-Allow-Origin': '*',
    };
    if (contentLength) {
      headers['Content-Length'] = contentLength;
    }

    return new Response(res.body, {
      status: 200,
      headers,
    });
  } catch (err: any) {
    clearTimeout(timeoutId);
    return NextResponse.json({ error: err.message || 'Image proxy failed' }, { status: 502 });
  }
}
