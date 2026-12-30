export interface ExperienceItem {
  id: string;
  logo: string;
  orgEn: string;
  orgZh: string;
  shortOrgEn: string;
  shortOrgZh: string;
  roleEn: string;
  roleZh: string;
  dateEn: string;
  dateZh: string;
  locationEn?: string;
  locationZh?: string;
  highlight?: boolean;
  bulletsEn: string[];
  bulletsZh: string[];
}

export interface AwardItem {
  year: string;
  tier: 'top' | 'national' | 'regional';
  titleEn: string;
  titleZh: string;
}

const MAYU_ICON_HTML =
  '<svg class="mayu-inline-icon" viewBox="3.5 7 41 34" fill="none" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 11L24 25L35.5 11M24 25L24 37" stroke="var(--mayu-y)"/><path d="M7.5 37L12.5 11M40.5 37L35.5 11" stroke="var(--mayu-leg)"/></svg>';

const GOOSE_ICON_HTML =
  '<img src="/img/logos/u-a-goose.png" alt="" class="goose-inline-icon" aria-hidden="true" />';

export const EDUCATION: ExperienceItem[] = [
  {
    id: 'hkustgz-phd',
    logo: '/img/logos/hkust-gz.png',
    orgEn: 'The Hong Kong University of Science and Technology (Guangzhou)',
    orgZh: '香港科技大学（广州）',
    shortOrgEn: 'HKUST(GZ)',
    shortOrgZh: '港科广',
    roleEn: 'Ph.D. in Data Science and Analytics (DSA Thrust)',
    roleZh: '数据科学与分析学域 (DSA Thrust) · 博士研究生 (Ph.D.)',
    dateEn: '2027.01 (Incoming)',
    dateZh: '2027.01（即将入学）',
    locationEn: 'Guangzhou, China',
    locationZh: '中国 · 广州',
    highlight: true,
    bulletsEn: [
      `Advisor: <a href="https://v587su.github.io/" target="_blank" rel="noopener noreferrer">Prof. Zhensu Sun</a> (<a href="https://github.com/MayuLab" target="_blank" rel="noopener noreferrer" class="mayu-inline">${MAYU_ICON_HTML}<strong>MAYU Lab</strong></a>), in close collaboration with <a href="https://homepage.zhouyang.me/" target="_blank" rel="noopener noreferrer">Prof. Zhou Yang</a> (<a href="https://u-a-goose.github.io/" target="_blank" rel="noopener noreferrer" class="goose-inline">${GOOSE_ICON_HTML}<strong>U-A-Goose</strong></a> · <a href="https://u-a-goose.github.io/#honor-heading" target="_blank" rel="noopener noreferrer">Hall of Honor</a> 🪿).`,
      'Research on Code LLMs, LLM compression, and LLM interpretability.',
    ],
    bulletsZh: [
      `导师：<a href="https://v587su.github.io/" target="_blank" rel="noopener noreferrer">孙振俗教授 (Prof. Zhensu Sun)</a>（<a href="https://github.com/MayuLab" target="_blank" rel="noopener noreferrer" class="mayu-inline">${MAYU_ICON_HTML}<strong>码语实验室 MAYU Lab</strong></a>），并与<a href="https://homepage.zhouyang.me/" target="_blank" rel="noopener noreferrer">杨洲教授 (Prof. Zhou Yang)</a>（<a href="https://u-a-goose.github.io/" target="_blank" rel="noopener noreferrer" class="goose-inline">${GOOSE_ICON_HTML}<strong>U-A-Goose</strong></a> · <a href="https://u-a-goose.github.io/#honor-heading" target="_blank" rel="noopener noreferrer">光荣榜</a> 🪿）紧密合作。`,
      '研究方向聚焦代码大模型、大模型压缩与大模型可解释性。',
    ],
  },
  {
    id: 'hkustgz-mphil',
    logo: '/img/logos/hkust-gz.png',
    orgEn: 'The Hong Kong University of Science and Technology (Guangzhou)',
    orgZh: '香港科技大学（广州）',
    shortOrgEn: 'HKUST(GZ)',
    shortOrgZh: '港科广',
    roleEn: 'MPhil in Artificial Intelligence',
    roleZh: '人工智能 · 哲学硕士 (MPhil)',
    dateEn: '2024.09 – 2026.07',
    dateZh: '2024.09 – 2026.07',
    locationEn: 'Guangzhou, China',
    locationZh: '中国 · 广州',
    bulletsEn: [
      'Advisors: <a href="https://xuminghu.github.io/" target="_blank" rel="noopener noreferrer">Prof. Xuming Hu</a> and <a href="https://teacher.bupt.edu.cn/yangcheng" target="_blank" rel="noopener noreferrer">Prof. Cheng Yang</a>.',
      'Focused on trustworthy LLMs, code foundation models, and reliable alignment.',
    ],
    bulletsZh: [
      '导师：<a href="https://xuminghu.github.io/" target="_blank" rel="noopener noreferrer">胡旭明教授 (Prof. Xuming Hu)</a>、<a href="https://teacher.bupt.edu.cn/yangcheng" target="_blank" rel="noopener noreferrer">杨成教授 (Prof. Cheng Yang)</a>。',
      '围绕可信大语言模型、代码基础模型、安全对齐与可靠评测开展研究。',
    ],
  },
  {
    id: 'cupk-beng',
    logo: '/img/logos/cupk.png',
    orgEn: 'China University of Petroleum-Beijing at Karamay',
    orgZh: '中国石油大学（北京）克拉玛依校区',
    shortOrgEn: 'CUPK',
    shortOrgZh: '中石大（克）',
    roleEn: 'B.Eng. in Software Engineering',
    roleZh: '软件工程 · 工学学士 (B.Eng.)',
    dateEn: '2020.09 – 2024.06',
    dateZh: '2020.09 – 2024.06',
    locationEn: 'Karamay, China',
    locationZh: '中国 · 克拉玛依',
    bulletsEn: [
      'Outstanding Undergraduate Graduation Project (Top 4 / 159).',
    ],
    bulletsZh: [
      '获评校级优秀本科毕业设计（专业前 4 / 159）。',
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'smu-re',
    logo: '/img/logos/smu.png',
    orgEn: 'Singapore Management University (SMU)',
    orgZh: '新加坡管理大学 (Singapore Management University)',
    shortOrgEn: 'SMU',
    shortOrgZh: 'SMU',
    roleEn: 'Research Engineer',
    roleZh: '科研工程师 (Research Engineer)',
    dateEn: '2026.07 – Present',
    dateZh: '2026.07 – 至今',
    locationEn: 'Singapore',
    locationZh: '新加坡',
    highlight: true,
    bulletsEn: [
      'Research on Code LLMs, model compression, and LLM interpretability.',
      'Exploring compact and transparent foundation models for code generation and reasoning.',
    ],
    bulletsZh: [
      '开展代码大模型（Code LLMs）、模型压缩与大模型可解释性研究。',
      '探索面向代码生成与复杂推理的高效、透明基础模型。',
    ],
  },
  {
    id: 'ualberta-ra',
    logo: '/img/logos/ualberta.jpeg',
    orgEn: 'University of Alberta',
    orgZh: '阿尔伯塔大学 (University of Alberta)',
    shortOrgEn: 'UAlberta',
    shortOrgZh: '阿尔伯塔大学',
    roleEn: 'Research Assistant',
    roleZh: '科研助理 (Research Assistant)',
    dateEn: '2025.10',
    dateZh: '2025.10',
    bulletsEn: [
      `Worked with <a href="https://homepage.zhouyang.me/" target="_blank" rel="noopener noreferrer">Prof. Zhou Yang</a> (<a href="https://u-a-goose.github.io/" target="_blank" rel="noopener noreferrer" class="goose-inline">${GOOSE_ICON_HTML}<strong>U-A-Goose</strong></a>) on Code LLM and foundation model research.`,
    ],
    bulletsZh: [
      `与<a href="https://homepage.zhouyang.me/" target="_blank" rel="noopener noreferrer">杨洲教授 (Prof. Zhou Yang)</a>（<a href="https://u-a-goose.github.io/" target="_blank" rel="noopener noreferrer" class="goose-inline">${GOOSE_ICON_HTML}<strong>U-A-Goose</strong></a> 课题组）合作开展代码大模型（Code LLMs）与基础模型相关研究。`,
    ],
  },
  {
    id: 'oppo-intern',
    logo: '/img/logos/oppo.png',
    orgEn: 'OPPO',
    orgZh: 'OPPO',
    shortOrgEn: 'OPPO',
    shortOrgZh: 'OPPO',
    roleEn: 'Algorithm Intern',
    roleZh: '算法实习生',
    dateEn: '2025.08',
    dateZh: '2025.08',
    locationEn: 'Shenzhen, China',
    locationZh: '中国 · 深圳',
    bulletsEn: ['Worked on multimodal large model data pipelines and evaluation.'],
    bulletsZh: ['参与多模态大模型数据与训练流水线构建及评测验证。'],
  },
  {
    id: 'iflytek-intern',
    logo: '/img/logos/iflytek.png',
    orgEn: 'iFlytek Core R&D Platform · AI Research Institute',
    orgZh: '科大讯飞核心研发平台 · AI 研究院',
    shortOrgEn: 'iFlytek',
    shortOrgZh: '科大讯飞',
    roleEn: 'Assistant Algorithm Engineer',
    roleZh: '助理算法工程师',
    dateEn: '2025.05',
    dateZh: '2025.05',
    locationEn: 'Guangzhou, China',
    locationZh: '中国 · 广州',
    bulletsEn: [
      'Worked on LLM safety, reliability, medical alignment, and fine-grained reward modeling.',
    ],
    bulletsZh: [
      '参与大模型安全性、医疗大模型细粒度对齐与奖励建模研究。',
    ],
  },
  {
    id: 'cuhksz-ra',
    logo: '/img/logos/cuhk-sz.png',
    orgEn: 'The Chinese University of Hong Kong (Shenzhen)',
    orgZh: '香港中文大学（深圳）',
    shortOrgEn: 'CUHK-Shenzhen',
    shortOrgZh: '港中深',
    roleEn: 'Research Assistant',
    roleZh: '科研助理 (Research Assistant)',
    dateEn: '2023.11',
    dateZh: '2023.11',
    locationEn: 'Shenzhen, China',
    locationZh: '中国 · 深圳',
    bulletsEn: ['Focused on black-box adversarial attacks and evaluation benchmarks.'],
    bulletsZh: ['聚焦黑盒对抗攻击算法与评测基准构建研究。'],
  },
];

export const AWARDS: AwardItem[] = [
  {
    year: '2024 – 2026',
    tier: 'top',
    titleEn: 'Postgraduate Studentship (Full Scholarship), HKUST(GZ)',
    titleZh: '香港科技大学（广州）研究生全额助学金 (Postgraduate Studentship)',
  },
  {
    year: '2024',
    tier: 'top',
    titleEn: 'Outstanding Undergraduate Graduation Project (Top 4/159), CUPK',
    titleZh: '中国石油大学（北京）克拉玛依校区 优秀本科毕业设计（专业前 4/159）',
  },
  {
    year: '2024, 2022',
    tier: 'national',
    titleEn: 'National College Student Computer Design Competition — Second Prize',
    titleZh: '中国大学生计算机设计大赛 — 国家二等奖',
  },
  {
    year: '2023',
    tier: 'top',
    titleEn: 'PAT (Programming Ability Test) — 2nd Place Nationwide',
    titleZh: 'PAT 计算机程序设计能力考试 — 全国第二名',
  },
  {
    year: '2023',
    tier: 'regional',
    titleEn: 'Undergraduate Academic Scholarship (Third Prize), CUPK',
    titleZh: '中国石油大学（北京）本科校级三等奖学金',
  },
  {
    year: '2023, 2022',
    tier: 'national',
    titleEn: 'GPLT Group Programming Ladder Tournament — National Third Prize',
    titleZh: 'GPLT 团体程序设计天梯赛 — 国家三等奖',
  },
  {
    year: '2022',
    tier: 'national',
    titleEn: 'China Undergraduate Mathematical Contest in Modeling (CUMCM) — National Second Prize',
    titleZh: '高教社杯全国大学生数学建模竞赛 (CUMCM) — 国家二等奖',
  },
  {
    year: '2022',
    tier: 'regional',
    titleEn: 'City Science and Technology Innovation Competition — Gold Award',
    titleZh: '市级科技创新大赛 — 金奖',
  },
  {
    year: '2022',
    tier: 'national',
    titleEn: '"Zhengda Cup" National Market Research and Analysis Competition — Third Prize',
    titleZh: '“正大杯”全国大学生市场调查与分析大赛 — 国家三等奖',
  },
  {
    year: '2022',
    tier: 'national',
    titleEn: 'MathorCup Mathematical Modeling Challenge — National Third Prize',
    titleZh: 'MathorCup 高校数学建模挑战赛 — 国家三等奖',
  },
  {
    year: '2022',
    tier: 'national',
    titleEn: 'Shuwei Cup Mathematical Modeling Competition — National Third Prize',
    titleZh: '“数维杯”全国大学生数学建模竞赛 — 国家三等奖',
  },
  {
    year: '2022',
    tier: 'regional',
    titleEn: 'College Student Innovation and Entrepreneurship Training Program — Provincial & University Awards',
    titleZh: '大学生创新创业训练计划 — 省部级与校级立项/奖项',
  },
];

export const ACADEMIC_SERVICE = [
  {
    roleEn: 'Conference Reviewer',
    roleZh: '国际会议审稿人',
    detailEn: 'ACL Rolling Review (ARR)',
    detailZh: 'ACL Rolling Review (ARR)',
  },
  {
    roleEn: 'Graduate Teaching Assistant',
    roleZh: '研究生课程助教',
    detailEn: 'English-medium graduate courses at HKUST(GZ)',
    detailZh: '香港科技大学（广州）全英文授课课程助教',
  },
];
