export interface ResearchPillar {
  index: string;
  id: string;
  en: { title: string; desc: string; tags: string[] };
  zh: { title: string; desc: string; tags: string[] };
}

export interface NewsItem {
  year: string;
  dateEn: string;
  dateZh: string;
  tagEn: string;
  tagZh: string;
  type: 'paper' | 'milestone' | 'award' | 'offer';
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
  href?: string;
}

/**
 * Controls how many top/recent items are displayed on the Homepage Overview (`/`).
 * Full lists are always available on `/news/`, `/publications/`, and `/experience/`.
 */
export const HOME_LIMITS = {
  news: 6,
  education: 3,
  workExperience: 3,
  awards: 8,
};

const MAYU_ICON_HTML =
  '<svg class="mayu-inline-icon" viewBox="3.5 7 41 34" fill="none" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 11L24 25L35.5 11M24 25L24 37" stroke="var(--mayu-y)"/><path d="M7.5 37L12.5 11M40.5 37L35.5 11" stroke="var(--mayu-leg)"/></svg>';

const GOOSE_ICON_HTML =
  '<img src="/img/logos/u-a-goose.png" alt="" class="goose-inline-icon" aria-hidden="true" />';

export const PROFILE = {
  email: 'genghe02@gmail.com',
  github: 'https://github.com/genghe02',
  scholar: 'https://scholar.google.com/citations?hl=zh-CN&user=q6OFEUwAAAAJ&view_op=list_works',
  bookingUrl: 'https://calendar.notion.so/meet/hegeng/xxeap4q5o',
  calendarEmbedUrl:
    'https://calendar.google.com/calendar/embed?src=510d0619875494b1c2e5beccca136e1478d72aad47f52fcac70a5ab39aaf7e5e%40group.calendar.google.com&src=7cb03d1d7b9c3b86b4db78d24a6c72e172ab9e50c6ad1ecbdc1be75a1358c3dd%40group.calendar.google.com&src=0cabf1c1ded014e0f2e753d5622d49e2793b71b683f004280714686749a4ff68%40group.calendar.google.com&src=genghe02%40gmail.com&color=%237c5cbf&color=%230e7c86&color=%23e76f51&color=%23264653&ctz=Asia%2FShanghai&mode=WEEK&wkst=2&showPrint=0&showTabs=1&showCalendars=1&showTz=0',
  portrait: '/img/hero-portrait-2026.jpg',

  statusBadge: {
    en: 'Incoming Ph.D. @ HKUST(GZ) DSA · Jan 2027',
    zh: '港科广 DSA 准博士生 · 2027.01 入学',
  },

  currentRole: {
    en: 'Research Engineer @ Singapore Management University',
    zh: '新加坡管理大学 (SMU) · 科研工程师',
  },

  bioParagraphs: {
    en: [
      `I am an incoming <strong>Ph.D. student</strong> in the Data Science and Analytics (DSA) Thrust at <a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener noreferrer">HKUST(GZ)</a> (starting January 2027), advised by <a href="https://v587su.github.io/" target="_blank" rel="noopener noreferrer">Prof. Zhensu Sun</a> at <a href="https://github.com/MayuLab" target="_blank" rel="noopener noreferrer" class="mayu-inline">${MAYU_ICON_HTML}<strong>MAYU Lab</strong></a> and working in close collaboration with <a href="https://homepage.zhouyang.me/" target="_blank" rel="noopener noreferrer">Prof. Zhou Yang</a> (<a href="https://u-a-goose.github.io/" target="_blank" rel="noopener noreferrer" class="goose-inline">${GOOSE_ICON_HTML}<strong>U-A-Goose</strong></a> — where, thanks to legendary Canadian visa processing speed, I am also proudly enshrined in its <a href="https://u-a-goose.github.io/#honor-heading" target="_blank" rel="noopener noreferrer">Hall of Honor</a> 🪿😂). Currently, I am a Research Engineer at <a href="https://www.smu.edu.sg/" target="_blank" rel="noopener noreferrer">Singapore Management University (SMU)</a>, working closely with Prof. Zhensu Sun and <a href="http://www.mysmu.edu/faculty/davidlo/" target="_blank" rel="noopener noreferrer">Prof. David Lo</a>.`,
      'Previously, I received my MPhil in Artificial Intelligence from <a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener noreferrer">HKUST(GZ)</a> in 2026 under the supervision of <a href="https://xuminghu.github.io/" target="_blank" rel="noopener noreferrer">Prof. Xuming Hu</a>, and my B.Eng. in Software Engineering from <a href="https://www.cupk.edu.cn/" target="_blank" rel="noopener noreferrer">CUPK</a>.',
      'My research centers on <strong>Code LLMs</strong>, <strong>LLM compression</strong>, and <strong>LLM interpretability</strong> — understanding internal representations and reasoning mechanisms of foundation models while making them more compact, efficient, and transparent. Earlier work also explored LLM safety, trustworthiness, and fine-grained medical alignment.',
    ],
    zh: [
      `我将于 <strong>2027 年 1 月</strong>入学<a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener noreferrer">香港科技大学（广州）</a>数据科学与分析学域（DSA Thrust）攻读<strong>博士学位（Ph.D.）</strong>，在 <a href="https://github.com/MayuLab" target="_blank" rel="noopener noreferrer" class="mayu-inline">${MAYU_ICON_HTML}<strong>码语实验室 (MAYU Lab)</strong></a> 师从<a href="https://v587su.github.io/" target="_blank" rel="noopener noreferrer">孙振俗教授 (Prof. Zhensu Sun)</a>，并在博士期间与<a href="https://homepage.zhouyang.me/" target="_blank" rel="noopener noreferrer">杨洲教授 (Prof. Zhou Yang)</a>（<a href="https://u-a-goose.github.io/" target="_blank" rel="noopener noreferrer" class="goose-inline">${GOOSE_ICON_HTML}<strong>U-A-Goose</strong></a>）紧密合作——顺便一提，拜加拿大签证“玄学审理速度”所赐，我还光荣登上了组里的保留节目 <a href="https://u-a-goose.github.io/#honor-heading" target="_blank" rel="noopener noreferrer">U-A-Goose「光荣榜」(Hall of Honor)</a> 🪿😂。目前我在<a href="https://www.smu.edu.sg/" target="_blank" rel="noopener noreferrer">新加坡管理大学 (SMU)</a> 担任科研工程师（Research Engineer），与孙振俗教授及 <a href="http://www.mysmu.edu/faculty/davidlo/" target="_blank" rel="noopener noreferrer">Prof. David Lo</a> 紧密合作。`,
      '此前，我于 2026 年在<a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener noreferrer">香港科技大学（广州）</a>获得人工智能哲学硕士（MPhil）学位，师从<a href="https://xuminghu.github.io/" target="_blank" rel="noopener noreferrer">胡旭明教授 (Prof. Xuming Hu)</a>；本科毕业于<a href="https://www.cupk.edu.cn/" target="_blank" rel="noopener noreferrer">中国石油大学（北京）克拉玛依校区</a>软件工程专业。',
      '我的研究兴趣聚焦于<strong>代码大模型 (Code LLMs)</strong>、<strong>大模型压缩 (LLM Compression)</strong> 与<strong>大模型可解释性 (LLM Interpretability)</strong>，致力于探索基础模型的内部表征与推理机制，使其更加轻量化、高效且透明；过往研究亦涵盖大模型安全对齐、医疗细粒度奖励建模与知识更新。',
    ],
  },
};

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    index: '01',
    id: 'code-llms',
    en: {
      title: 'Code LLMs',
      desc: 'Advancing code generation, complex reasoning, and reliable evaluation for programming foundation models.',
      tags: ['Code Generation', 'Reasoning', 'Evaluation'],
    },
    zh: {
      title: '代码大模型',
      desc: '面向代码生成、复杂推理与程序理解的基础大模型能力提升与可靠评测。',
      tags: ['代码生成', '复杂推理', '能力评测'],
    },
  },
  {
    index: '02',
    id: 'llm-compression',
    en: {
      title: 'LLM Compression',
      desc: 'Context and model compression for compact, low-latency reasoning without sacrificing fidelity.',
      tags: ['Context Compression', 'Efficient Inference', 'Compactness'],
    },
    zh: {
      title: '大模型压缩',
      desc: '探索上下文压缩与模型轻量化技术，在保持推理精度的同时降低计算开销。',
      tags: ['上下文压缩', '高效推理', '轻量化'],
    },
  },
  {
    index: '03',
    id: 'llm-interpretability',
    en: {
      title: 'LLM Interpretability',
      desc: 'Probing internal representations, representation drift, and transparent decision mechanisms.',
      tags: ['Internal Representations', 'Mechanisms', 'Transparency'],
    },
    zh: {
      title: '大模型可解释性',
      desc: '剖析大模型内部知识表征、微调偏移与推理轨迹，打开黑盒决策机制。',
      tags: ['内部表征', '机理剖析', '透明可控'],
    },
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    year: '2026',
    dateEn: 'Aug 2026',
    dateZh: '2026.08',
    tagEn: 'EMNLP 2026',
    tagZh: '论文录用',
    type: 'paper',
    titleEn: 'SEER-Bench accepted to EMNLP 2026 Findings',
    titleZh: 'SEER-Bench 论文被 EMNLP 2026 Findings 录用',
    descEn: 'Dense clinical contrasts via Extended Matching Questions enable stable medical knowledge updating.',
    descZh: '提出时序锚定肿瘤分期基准 SEER-Bench，揭示高密度临床对比监督对模型知识更新的优势。',
    href: 'https://aclanthology.org/2026.findings-emnlp.1271/',
  },
  {
    year: '2026',
    dateEn: 'Jul 2026',
    dateZh: '2026.07',
    tagEn: 'Position',
    tagZh: '科研入职',
    type: 'milestone',
    titleEn: 'Joined Singapore Management University (SMU) as Research Engineer',
    titleZh: '加入新加坡管理大学 (SMU) 担任科研工程师',
    descEn: 'Focusing on Code LLMs, model compression, and LLM interpretability.',
    descZh: '围绕代码大模型、模型压缩与大模型可解释性开展研究。',
  },
  {
    year: '2026',
    dateEn: 'Jul 2026',
    dateZh: '2026.07',
    tagEn: 'COLM 2026',
    tagZh: '论文录用',
    type: 'paper',
    titleEn: 'SPIKE-Bench accepted to COLM 2026',
    titleZh: 'SPIKE-Bench 论文被 COLM 2026 录用',
    descEn: 'Quantifying functional biosecurity risks across 32 LLMs beyond surface refusal rates.',
    descZh: '系统量化 32 个大模型的功能性生物安全风险，并提出 BioSafe-Guard 防御筛选器。',
    href: 'https://arxiv.org/abs/2608.02684',
  },
  {
    year: '2026',
    dateEn: 'May 2026',
    dateZh: '2026.05',
    tagEn: 'Degree',
    tagZh: '学位答辩',
    type: 'milestone',
    titleEn: 'Passed MPhil thesis defense at HKUST(GZ)',
    titleZh: '顺利通过香港科技大学（广州）硕士学位论文答辩',
    descEn: 'Successfully defended MPhil thesis in Artificial Intelligence on May 11, 2026.',
    descZh: '于 2026 年 5 月 11 日顺利通过人工智能哲学硕士（MPhil）学位论文答辩。',
  },
  {
    year: '2026',
    dateEn: 'Apr 2026',
    dateZh: '2026.04',
    tagEn: 'ACL 2026 Main',
    tagZh: '主会一作',
    type: 'paper',
    titleEn: 'First-author paper ProMedical accepted to ACL 2026 Main',
    titleZh: '第一作者论文 ProMedical 被 ACL 2026 主会录用',
    descEn: 'Hierarchical physician-derived rubrics and multi-dimensional reward modeling for medical LLMs.',
    descZh: '提出融合分层临床准则与多维奖励模型的医疗大模型对齐框架 ProMedical。',
    href: 'https://arxiv.org/abs/2604.08326',
  },
  {
    year: '2024',
    dateEn: 'Jun 2024',
    dateZh: '2024.06',
    tagEn: 'Honor',
    tagZh: '荣誉奖项',
    type: 'award',
    titleEn: 'Received Outstanding Undergraduate Graduation Project (Top 4/159) at CUPK',
    titleZh: '获评本科优秀毕业设计（专业前 4/159）',
    descEn: 'Received the Outstanding Undergraduate Graduation Project honor (Top 4/159) and graduated with B.Eng. in Software Engineering from CUPK.',
    descZh: '在中国石油大学（北京）克拉玛依校区获评本科优秀毕业设计（专业前 4/159），顺利获得工学学士学位。',
  },
  {
    year: '2024',
    dateEn: 'Jan 2024',
    dateZh: '2024.01',
    tagEn: 'Offer',
    tagZh: '录取通知',
    type: 'offer',
    titleEn: 'Received full-scholarship MPhil offer from HKUST(GZ)',
    titleZh: '获香港科技大学（广州）全额奖学金录取',
    descEn: 'Received a full-scholarship MPhil offer in Artificial Intelligence from The Hong Kong University of Science and Technology (Guangzhou).',
    descZh: '收到香港科技大学（广州）人工智能方向哲学硕士（MPhil）全额奖学金录取通知。',
  },
  {
    year: '2023',
    dateEn: 'Oct 2023',
    dateZh: '2023.10',
    tagEn: 'Research',
    tagZh: '科研起点',
    type: 'milestone',
    titleEn: 'Started my first research journey at CUHK-Shenzhen',
    titleZh: '在香港中文大学（深圳）开启科研之旅',
    descEn: 'Joined The Chinese University of Hong Kong (Shenzhen) as a Research Assistant, taking my first step into academic research.',
    descZh: '加入香港中文大学（深圳）担任科研助理，正式迈出学术研究的第一步。',
  },
];
