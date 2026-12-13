/**
 * Unified Cloudflare Edge Worker (`hegeng-site`) for https://hegeng.me
 *
 * Responsibilities:
 *   1. Canonical domain redirect: https://www.hegeng.me/* -> 301 https://hegeng.me/*
 *   2. Same-origin Cookie-Free City-Level Visitor Map API backed by Cloudflare D1 (`env.DB`):
 *        POST /api/log       -> Logs 1 session visit using Cloudflare edge request.cf (coarse 0.1° city coords, 0 IP/cookies)
 *        GET  /api/visitors  -> Returns { visits, cities, countries, since, points: [[lon, lat, count], ...] }
 *   3. Same-origin reverse proxy for /life-achievements/* so interactive sub-apps work directly in mainland China
 *   4. Global Anycast Edge delivery for Astro V2 static site from branch `cf-dist` with explicit MIME types & edge caching
 */
const ALLOWED_ORIGINS = new Set([
  'https://hegeng.me',
  'https://www.hegeng.me',
  'https://genghe02.github.io',
  'http://localhost:4321',
  'http://127.0.0.1:4321',
]);

const CF_DIST_REPO_RAW = 'https://raw.githubusercontent.com/genghe02/genghe02.github.io';
const CF_DIST_REF_API = 'https://api.github.com/repos/genghe02/genghe02.github.io/git/ref/heads/cf-dist';
const SUBAPP_ORIGIN = 'https://genghe02.github.io';

const MIME_BY_EXT = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (/^http:\/\/192\.168\.\d+\.\d+:4321$/.test(origin)) return true;
  if (/^https:\/\/([a-z0-9-]+\.)?hegeng-site\.pages\.dev$/.test(origin)) return true;
  return false;
}

function corsHeaders(origin) {
  const allow = isAllowedOrigin(origin) ? origin : 'https://hegeng.me';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function getContentType(filePath) {
  const dotIdx = filePath.lastIndexOf('.');
  if (dotIdx === -1) return 'application/octet-stream';
  const ext = filePath.slice(dotIdx).toLowerCase();
  return MIME_BY_EXT[ext] || 'application/octet-stream';
}

async function handleLogVisit(request, env, ctx, cors) {
  const cf = request.cf || {};
  const rawLat = parseFloat(cf.latitude);
  const rawLon = parseFloat(cf.longitude);
  if (!Number.isFinite(rawLat) || !Number.isFinite(rawLon)) {
    return new Response(null, { status: 204, headers: { ...cors, 'Cache-Control': 'no-store' } });
  }

  let sid = '';
  const contentLength = parseInt(request.headers.get('content-length') || '0', 10);
  if (contentLength <= 1024) {
    try {
      const text = await request.text();
      if (text && text.length <= 512) {
        const body = JSON.parse(text);
        sid = typeof body.s === 'string' ? body.s.slice(0, 32) : '';
      }
    } catch (_) {}
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (sid) {
    const existing = await env.DB.prepare('SELECT sid FROM recent_sessions WHERE sid = ?').bind(sid).first();
    if (existing) {
      return new Response(null, { status: 204, headers: { ...cors, 'Cache-Control': 'no-store' } });
    }
    await env.DB.prepare('INSERT OR REPLACE INTO recent_sessions (sid, seen_at) VALUES (?, ?)').bind(sid, nowSec).run();
    ctx.waitUntil(
      env.DB.prepare('DELETE FROM recent_sessions WHERE seen_at < ?').bind(nowSec - 21600).run()
    );
  }

  const lon = Math.round(rawLon * 10) / 10;
  const lat = Math.round(rawLat * 10) / 10;
  const country = String(cf.country || 'XX').slice(0, 4);
  const gridKey = `${country}:${lon}:${lat}`;
  const isoNow = new Date().toISOString();

  await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO visitor_meta (k, v) VALUES (?, ?)').bind('since', isoNow),
    env.DB.prepare(
      `INSERT INTO visitor_cities (grid_key, lon, lat, country, visits, updated_at)
       VALUES (?, ?, ?, ?, 1, ?)
       ON CONFLICT(grid_key) DO UPDATE SET visits = visits + 1, updated_at = excluded.updated_at`
    ).bind(gridKey, lon, lat, country, isoNow),
  ]);

  console.log(JSON.stringify({ message: 'visit_logged', country, lon, lat }));
  return new Response(null, { status: 204, headers: { ...cors, 'Cache-Control': 'no-store' } });
}

async function handleGetVisitors(url, env, cors) {
  const sinceRow = await env.DB.prepare('SELECT v FROM visitor_meta WHERE k = ?').bind('since').first();
  const { results } = await env.DB.prepare(
    'SELECT lon, lat, country, visits FROM visitor_cities ORDER BY visits DESC LIMIT 1000'
  ).all();

  let totalVisits = 0;
  const countriesSet = new Set();
  const points = [];

  for (const r of results || []) {
    totalVisits += r.visits;
    if (r.country && r.country !== 'XX') countriesSet.add(r.country);
    points.push([r.lon, r.lat, r.visits]);
  }

  const payload = {
    visits: totalVisits,
    cities: points.length,
    countries: countriesSet.size,
    since: sinceRow ? sinceRow.v : new Date().toISOString(),
    points,
  };

  const bypassCache = url.searchParams.has('t') || totalVisits === 0;
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      ...cors,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': bypassCache ? 'no-store' : 'public, max-age=30',
    },
  });
}

