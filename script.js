/* ========================================
   Markdown Parser (lightweight)
   ======================================== */
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function parseInlineMarkdown(text) {
    return text
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function markdownToHtml(markdown) {
    const normalized = markdown.replace(/\r\n/g, "\n");

    if (/<\s*[a-zA-Z!/][^>]*>/.test(normalized)) {
        return normalized;
    }

    const lines = normalized.split("\n");
    const html = [];
    let inList = false;

    for (const rawLine of lines) {
        const line = rawLine.trim();

        if (!line) {
            if (inList) { html.push("</ul>"); inList = false; }
            continue;
        }

        const heading = line.match(/^(#{1,6})\s+(.+)$/);
        if (heading) {
            if (inList) { html.push("</ul>"); inList = false; }
            const level = heading[1].length;
            const content = parseInlineMarkdown(escapeHtml(heading[2]));
            html.push(`<h${level}>${content}</h${level}>`);
            continue;
        }

        const listItem = line.match(/^[-*]\s+(.+)$/);
        if (listItem) {
            if (!inList) { html.push("<ul>"); inList = true; }
            html.push(`<li>${parseInlineMarkdown(escapeHtml(listItem[1]))}</li>`);
            continue;
        }

        if (inList) { html.push("</ul>"); inList = false; }
        html.push(`<p>${parseInlineMarkdown(escapeHtml(line))}</p>`);
    }

    if (inList) html.push("</ul>");
    return html.join("\n");
}

/* ========================================
   Markdown Section Loader (Bilingual + Cached)
   ======================================== */
const mdCache = new Map();
let currentRenderId = 0;

function resolveMdPath(basePath, lang) {
    if (lang === "zh" && basePath.endsWith(".md") && !basePath.endsWith("_zh.md")) {
        return basePath.slice(0, -3) + "_zh.md";
    }
    return basePath;
}

async function fetchMarkdownText(url) {
    if (mdCache.has(url)) {
        return mdCache.get(url);
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    mdCache.set(url, text);
    return text;
}

async function loadMarkdownSections(explicitLang) {
    const sections = document.querySelectorAll("[data-md]");
    if (!sections.length) return;

    const lang = explicitLang || (window.SiteI18n ? window.SiteI18n.getLang() : "en");
    const renderId = ++currentRenderId;
    const isFileProtocol = window.location.protocol === "file:";
    let hasFailure = false;

    await Promise.all(
        Array.from(sections).map(async (el) => {
            const basePath = el.getAttribute("data-md");
            if (!basePath) return;
            const targetPath = resolveMdPath(basePath, lang);

            try {
                let rawText;
                try {
                    rawText = await fetchMarkdownText(targetPath);
                } catch (err) {
                    if (targetPath !== basePath) {
                        rawText = await fetchMarkdownText(basePath);
                    } else {
                        throw err;
                    }
                }
                if (renderId !== currentRenderId) return;
                el.innerHTML = markdownToHtml(rawText);
            } catch (e) {
                if (renderId !== currentRenderId) return;
                hasFailure = true;
                el.innerHTML = `<p>Could not load <code>${targetPath}</code>.</p>`;
                console.error(e);
            }
        })
    );

    if (hasFailure && isFileProtocol && !document.querySelector(".local-preview-warning")) {
        const w = document.createElement("div");
        w.className = "local-preview-warning";
        w.innerHTML =
            "<strong>Local preview note:</strong> Opened via <code>file://</code> — " +
            "browser security blocks loading <code>.md</code> files. " +
            "Run <code>python3 -m http.server 8000</code> and open <code>http://localhost:8000</code>.";
        document.body.prepend(w);
    }
}

/* ========================================
   Page Init & Language Change Listener
   ======================================== */
window.addEventListener("site-lang-change", (e) => {
    loadMarkdownSections(e.detail && e.detail.lang);
});

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => loadMarkdownSections());
} else {
    loadMarkdownSections();
}
