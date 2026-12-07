/**
 * Misc Page Interactive Modules:
 * 1. Footprints: 3D Orthographic HTML5 Canvas Globe + Category Filter + Smooth Fly-To
 * 2. Life Achievements: Minecraft Advancement Tree + Pixel SVG Icons + Bilingual Sync
 */
(function () {
    /* ==========================================================
       1. CONFIG DATA (Easy to add new cities or achievements!)
       ========================================================== */
    const CATEGORY_META = {
        all:   { en: "All",          zh: "全部" },
        study: { en: "Study",        zh: "求学" },
        work:  { en: "Work",         zh: "科研与工作" },
        conf:  { en: "Conferences",  zh: "学术会议" },
        trip:  { en: "Trips",        zh: "探索与旅途" }
    };

    const FOOTPRINTS_DATA = [
        {
            id: "singapore",
            cats: ["work"],
            lat: 1.2966,
            lon: 103.8501,
            year: "2026",
            en: { city: "Singapore", meta: "Singapore · SMU (Research Engineer)" },
            zh: { city: "新加坡", meta: "新加坡 · 新加坡管理大学 (科研工程师)" }
        },
        {
            id: "guangzhou",
            cats: ["study", "work"],
            lat: 22.8931,
            lon: 113.4795,
            year: "2024 –",
            en: { city: "Guangzhou", meta: "China · HKUST(GZ) & iFlytek" },
            zh: { city: "广州", meta: "中国 · 香港科技大学（广州）& 科大讯飞" }
        },
        {
            id: "beijing",
            cats: ["trip"],
            lat: 39.9042,
            lon: 116.4074,
            year: "2025",
            en: { city: "Beijing", meta: "China · Traveling" },
            zh: { city: "北京", meta: "中国 · 旅行" }
        },
        {
            id: "hongkong",
            cats: ["trip"],
            lat: 22.3193,
            lon: 114.1694,
            year: "2024 – 2026",
            en: { city: "Hong Kong", meta: "China · Traveling" },
            zh: { city: "香港", meta: "中国 · 旅行" }
        },
        {
            id: "macau",
            cats: ["trip"],
            lat: 22.1987,
            lon: 113.5439,
            year: "2024 – 2026",
            en: { city: "Macau", meta: "China · Traveling" },
            zh: { city: "澳门", meta: "中国 · 旅行" }
        },
        {
            id: "ili",
            cats: ["trip"],
            lat: 43.9169,
            lon: 81.3242,
            year: "2024",
            en: { city: "Ili", meta: "China · Sayram Lake · Traveling" },
            zh: { city: "伊犁", meta: "中国 · 赛里木湖 · 旅行" }
        },
        {
            id: "shenzhen",
            cats: ["work"],
            lat: 22.5431,
            lon: 114.0579,
            year: "2023 – 2025",
            en: { city: "Shenzhen", meta: "China · CUHK-Shenzhen & OPPO" },
            zh: { city: "深圳", meta: "中国 · 香港中文大学（深圳）& OPPO" }
        },
        {
            id: "kunming",
            cats: ["trip"],
            lat: 25.0389,
            lon: 102.7183,
            year: "2023",
            en: { city: "Kunming", meta: "China · Traveling" },
            zh: { city: "昆明", meta: "中国 · 旅行" }
        },
        {
            id: "karamay",
            cats: ["study"],
            lat: 45.5799,
            lon: 84.8892,
            year: "2020 – 2024",
            en: { city: "Karamay", meta: "China · CUPK (B.Eng.)" },
            zh: { city: "克拉玛依", meta: "中国 · 中国石油大学（北京）克拉玛依校区" }
        }
    ];

    const ACHIEVEMENTS_CONFIG = {
        level: 6,
        xpCurrent: 450,
        xpMax: 600,
        mainTree: [
            {
                id: "undergrad",
                icon: "sapling",
                statusEn: "2020",
                statusZh: "2020",
                en: { title: "Hello, world", desc: "Start a B.Eng. in Software Engineering at CUPK." },
                zh: { title: "开局一棵树", desc: "入学中国石油大学（北京）克拉玛依校区攻读软件工程本科。" },
                children: [
                    {
                        id: "pat",
                        icon: "trophy",
                        style: "challenge",
                        statusEn: "2023",
                        statusZh: "2023",
                        en: { title: "Nationwide runner-up", desc: "Win 2nd Place Nationwide in PAT (Programming Ability Test)." },
                        zh: { title: "全国榜眼", desc: "获 PAT 计算机程序设计能力考试全国第二名。" }
                    },
                    {
                        id: "first_ra",
                        icon: "compass",
                        statusEn: "2023",
                        statusZh: "2023",
                        en: { title: "First research step", desc: "Begin academic research as an RA at CUHK-Shenzhen." },
                        zh: { title: "初探科研", desc: "加入香港中文大学（深圳）担任科研助理，迈出学术第一步。" }
                    }
                ]
            },
            {
                id: "grad_cupk",
                icon: "cap",
                statusEn: "2024",
                statusZh: "2024",
                en: { title: "Outstanding graduate", desc: "B.Eng. degree with Outstanding Graduation Project (Top 4/159)." },
                zh: { title: "优秀毕设", desc: "本科毕业并获评校级优秀毕业设计（专业前 4/159）。" },
                children: [
                    {
                        id: "mphil_start",
                        icon: "book",
                        statusEn: "2024",
                        statusZh: "2024",
                        en: { title: "Full scholarship", desc: "Start MPhil in AI at HKUST(GZ) with full Postgraduate Studentship." },
                        zh: { title: "南沙启航", desc: "获全额助学金进入香港科技大学（广州）攻读人工智能硕士。" },
                        children: [
                            {
                                id: "first_papers",
                                icon: "feather",
                                statusEn: "2025",
                                statusZh: "2025",
                                en: { title: "Peer reviewed", desc: "Papers accepted at ACL 2025 Findings and EMNLP 2025 Main." },
                                zh: { title: "顶会留名", desc: "合作论文相继被 ACL 2025 Findings 与 EMNLP 2025 主会录用。" }
                            },
                            {
                                id: "acl_main",
                                icon: "diamond",
                                style: "challenge",
                                statusEn: "2026",
                                statusZh: "2026",
                                en: { title: "Main track lead", desc: "First-author paper ProMedical accepted to ACL 2026 Main." },
                                zh: { title: "主会一作", desc: "第一作者论文 ProMedical 正式被顶会 ACL 2026 主会录用。" }
                            }
                        ]
                    }
                ]
            },
            {
                id: "mphil_defend",
                icon: "scroll",
                statusEn: "2026",
                statusZh: "2026",
                en: { title: "Master of Philosophy", desc: "Pass MPhil thesis defense at HKUST(GZ)." },
                zh: { title: "硕士答辩", desc: "顺利通过香港科技大学（广州）MPhil 硕士学位论文答辩。" },
                children: [
                    {
                        id: "smu_re",
                        icon: "pearl",
                        statusEn: "2026",
                        statusZh: "2026",
                        en: { title: "Across the sea", desc: "Join Singapore Management University (SMU) as a Research Engineer." },
                        zh: { title: "远赴狮城", desc: "加入新加坡管理大学 (SMU) 担任全职科研工程师。" }
                    }
                ]
            },
            {
                id: "phd_start",
                icon: "lantern",
                statusEn: "2027.01",
                statusZh: "2027.01",
                en: { title: "New chapter: Ph.D.", desc: "Incoming Ph.D. student in DSA Thrust at HKUST(GZ)." },
                zh: { title: "博士新篇", desc: "即将入学港科广数据科学与分析学域（DSA）攻读博士学位。" }
            },
            {
                id: "phd_finish",
                icon: "star",
                locked: true,
                statusEn: "locked",
                statusZh: "未解锁",
                en: { title: "Doctor", desc: "Complete a Ph.D. degree." },
                zh: { title: "摘星博士", desc: "完成博士阶段探索，取得 Ph.D. 学位。" }
            }
        ],
        sideQuests: [
            {
                id: "sq_app",
                icon: "emerald",
                statusEn: "done",
                statusZh: "已达成",
                en: { title: "Achievement crafter", desc: "Build and open-source the pixel-art Life Achievements web app." },
                zh: { title: "造梦玩家", desc: "独立设计并开源 Minecraft 进度风格的「人生成就系统」应用。" }
            },
            {
                id: "sq_service",
                icon: "spyglass",
                statusEn: "done",
                statusZh: "已达成",
                en: { title: "Academic community", desc: "Serve as an ACL Rolling Review (ARR) reviewer and graduate TA." },
                zh: { title: "学术共同体", desc: "担任 ACL ARR 国际会议审稿人与全英文研究生课程助教。" }
            },
            {
                id: "sq_mystery",
                icon: "question",
                locked: true,
                statusEn: "locked",
                statusZh: "未解锁",
                en: { title: "???", desc: "Keep playing to find out." },
                zh: { title: "???", desc: "继续探索现实世界以解锁隐藏支线。" }
            }
        ]
    };

    /* ==========================================================
       2. CRISP 16x16 PIXEL-ART SVG ICONS
       ========================================================== */
    const PIXEL_ICONS = {
        pickaxe: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#14100c" d="M5 1h6v1h2v1h1v3h-1v2h-2V6h-1V5H9v1H8v1H7v1H6v1H5v1H4v1H3v1H2v1H1v-2h1v-1h1V9h1V8h1V7h1V6h1V5h1V4H6V3H4V2h1z"/><path fill="#4eedd8" d="M5 2h6v1h2v3h-1V4h-2V3H6v1H5V2z"/><path fill="#2ab3a3" d="M6 3h4v1h2v2h-1V5H9V4H6z"/><path fill="#8b5a2b" d="M9 5h1v1H9zM8 6h1v1H8zM7 7h1v1H7zM6 8h1v1H6zM5 9h1v1H5zM4 10h1v1H4zM3 11h1v1H3zM2 12h1v1H2z"/></svg>`,
        sapling: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#2d6e1e" d="M6 2h4v1h2v3h-1v2h-1v1H6V8H5V6H4V3h2z"/><path fill="#5ec435" d="M6 3h4v2h1v2H9V6H7v2H5V5h1z"/><path fill="#7b4f24" d="M7 9h2v5H7z"/><path fill="#543517" d="M8 9h1v5H8z"/></svg>`,
        trophy: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#b88314" d="M4 2h8v1h2v3h-2v2h-2v2H9v2h3v2H4v-2h3v-2H6V8H4V6H2V3h2z"/><path fill="#ffd84d" d="M5 3h6v4H9v2H7V7H5z"/><path fill="#fff3a8" d="M6 3h2v3H6z"/></svg>`,
        compass: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#373c42" d="M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2z"/><path fill="#9aa3ab" d="M5 3h6v1h2v2h1v4h-1v2h-2v1H5v-1H3v-2H2V6h1V4h2z"/><path fill="#222629" d="M5 4h6v1h1v6h-1v1H5v-1H4V5h1z"/><path fill="#e53935" d="M8 5h1v2h1v1H8V5z"/><path fill="#cfd8dc" d="M6 8h2v3H7V9H6z"/></svg>`,
        cap: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#1e242b" d="M7 2h2v1h3v1h2v2h-2v1h-1v4H5V7H4V6H2V4h2V3h3z"/><path fill="#39424e" d="M6 3h4v1h3v1h-3v1H6V5H3V4h3z"/><path fill="#f3c84b" d="M13 6h1v5h-1zM12 11h2v1h-2z"/></svg>`,
        book: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#4a1d66" d="M3 2h9v1h1v11H4v-1H3z"/><path fill="#7c3aed" d="M4 3h8v9H4z"/><path fill="#f6f2e9" d="M4 12h8v1H4z"/><path fill="#f3c84b" d="M3 4h2v2H3zM3 9h2v2H3zM7 5h3v4H7z"/></svg>`,
        feather: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#cfd8dc" d="M11 2h3v3h-1v2h-2v2H9v2H7v1H5V9h2V7h2V5h2z"/><path fill="#ffffff" d="M11 3h2v2h-2v2H9v2H7V7h2V5h2z"/><path fill="#546e7a" d="M5 11h2v1H5zM4 12h1v1H4zM3 13h1v1H3z"/></svg>`,
        diamond: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#145a61" d="M5 2h6v1h2v2h1v4h-1v2h-2v2H9v1H7v-1H5v-2H3V9H2V5h1V3h2z"/><path fill="#4eedd8" d="M5 3h6v1h2v4h-1v2h-2v2H6v-2H4V8H3V4h2z"/><path fill="#b8fff4" d="M5 4h4v2H7v2H5V6H4V5h1z"/><path fill="#2ab3a3" d="M9 8h3v2h-2v2H7v-1h2z"/></svg>`,
        scroll: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#8c6d46" d="M3 2h10v2h-1v8h1v2H3v-2h1V4H3z"/><path fill="#f5e6c8" d="M5 4h6v8H5z"/><path fill="#d84315" d="M5 7h6v2H5z"/><path fill="#ffd54f" d="M7 7h2v3H7z"/></svg>`,
        pearl: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#0b3b36" d="M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2z"/><path fill="#1b7a6e" d="M5 3h6v1h2v2h1v4h-1v2h-2v1H5v-1H3v-2H2V6h1V4h2z"/><path fill="#45c4b0" d="M5 4h4v1h2v3H9V6H6v3H4V5h1z"/><path fill="#b8fff4" d="M5 5h2v2H5z"/></svg>`,
        lantern: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#2f353b" d="M7 1h2v2h2v2h1v7h-1v2H5v-2H4V5h1V3h2z"/><path fill="#ff9800" d="M5 5h6v7H5z"/><path fill="#fff176" d="M6 6h4v5H6z"/><path fill="#ffffff" d="M7 7h2v3H7z"/></svg>`,
        star: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#7c8794" d="M7 1h2v3h2v2h3v2h-3v2H9v3H7v-3H5V8H2V6h3V4h2z"/><path fill="#ffffff" d="M7 3h2v3h3v2H9v3H7V8H4V6h3z"/></svg>`,
        emerald: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#0f5e24" d="M5 2h6v2h2v8h-2v2H5v-2H3V4h2z"/><path fill="#2ecc52" d="M5 3h6v2h1v6h-1v2H5v-2H4V5h1z"/><path fill="#98f7ab" d="M6 4h3v2H7v4H5V5h1z"/></svg>`,
        spyglass: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#6d4c2f" d="M10 2h4v4h-2v2h-2v2H8v2H6v2H2v-4h2V8h2V6h2V4h2z"/><path fill="#d99b38" d="M10 3h3v2h-2v2H9v2H7v2H5v2H3v-2h2V9h2V7h2V5h1z"/><path fill="#64d8ff" d="M11 3h2v2h-2z"/></svg>`,
        question: `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill="#b8b5b0" d="M5 3h6v1h1v4h-1v1H9v2H7V8h2V7h1V5H6v2H4V4h1zM7 12h2v2H7z"/></svg>`
    };

    function getLang() {
        return window.SiteI18n ? window.SiteI18n.getLang() : "en";
    }

    /* ==========================================================
       3. MINECRAFT ADVANCEMENT TREE RENDERER
       ========================================================== */
    function countTreeStats(nodes) {
        let total = 0;
        let unlocked = 0;
        function walk(list) {
            for (const n of list) {
                total++;
                if (!n.locked) unlocked++;
                if (n.children && n.children.length) walk(n.children);
            }
        }
        walk(nodes);
        return { total, unlocked };
    }

    function renderNodeHtml(node, lang) {
        const copy = node[lang] || node.en;
        const status = lang === "zh" ? node.statusZh : node.statusEn;
        const iconSvg = PIXEL_ICONS[node.icon] || PIXEL_ICONS.question;
        const lockedClass = node.locked ? " locked" : "";
        const tileClass = node.style === "challenge" ? "mc-tile challenge" : "mc-tile";

        let childrenHtml = "";
        if (node.children && node.children.length) {
            childrenHtml = `<ul>${node.children.map((c) => renderNodeHtml(c, lang)).join("")}</ul>`;
        }

        return `<li>
            <div class="mc-node${lockedClass}">
                <div class="${tileClass}" aria-hidden="true">${iconSvg}</div>
                <div class="mc-node-body">
                    <div class="mc-node-top">
                        <span class="mc-node-title">${copy.title}</span>
                        <span class="mc-node-status-inline">${status}</span>
                    </div>
                    <p class="mc-node-desc">${copy.desc}</p>
                </div>
                <span class="mc-node-status">${status}</span>
            </div>
            ${childrenHtml}
        </li>`;
    }

    function renderAchievements(lang) {
        const pickaxeSlot = document.getElementById("mcHeaderPickaxe");
        if (pickaxeSlot && !pickaxeSlot.innerHTML) {
            pickaxeSlot.innerHTML = PIXEL_ICONS.pickaxe;
        }

        const mainStats = countTreeStats(ACHIEVEMENTS_CONFIG.mainTree);
        const sideStats = countTreeStats(ACHIEVEMENTS_CONFIG.sideQuests);
        const total = mainStats.total + sideStats.total;
        const unlocked = mainStats.unlocked + sideStats.unlocked;

        const summaryEl = document.getElementById("mcSummary");
        if (summaryEl) {
            summaryEl.textContent = lang === "zh"
                ? `已解锁 ${unlocked} / ${total}`
                : `${unlocked} of ${total} unlocked`;
        }

        const lvl = ACHIEVEMENTS_CONFIG.level;
        const xpCur = ACHIEVEMENTS_CONFIG.xpCurrent;
        const xpMax = ACHIEVEMENTS_CONFIG.xpMax;
        const lvlNumEl = document.getElementById("mcLevelNum");
        const lvlLblEl = document.getElementById("mcLevelLabel");
        const xpLblEl = document.getElementById("mcXpLabel");
        const xpFillEl = document.getElementById("mcXpFill");

        if (lvlNumEl) lvlNumEl.textContent = String(lvl);
        if (lvlLblEl) lvlLblEl.textContent = lang === "zh" ? `等级 ${lvl}` : `Level ${lvl}`;
        if (xpLblEl) xpLblEl.textContent = `${xpCur} / ${xpMax} XP`;
        if (xpFillEl) xpFillEl.style.width = `${Math.min(100, Math.round((xpCur / xpMax) * 100))}%`;

        const mainTreeEl = document.getElementById("mcMainTree");
        if (mainTreeEl) {
            mainTreeEl.innerHTML = ACHIEVEMENTS_CONFIG.mainTree.map((n) => renderNodeHtml(n, lang)).join("");
        }

        const sideListEl = document.getElementById("mcSideList");
        if (sideListEl) {
            sideListEl.innerHTML = ACHIEVEMENTS_CONFIG.sideQuests.map((n) => renderNodeHtml(n, lang)).join("");
        }
    }

    /* ==========================================================
       4. FOOTPRINTS 3D ORTHOGRAPHIC CANVAS GLOBE + LIST
       ========================================================== */
    const DEG2RAD = Math.PI / 180;

    let currentFilter = "all";
    let activePlaceId = FOOTPRINTS_DATA[0] ? FOOTPRINTS_DATA[0].id : null;
    let landPolygons = []; // Array of rings: each ring is Array<[lon, lat]>

    // Globe camera state: centered initially on Asia (Guangzhou/Singapore corridor)
    let viewLon = 108;
    let viewLat = 18;
    let zoom = 1;
    const MIN_ZOOM = 1;
    const MAX_ZOOM = 2.6;
    let flyAnimId = null;

    function decodeTopoJsonLand(topo) {
        if (!topo || !topo.arcs || !topo.objects || !topo.objects.land) return [];
        const scale = topo.transform ? topo.transform.scale : [1, 1];
        const translate = topo.transform ? topo.transform.translate : [0, 0];

        const decodedArcs = topo.arcs.map((arc) => {
            let x = 0;
            let y = 0;
            return arc.map((pt) => {
                x += pt[0];
                y += pt[1];
                return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
            });
        });

        function decodeRing(arcIndices) {
            const coords = [];
            for (let k = 0; k < arcIndices.length; k++) {
                const idx = arcIndices[k];
                const arc = idx >= 0 ? decodedArcs[idx] : decodedArcs[~idx].slice().reverse();
                for (let i = 0; i < arc.length; i++) {
                    if (k > 0 && i === 0) continue;
                    coords.push(arc[i]);
                }
            }
            return coords;
        }

        const rings = [];
        function extractGeom(geom) {
            if (!geom) return;
            if (geom.type === "GeometryCollection" && geom.geometries) {
                geom.geometries.forEach(extractGeom);
            } else if (geom.type === "Polygon" && geom.arcs) {
                // Outer boundary ring
                if (geom.arcs[0]) rings.push(decodeRing(geom.arcs[0]));
            } else if (geom.type === "MultiPolygon" && geom.arcs) {
                geom.arcs.forEach((poly) => {
                    if (poly[0]) rings.push(decodeRing(poly[0]));
                });
            }
        }
        extractGeom(topo.objects.land);
        return rings;
    }

    function projectPoint(lon, lat, lon0, sinLat0, cosLat0) {
        const lam = (lon - lon0) * DEG2RAD;
        const phi = lat * DEG2RAD;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);
        const cosLam = Math.cos(lam);
        const sinLam = Math.sin(lam);

        const x = cosPhi * sinLam;
        const y = cosLat0 * sinPhi - sinLat0 * cosPhi * cosLam;
        const z = sinLat0 * sinPhi + cosLat0 * cosPhi * cosLam;
        return { x, y, z };
    }

    function wrapAngleDelta(a1, a2) {
        let d = a2 - a1;
        while (d <= -Math.PI) d += Math.PI * 2;
        while (d > Math.PI) d -= Math.PI * 2;
        return d;
    }

    /**
     * Traces a spherical polygon ring onto the orthographic disk with exact
     * horizon-limb arc interpolation when edges cross z = 0.
     */
    function traceSphericalRing(ctx, ring, cx, cy, R, lon0, sinLat0, cosLat0) {
        const n = ring.length;
        if (n < 3) return;

        const pts = new Array(n);
        let anyFront = false;
        let allFront = true;

        for (let i = 0; i < n; i++) {
            const p = projectPoint(ring[i][0], ring[i][1], lon0, sinLat0, cosLat0);
            pts[i] = p;
            if (p.z >= 0) anyFront = true;
            else allFront = false;
        }

        if (!anyFront) return;

        ctx.beginPath();
        if (allFront) {
            for (let i = 0; i < n; i++) {
                const px = cx + R * pts[i].x;
                const py = cy - R * pts[i].y;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            return;
        }

        // Find an index on the front hemisphere so we start cleanly in visible space
        let startIdx = 0;
        for (let i = 0; i < n; i++) {
            if (pts[i].z >= 0) {
                startIdx = i;
                break;
            }
        }

        let started = false;
        let exitAngle = null;

        function horizonPoint(a, b) {
            const t = a.z / (a.z - b.z);
            let hx = a.x + t * (b.x - a.x);
            let hy = a.y + t * (b.y - a.y);
            const len = Math.hypot(hx, hy) || 1;
            hx /= len;
            hy /= len;
            return { x: hx, y: hy, angle: Math.atan2(-hy, hx) };
        }

        for (let step = 0; step <= n; step++) {
            const curr = pts[(startIdx + step) % n];
            const prev = step > 0 ? pts[(startIdx + step - 1) % n] : null;

            if (!prev) {
                ctx.moveTo(cx + R * curr.x, cy - R * curr.y);
                started = true;
                continue;
            }

            if (prev.z >= 0 && curr.z >= 0) {
                ctx.lineTo(cx + R * curr.x, cy - R * curr.y);
            } else if (prev.z >= 0 && curr.z < 0) {
                const h = horizonPoint(prev, curr);
                ctx.lineTo(cx + R * h.x, cy - R * h.y);
                exitAngle = h.angle;
            } else if (prev.z < 0 && curr.z >= 0) {
                const h = horizonPoint(prev, curr);
                if (exitAngle !== null) {
                    const d = wrapAngleDelta(exitAngle, h.angle);
                    ctx.arc(cx, cy, R, exitAngle, h.angle, d < 0);
                } else if (!started) {
                    ctx.moveTo(cx + R * h.x, cy - R * h.y);
                    started = true;
                }
                ctx.lineTo(cx + R * curr.x, cy - R * curr.y);
                exitAngle = null;
            }
        }
        ctx.closePath();
    }

    function drawGlobe() {
        const canvas = document.getElementById("globeCanvas");
        const stage = document.getElementById("globeStage");
        if (!canvas || !stage) return;

        const rect = stage.getBoundingClientRect();
        const size = Math.max(180, Math.round(rect.width));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
            canvas.width = size * dpr;
            canvas.height = size * dpr;
        }

        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);

        const cx = size / 2;
        const cy = size / 2;
        const baseR = size * 0.455;
        const R = baseR * zoom;

        const sinLat0 = Math.sin(viewLat * DEG2RAD);
        const cosLat0 = Math.cos(viewLat * DEG2RAD);

        // Clip to outer stage slightly padded or globe disk
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fillStyle = "#dfecea";
        ctx.fill();
        ctx.clip();

        // Subtle radial ocean sheen
        const grad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.28, R * 0.08, cx, cy, R);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.35)");
        grad.addColorStop(1, "rgba(180, 206, 203, 0.18)");
        ctx.fillStyle = grad;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        // Graticule lines (every 30 deg lon/lat)
        ctx.strokeStyle = "rgba(115, 145, 142, 0.22)";
        ctx.lineWidth = 0.75;

        for (let lon = -180; lon < 180; lon += 30) {
            ctx.beginPath();
            let penDown = false;
            for (let lat = -85; lat <= 85; lat += 5) {
                const p = projectPoint(lon, lat, viewLon, sinLat0, cosLat0);
                if (p.z >= 0) {
                    const px = cx + R * p.x;
                    const py = cy - R * p.y;
                    if (!penDown) { ctx.moveTo(px, py); penDown = true; }
                    else ctx.lineTo(px, py);
                } else {
                    penDown = false;
                }
            }
            ctx.stroke();
        }

        for (let lat = -60; lat <= 60; lat += 30) {
            ctx.beginPath();
            let penDown = false;
            for (let lon = -180; lon <= 180; lon += 5) {
                const p = projectPoint(lon, lat, viewLon, sinLat0, cosLat0);
                if (p.z >= 0) {
                    const px = cx + R * p.x;
                    const py = cy - R * p.y;
                    if (!penDown) { ctx.moveTo(px, py); penDown = true; }
                    else ctx.lineTo(px, py);
                } else {
                    penDown = false;
                }
            }
            ctx.stroke();
        }

        // Land polygons
        ctx.fillStyle = "#fbfbf9";
        ctx.strokeStyle = "#8ca6a3";
        ctx.lineWidth = 0.85;
        ctx.lineJoin = "round";

        for (let i = 0; i < landPolygons.length; i++) {
            traceSphericalRing(ctx, landPolygons[i], cx, cy, R, viewLon, sinLat0, cosLat0);
            ctx.fill();
            ctx.stroke();
        }

        ctx.restore();

        // Crisp outer globe rim (clipped to stage)
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = "#9ab2af";
        ctx.lineWidth = 1.15;
        ctx.stroke();

        updateGlobeMarkers(cx, cy, R, size, sinLat0, cosLat0);
    }

    function getFilteredPlaces() {
        if (currentFilter === "all") return FOOTPRINTS_DATA;
        return FOOTPRINTS_DATA.filter((p) => p.cats.includes(currentFilter));
    }

    function resolvePlaceDotCat(place) {
        if (currentFilter !== "all" && place.cats.includes(currentFilter)) {
            return currentFilter;
        }
        return place.cats.join("-");
    }

    let markerEls = new Map();

    function buildGlobeMarkerDOM() {
        const container = document.getElementById("globeMarkers");
        if (!container) return;
        container.innerHTML = "";
        markerEls.clear();

        const lang = getLang();
        const places = getFilteredPlaces();

        for (const place of places) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "g-marker" + (place.id === activePlaceId ? " active" : "");
            btn.dataset.id = place.id;
            const copy = place[lang] || place.en;
            const dotCat = resolvePlaceDotCat(place);
            btn.innerHTML = `<span class="g-pin" data-cat="${dotCat}"></span><span class="g-label">${copy.city}</span>`;
            btn.addEventListener("click", () => selectPlace(place.id, true));
            container.appendChild(btn);
            markerEls.set(place.id, btn);
        }
    }

    function updateGlobeMarkers(cx, cy, R, stageSize, sinLat0, cosLat0) {
        const places = getFilteredPlaces();
        const visibleItems = [];

        for (const place of places) {
            const el = markerEls.get(place.id);
            if (!el) continue;
            const p = projectPoint(place.lon, place.lat, viewLon, sinLat0, cosLat0);
            const px = cx + R * p.x;
            const py = cy - R * p.y;

            const inBounds = px >= 8 && px <= stageSize - 8 && py >= 8 && py <= stageSize - 8;
            if (p.z < 0.08 || !inBounds) {
                el.classList.add("away");
                continue;
            }

            el.classList.remove("away");
            el.classList.toggle("active", place.id === activePlaceId);
            // Offset marker so the pin dot sits directly on (px, py) while label extends right
            el.style.left = `${px}px`;
            el.style.top = `${py}px`;
            el.style.transform = "translate(-7px, -50%)";
            el.style.zIndex = place.id === activePlaceId ? "5" : "2";
            visibleItems.push({ place, el, px, py });
        }

        // Label collision avoidance: active place always keeps its label
        visibleItems.sort((a, b) => {
            if (a.place.id === activePlaceId) return -1;
            if (b.place.id === activePlaceId) return 1;
            return b.py - a.py;
        });

        const occupied = [];
        for (const item of visibleItems) {
            const box = { x1: item.px - 6, y1: item.py - 11, x2: item.px + 86, y2: item.py + 11 };
            if (item.place.id === activePlaceId) {
                item.el.classList.remove("tight");
                occupied.push(box);
                continue;
            }
            const collides = occupied.some(
                (o) => !(box.x2 < o.x1 || box.x1 > o.x2 || box.y2 < o.y1 || box.y1 > o.y2)
            );
            item.el.classList.toggle("tight", collides);
            if (!collides) occupied.push(box);
        }
    }

    function flyTo(targetLat, targetLon) {
        if (flyAnimId) cancelAnimationFrame(flyAnimId);
        const startLon = viewLon;
        const startLat = viewLat;
        let dLon = targetLon - startLon;
        while (dLon > 180) dLon -= 360;
        while (dLon < -180) dLon += 360;
        const dLat = targetLat - startLat;

        const duration = 520;
        const t0 = performance.now();

        function tick(now) {
            const p = Math.min(1, (now - t0) / duration);
            const ease = 1 - Math.pow(1 - p, 3);
            viewLon = startLon + dLon * ease;
            viewLat = Math.max(-75, Math.min(75, startLat + dLat * ease));
            drawGlobe();
            if (p < 1) {
                flyAnimId = requestAnimationFrame(tick);
            } else {
                flyAnimId = null;
            }
        }
        flyAnimId = requestAnimationFrame(tick);
    }

    function selectPlace(placeId, animate) {
        activePlaceId = placeId;
        document.querySelectorAll(".fp-place-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.id === placeId);
        });
        const target = FOOTPRINTS_DATA.find((p) => p.id === placeId);
        if (target && animate) {
            flyTo(target.lat, target.lon);
        } else {
            drawGlobe();
        }
    }

    function renderFootprintsUI(lang) {
        const places = getFilteredPlaces();

        // Summary count
        const summaryEl = document.getElementById("fpSummary");
        if (summaryEl) {
            if (currentFilter === "all") {
                summaryEl.textContent = lang === "zh"
                    ? `已点亮 ${FOOTPRINTS_DATA.length} 座城市`
                    : `${FOOTPRINTS_DATA.length} places`;
            } else {
                summaryEl.textContent = lang === "zh"
                    ? `${places.length} / ${FOOTPRINTS_DATA.length} 座城市`
                    : `${places.length} of ${FOOTPRINTS_DATA.length} places`;
            }
        }

        // Category filter buttons (auto-show categories that have >= 1 item)
        const filtersEl = document.getElementById("fpFilters");
        if (filtersEl) {
            const availableCats = ["all", ...["conf", "study", "work", "trip"].filter(
                (c) => FOOTPRINTS_DATA.some((p) => p.cats.includes(c))
            )];
            filtersEl.innerHTML = availableCats.map((cat) => {
                const label = CATEGORY_META[cat][lang] || CATEGORY_META[cat].en;
                const activeCls = cat === currentFilter ? " active" : "";
                const dotHtml = cat === "all" ? "" : `<span class="fp-dot" data-cat="${cat}"></span>`;
                return `<button type="button" class="fp-filter-btn${activeCls}" data-cat="${cat}">${dotHtml}${label}</button>`;
            }).join("");

            filtersEl.querySelectorAll(".fp-filter-btn").forEach((btn) => {
                btn.addEventListener("click", () => {
                    currentFilter = btn.dataset.cat;
                    const list = getFilteredPlaces();
                    const first = list[0];
                    if (first && !list.some((p) => p.id === activePlaceId)) {
                        activePlaceId = first.id;
                    }
                    renderFootprintsUI(getLang());
                    if (first) {
                        const focusItem = list.find((p) => p.id === activePlaceId) || first;
                        flyTo(focusItem.lat, focusItem.lon);
                    }
                });
            });
        }

        // Places list
        const placesEl = document.getElementById("fpPlaces");
        if (placesEl) {
            placesEl.innerHTML = places.map((p) => {
                const copy = p[lang] || p.en;
                const activeCls = p.id === activePlaceId ? " active" : "";
                const dotCat = resolvePlaceDotCat(p);
                return `<li class="fp-place-item">
                    <button type="button" class="fp-place-btn${activeCls}" data-id="${p.id}">
                        <span class="fp-dot" data-cat="${dotCat}"></span>
                        <span class="fp-place-main">
                            <span class="fp-place-city">${copy.city}</span>
                            <span class="fp-place-meta">${copy.meta}</span>
                        </span>
                        <span class="fp-place-year">${p.year}</span>
                    </button>
                </li>`;
            }).join("");

            placesEl.querySelectorAll(".fp-place-btn").forEach((btn) => {
                btn.addEventListener("click", () => selectPlace(btn.dataset.id, true));
            });
        }

        buildGlobeMarkerDOM();
        drawGlobe();
    }

    function initGlobeControls() {
        const canvas = document.getElementById("globeCanvas");
        const zoomInBtn = document.getElementById("globeZoomIn");
        const zoomOutBtn = document.getElementById("globeZoomOut");
        if (!canvas) return;

        let dragging = false;
        let lastX = 0;
        let lastY = 0;

        canvas.addEventListener("pointerdown", (e) => {
            if (flyAnimId) {
                cancelAnimationFrame(flyAnimId);
                flyAnimId = null;
            }
            dragging = true;
            lastX = e.clientX;
            lastY = e.clientY;
            try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        });

        canvas.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            lastX = e.clientX;
            lastY = e.clientY;

            const sensitivity = 0.42 / zoom;
            viewLon -= dx * sensitivity;
            viewLat = Math.max(-75, Math.min(75, viewLat + dy * sensitivity));
            drawGlobe();
        });

        function endDrag(e) {
            if (!dragging) return;
            dragging = false;
            try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
        }

        canvas.addEventListener("pointerup", endDrag);
        canvas.addEventListener("pointercancel", endDrag);

        function syncZoomButtons() {
            if (zoomInBtn) zoomInBtn.disabled = zoom >= MAX_ZOOM - 0.01;
            if (zoomOutBtn) zoomOutBtn.disabled = zoom <= MIN_ZOOM + 0.01;
        }

        if (zoomInBtn) {
            zoomInBtn.addEventListener("click", () => {
                zoom = Math.min(MAX_ZOOM, +(zoom + 0.4).toFixed(2));
                syncZoomButtons();
                drawGlobe();
            });
        }

        if (zoomOutBtn) {
            zoomOutBtn.addEventListener("click", () => {
                zoom = Math.max(MIN_ZOOM, +(zoom - 0.4).toFixed(2));
                syncZoomButtons();
                drawGlobe();
            });
        }

        syncZoomButtons();
        window.addEventListener("resize", () => drawGlobe());
    }

    /* ==========================================================
       5. BOOTSTRAP & LANGUAGE SWITCH SYNC
       ========================================================== */
    async function initMiscPage() {
        const lang = getLang();
        renderAchievements(lang);
        renderFootprintsUI(lang);
        initGlobeControls();

        try {
            const res = await fetch("static/land-110m.json");
            if (res.ok) {
                const topo = await res.json();
                landPolygons = decodeTopoJsonLand(topo);
                drawGlobe();
            }
        } catch (err) {
            console.error("Failed to load world land data:", err);
        }
    }

    window.addEventListener("site-lang-change", (e) => {
        const lang = (e.detail && e.detail.lang) || getLang();
        renderAchievements(lang);
        renderFootprintsUI(lang);
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initMiscPage);
    } else {
        initMiscPage();
    }
})();
