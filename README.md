# He Geng (耿赫) — Academic Homepage V2 (`https://hegeng.me`)

Modern Bento-grid bilingual (`EN / 中文`) & dual-theme (`Light / Dark`) academic website built with **Astro 5** and served globally on **Cloudflare Edge** (`https://hegeng.me`, direct non-VPN access in mainland China).

## Live URLs

- **Primary Domain (Cloudflare Edge + D1)**: https://hegeng.me (`www.hegeng.me` 301-redirects to `hegeng.me`)
- **GitHub Pages Mirror**: https://genghe02.github.io

## Local Development (on Mac mini)

```bash
cd ~/hegeng-site
npm install
npm run dev      # http://localhost:4321 (and LAN http://192.168.31.224:4321)
npm run build    # Static build into ./dist
```

## Editing Content (Zero HTML Touching Needed)

All academic content is cleanly separated under `src/data/`:

- `src/data/profile.ts` — Bio paragraphs, status badge, research focus pillars, recent news, and `HOME_LIMITS` (controls top-N counts shown on `/`)
- `src/data/publications.ts` — Papers, venue badges, `selected` flag for `/`, highlights, links, and BibTeX citations
- `src/data/experience.ts` — Education, research/industry experience, chronological awards, and academic service (full archive on `/experience/`)
- `src/data/misc.ts` — 3D Footprints globe coordinates (`since 2020`) & Minecraft Life Achievements tree

## Edge Hosting & Live Visitor Map Backend (Cloudflare Workers + D1, \$0/mo)

- **Edge Worker**: `hegeng-site` on custom domains `hegeng.me` & `www.hegeng.me`
- **Same-Origin Analytics API**: `POST /api/log` and `GET /api/visitors`
- **D1 Database**: `hegeng-visitors-db` (`60a593c6-5666-4b08-abb7-789dba7121a9`)
- **Source & Config**: `worker/visitor-worker.js`, `worker/wrangler.jsonc`, `worker/schema.sql`
- **Frontend Component**: `src/components/VisitorMap.astro`
