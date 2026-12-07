/**
 * Shared page logic: bilingual i18n (EN / 中文), active nav link, mobile menu, scroll shadow.
 */
(function () {
    const STORAGE_KEY = "site_lang";

    const TRANSLATIONS = {
        en: {
            "nav.logo": "He's Homepage",
            "nav.about": "About",
            "nav.news": "News",
            "nav.papers": "Publications",
            "nav.experience": "Experience",
            "nav.misc": "Misc",
            "nav.schedule": "Schedule",

            "profile.name": 'He Geng <span class="profile-name-cn">(耿赫)</span>',
            "profile.role": "Incoming Ph.D. @ HKUST(GZ)",
            "profile.interestsTitle": "Research Interests",
            "profile.tag1": "Code LLMs",
            "profile.tag2": "LLM Compression",
            "profile.tag3": "LLM Interpretability",
            "profile.email": "Email",
            "profile.github": "GitHub",
            "profile.scholar": "Scholar",

            "about.title": "About Me",
            "news.title": "News",
            "papers.title": "Publications",
            "exp.title": "Experience",
            "exp.awardsTitle": "Awards (Selected)",

            "misc.title": "Odds and Ends",
            "misc.desc": "Places I have studied, worked, and explored — alongside a pixel-art log of milestones along the way.",
            "misc.fpTitle": "Footprints since 2020",
            "misc.globeHint": "Drag to turn",
            "misc.mcTitle": "Life achievements",
            "misc.mcAppBtn": "Open App ↗",
            "misc.mcSideTitle": "Side quests",
            "misc.closingNote": "More footprints and side quests will unlock along the journey.",

            "sched.title": "Schedule a Meeting",
            "sched.desc": "Happy to discuss research, collaborations, or just chat over coffee. Pick a time that works for you below.",
            "sched.bookTitle": "Book a 1:1 with me",
            "sched.bookDesc": "Powered by Notion Calendar — free slots are auto-detected from my live schedule.",
            "sched.pickBtn": "Pick a time",
            "sched.calTitle": "My Calendar",
            "sched.calDesc": "Live view of my schedule for reference. Use the booking link above to reserve a slot.",

            "footer.copy": "© 2026 He Geng. Built with care."
        },
        zh: {
            "nav.logo": "耿赫的主页",
            "nav.about": "关于我",
            "nav.news": "最新动态",
            "nav.papers": "发表论文",
            "nav.experience": "教育与经历",
            "nav.misc": "杂记",
            "nav.schedule": "预约交流",

            "profile.name": '耿赫 <span class="profile-name-cn">(He Geng)</span>',
            "profile.role": "港科广 DSA 学域准博士生 (2027.01)",
            "profile.interestsTitle": "研究方向",
            "profile.tag1": "代码大模型",
            "profile.tag2": "大模型压缩",
            "profile.tag3": "大模型可解释性",
            "profile.email": "邮箱",
            "profile.github": "GitHub",
            "profile.scholar": "学术",

            "about.title": "个人简介",
            "news.title": "最新动态",
            "papers.title": "发表论文",
            "exp.title": "教育与经历",
            "exp.awardsTitle": "主要荣誉与奖项",

            "misc.title": "足迹与拾遗",
            "misc.desc": "记录求学、科研与旅途走过的城市足迹，以及像 Minecraft 进度一样点亮的人生成就树。",
            "misc.fpTitle": "2020 年以来的足迹",
            "misc.globeHint": "拖拽旋转地球",
            "misc.mcTitle": "人生成就",
            "misc.mcAppBtn": "体验互动版 ↗",
            "misc.mcSideTitle": "支线任务",
            "misc.closingNote": "旅途仍在继续，更多足迹与支线成就持续解锁中。",

            "sched.title": "预约交流",
            "sched.desc": "欢迎探讨学术研究、科研合作，或约一杯咖啡轻松交流。可在下方选择方便的时间。",
            "sched.bookTitle": "预约 1 对 1 交流",
            "sched.bookDesc": "基于 Notion Calendar 自动检测我的空闲时段，点击右侧按钮即可预约。",
            "sched.pickBtn": "选择时间",
            "sched.calTitle": "我的实时日程",
            "sched.calDesc": "下方为我的实时日程参考，如需预约请点击上方按钮选择时段。",

            "footer.copy": "© 2026 耿赫 (He Geng). 用心构建."
        }
    };

    const PAGE_TITLES = {
        "index.html": { en: "He Geng (耿赫)", zh: "耿赫 (He Geng) - 个人学术主页" },
        "news.html": { en: "News - He's Homepage", zh: "最新动态 - 耿赫的主页" },
        "papers.html": { en: "Publications - He's Homepage", zh: "发表论文 - 耿赫的主页" },
        "experience.html": { en: "Experience - He's Homepage", zh: "教育与经历 - 耿赫的主页" },
        "misc.html": { en: "Misc - He's Homepage", zh: "杂记 - 耿赫的主页" },
        "schedule.html": { en: "Schedule - He's Homepage", zh: "预约交流 - 耿赫的主页" }
    };

    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf("/") + 1) || "index.html";

    function detectInitialLang() {
        try {
            const params = new URLSearchParams(window.location.search);
            const qLang = params.get("lang");
            if (qLang === "zh" || qLang === "en") {
                localStorage.setItem(STORAGE_KEY, qLang);
                return qLang;
            }
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "zh" || saved === "en") {
                return saved;
            }
        } catch (_) {
            // Ignore storage access errors in private browsing modes
        }
        return "en";
    }

    let currentLang = detectInitialLang();

    function applyStaticI18n(lang) {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
        document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

        const titleEntry = PAGE_TITLES[file] || PAGE_TITLES["index.html"];
        if (titleEntry && titleEntry[lang]) {
            document.title = titleEntry[lang];
        }

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (key && dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach((el) => {
            const key = el.getAttribute("data-i18n-html");
            if (key && dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll(".lang-opt[data-lang-opt]").forEach((opt) => {
            opt.classList.toggle("active", opt.getAttribute("data-lang-opt") === lang);
        });
    }

    function setLang(nextLang) {
        if (nextLang !== "en" && nextLang !== "zh") return;
        currentLang = nextLang;
        try {
            localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (_) {}
        applyStaticI18n(currentLang);
        window.dispatchEvent(new CustomEvent("site-lang-change", { detail: { lang: currentLang } }));
    }

    window.SiteI18n = {
        getLang: () => currentLang,
        setLang
    };

    // Apply synchronously right away to avoid flash of wrong language
    applyStaticI18n(currentLang);

    function initInteractiveUI() {
        // Highlight active nav link
        document.querySelectorAll(".nav-links a").forEach((a) => {
            const href = a.getAttribute("href");
            if (href === file || (file === "" && href === "index.html")) {
                a.classList.add("active");
            }
        });

        // Language switcher click handler
        const langToggle = document.getElementById("langToggle");
        if (langToggle) {
            langToggle.addEventListener("click", (e) => {
                const clickedOpt = e.target.closest("[data-lang-opt]");
                if (clickedOpt) {
                    const targetLang = clickedOpt.getAttribute("data-lang-opt");
                    setLang(targetLang === currentLang ? (currentLang === "en" ? "zh" : "en") : targetLang);
                } else {
                    setLang(currentLang === "en" ? "zh" : "en");
                }
            });
        }

        // Navbar scroll shadow
        const navbar = document.getElementById("navbar");
        if (navbar) {
            const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 10);
            window.addEventListener("scroll", onScroll);
            onScroll();
        }

        // Mobile menu toggle
        const btn = document.getElementById("mobileMenuBtn");
        const links = document.getElementById("navLinks");
        if (btn && links) {
            btn.addEventListener("click", () => {
                btn.classList.toggle("active");
                links.classList.toggle("active");
            });
            links.querySelectorAll("a").forEach((a) =>
                a.addEventListener("click", () => {
                    btn.classList.remove("active");
                    links.classList.remove("active");
                })
            );
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initInteractiveUI);
    } else {
        initInteractiveUI();
    }
})();
