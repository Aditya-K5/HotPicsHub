import { NextResponse } from 'next/server';
import https from 'node:https';
import { Readable } from 'node:stream';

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

  return new Promise<Response>((resolve) => {
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: 443,
        path: parsed.pathname + parsed.search,
        method: 'GET',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
          'Referer': 'https://www.pornpics.com/',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        },
        timeout: 10000,
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 400) {
          resolve(
            NextResponse.json(
              { error: `Upstream CDN returned status ${res.statusCode}` },
              { status: res.statusCode }
            )
          );
          return;
        }

        const contentType = res.headers['content-type'] || 'image/jpeg';
        const contentLength = res.headers['content-length'];

        const responseHeaders: Record<string, string> = {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
          'Access-Control-Allow-Origin': '*',
        };
        if (contentLength) {
          responseHeaders['Content-Length'] = contentLength;
        }

        const webStream = Readable.toWeb(res) as unknown as ReadableStream;
        resolve(new Response(webStream, { headers: responseHeaders }));
      }
    );

    req.on('timeout', () => {
      req.destroy();
      resolve(NextResponse.json({ error: 'Gateway Timeout' }, { status: 504 }));
    });

    req.on('error', (err) => {
      resolve(NextResponse.json({ error: err.message }, { status: 502 }));
    });

    req.end();
  });
}