async function handleLifeAchievementsProxy(request, url) {
  if (url.pathname === '/life-achievements') {
    return Response.redirect(`https://${url.hostname}/life-achievements/${url.search}`, 301);
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const upstreamUrl = `${SUBAPP_ORIGIN}${url.pathname}${url.search}`;
  const upstream = await fetch(upstreamUrl, {
    method: request.method,
    redirect: 'manual',
    cf: { cacheEverything: true, cacheTtl: 300 },
  });

  const headers = new Headers();
  for (const key of ['content-type', 'cache-control', 'etag', 'last-modified']) {
    const val = upstream.headers.get(key);
    if (val) headers.set(key, val);
  }
  const loc = upstream.headers.get('location');
  if (loc) {
    headers.set('location', loc.replace(/^https:\/\/genghe02\.github\.io/i, `https://${url.hostname}`));
  }
  headers.set('X-Content-Type-Options', 'nosniff');

  return new Response(request.method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    headers,
  });
}

async function resolveDistRef() {
  try {
    const res = await fetch(CF_DIST_REF_API, {
      headers: {
        'User-Agent': 'hegeng-site-edge-worker',
        'Accept': 'application/vnd.github+json',
      },
      cf: {
        cacheEverything: true,
        cacheTtlByStatus: { '200-299': 30, '400-599': 15 },
      },
    });
    if (res.ok) {
      const data = await res.json();
      const sha = data && data.object && data.object.sha;
      if (typeof sha === 'string' && /^[0-9a-f]{40}$/i.test(sha)) {
        return sha;
      }
    }
  } catch (_) {}
  return 'cf-dist';
}

async function handleStaticSite(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const pathname = url.pathname;
  if (pathname.includes('..')) {
    return new Response('Bad Request', { status: 400 });
  }

  let resolvedPath;
  if (pathname === '/') {
    resolvedPath = '/index.html';
  } else if (pathname.endsWith('/')) {
    resolvedPath = `${pathname}index.html`;
  } else {
    const lastSeg = pathname.split('/').pop() || '';
    if (!lastSeg.includes('.')) {
      return Response.redirect(`https://${url.hostname}${pathname}/${url.search}`, 301);
    }
    resolvedPath = pathname;
  }

  const isHashedAsset = resolvedPath.startsWith('/_astro/');
  const isHtml = resolvedPath.endsWith('.html');
  const distRef = isHashedAsset ? 'cf-dist' : await resolveDistRef();
  const cacheTtl = isHashedAsset ? 31536000 : isHtml ? 60 : 3600;
  const cacheControl = isHashedAsset
    ? 'public, max-age=31536000, immutable'
    : isHtml
      ? 'public, max-age=60, must-revalidate'
      : 'public, max-age=3600, stale-while-revalidate=86400';

  const upstream = await fetch(`${CF_DIST_REPO_RAW}/${distRef}${resolvedPath}`, {
    method: 'GET',
    cf: {
      cacheEverything: true,
      cacheTtlByStatus: {
        '200-299': cacheTtl,
        '404': 20,
        '500-599': 0,
      },
    },
  });

  if (upstream.status === 404) {
    return new Response('404 Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=20',
      },
    });
  }

  if (!upstream.ok) {
    console.error(JSON.stringify({
      message: 'static_upstream_error',
      path: resolvedPath,
      status: upstream.status,
    }));
    return new Response('Upstream Unavailable', { status: 502 });
  }

  const headers = new Headers();
  headers.set('Content-Type', getContentType(resolvedPath));
  headers.set('Cache-Control', cacheControl);
  headers.set('X-Content-Type-Options', 'nosniff');
  const etag = upstream.headers.get('etag');
  if (etag) headers.set('ETag', etag);

  return new Response(request.method === 'HEAD' ? null : upstream.body, {
    status: 200,
    headers,
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    // Canonical apex redirect: www.hegeng.me -> hegeng.me
    if (url.hostname === 'www.hegeng.me') {
      return Response.redirect(`https://hegeng.me${url.pathname}${url.search}`, 301);
    }

    try {
      if (url.pathname === '/api/log' && request.method === 'POST') {
        return await handleLogVisit(request, env, ctx, cors);
      }

      if (url.pathname === '/api/visitors' && request.method === 'GET') {
        return await handleGetVisitors(url, env, cors);
      }

      if (url.hostname === 'hegeng-visitors.hegeng.workers.dev' && url.pathname === '/') {
        return new Response(
          JSON.stringify({ ok: true, service: 'hegeng-visitors', endpoints: ['/api/visitors', '/api/log'] }),
          { status: 200, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }

      if (url.pathname === '/life-achievements' || url.pathname.startsWith('/life-achievements/')) {
        return await handleLifeAchievementsProxy(request, url);
      }

      return await handleStaticSite(request, url);
    } catch (e) {
      console.error(JSON.stringify({
        message: 'hegeng_site_worker_error',
        path: url.pathname,
        error: e instanceof Error ? e.message : String(e),
      }));
      return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
        status: 500,
        headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' },
      });
    }
  },
};
