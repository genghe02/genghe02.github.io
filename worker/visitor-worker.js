/**
 * Free Serverless Cloudflare Worker + D1 for Cookie-Free City-Level Visitor Map
 * Zero VPS required — runs 100% free on Cloudflare Workers (100k req/day free tier).
 *
 * Endpoints:
 *   POST /api/log       -> Logs 1 session visit using Cloudflare edge request.cf (coarse 0.1° city coords, no IP/cookies stored)
 *   GET  /api/visitors  -> Returns { visits, cities, countries, since, points: [[lon, lat, count], ...] }
 */
const ALLOWED_ORIGINS = new Set([
  'https://genghe02.github.io',
  'https://hegeng.me',
  'https://www.hegeng.me',
  'http://localhost:4321',
  'http://127.0.0.1:4321',
]);

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (/^http:\/\/192\.168\.\d+\.\d+:4321$/.test(origin)) return true;
  if (/^https:\/\/([a-z0-9-]+\.)?hegeng-site\.pages\.dev$/.test(origin)) return true;
  return false;
}

function corsHeaders(origin) {
  const allow = isAllowedOrigin(origin) ? origin : 'https://genghe02.github.io';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      if (url.pathname === '/' && request.method === 'GET') {
        return new Response(
          JSON.stringify({ ok: true, service: 'hegeng-visitors', endpoints: ['/api/visitors', '/api/log'] }),
          {
            status: 200,
            headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' },
          }
        );
      }

      if (url.pathname === '/api/log' && request.method === 'POST') {
        const cf = request.cf || {};
        const rawLat = parseFloat(cf.latitude);
        const rawLon = parseFloat(cf.longitude);
        if (!Number.isFinite(rawLat) || !Number.isFinite(rawLon)) {
          return new Response(null, { status: 204, headers: { ...cors, 'Cache-Control': 'no-store' } });
        }

        let sid = '';
        try {
          const text = await request.text();
          if (text && text.length <= 512) {
            const body = JSON.parse(text);
            sid = typeof body.s === 'string' ? body.s.slice(0, 32) : '';
          }
        } catch (_) {}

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

      if (url.pathname === '/api/visitors' && request.method === 'GET') {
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

        return new Response(JSON.stringify(payload), {
          status: 200,
          headers: {
            ...cors,
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': totalVisits > 0 ? 'public, max-age=60' : 'no-store',
          },
        });
      }

      return new Response('Not Found', { status: 404, headers: cors });
    } catch (e) {
      console.error(JSON.stringify({
        message: 'visitor_worker_error',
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
