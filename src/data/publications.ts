export interface Publication {
  id: string;
  year: number;
  venue: string;
  venueTier: 'main' | 'findings';
  isFirstAuthor?: boolean;
  selected: boolean;
  topics: ('alignment' | 'safety' | 'knowledge' | 'multimodal')[];
  title: string;
  authors: { name: string; isSelf?: boolean; equal?: boolean }[];
  hasEqualNote?: boolean;
  image: string;
  paperUrl: string;
  highlightEn: string;
  highlightZh: string;
  descEn: string;
  descZh: string;
  bibtex: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    id: 'promedical-acl2026',
    year: 2026,
    venue: 'ACL 2026',
    venueTier: 'main',
    isFirstAuthor: true,
    selected: true,
    topics: ['alignment'],
    title: 'ProMedical: Hierarchical Fine-Grained Criteria Modeling for Medical LLM Alignment via Explicit Injection',
    authors: [
      { name: 'He Geng', isSelf: true },
      { name: 'Yangmin Huang' },
      { name: 'Lixian Lai' },
      { name: 'Qianyun Du' },
      { name: 'Hui Chu' },
      { name: 'Zhiyang He' },
      { name: 'Jiaxue Hu' },
      { name: 'Xiaodong Tao' },
    ],
    image: '/img/publications/promedical.png',
    paperUrl: 'https://arxiv.org/abs/2604.08326',
    highlightEn: 'First Author · ACL Main Conference',
    highlightZh: '第一作者 · ACL 主会录用',
    descEn:
      'Proposed ProMedical, a hierarchical alignment framework integrating physician-derived clinical rubrics with a multi-dimensional reward model, achieving substantial gains in medical accuracy and safety compliance over standard preference-tuning baselines.',
    descZh:
      '提出医疗大模型细粒度对齐框架 ProMedical，融合临床医生制定的分层评估准则与多维奖励模型，将大模型与细粒度临床规范对齐，在专业准确性与安全合规性上显著优于传统偏好微调基线。',
    bibtex: `@inproceedings{geng2026promedical,
  title={ProMedical: Hierarchical Fine-Grained Criteria Modeling for Medical LLM Alignment via Explicit Injection},
  author={Geng, He and Huang, Yangmin and Lai, Lixian and Du, Qianyun and Chu, Hui and He, Zhiyang and Hu, Jiaxue and Tao, Xiaodong},
  booktitle={Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (ACL)},
  year={2026}
}`,
  },
  {
    id: 'seer-bench-emnlp2026',
    year: 2026,
    venue: 'EMNLP 2026 Findings',
    venueTier: 'findings',
    selected: true,
    topics: ['knowledge', 'alignment'],
    title: 'Dense Clinical Contrasts Enhance Medical Knowledge Updating in Large Language Models',
    authors: [
      { name: 'Yangmin Huang', equal: true },
      { name: 'Shu Quan', equal: true },
      { name: 'He Geng', isSelf: true },
      { name: 'Xin Ye' },
      { name: 'Qianyun Du' },
      { name: 'Zhiyang He' },
      { name: 'Jiaxue Hu' },
      { name: 'Xiaodong Tao' },
    ],
    hasEqualNote: true,
    image: '/img/publications/seer-bench.png',
    paperUrl: 'https://aclanthology.org/2026.findings-emnlp.1271/',
    highlightEn: 'Representation Economy · 64.8% Accuracy w/ 4B Model',
    highlightZh: '表征经济性 · 4B 模型达 64.8% 时序分期准确率',
    descEn:
      'Introduced SEER-Bench, rendering identical NCCN oncology guideline updates into four supervision formats (EMQ, MSQ, FITB, SAQ) under a matched budget. Extended Matching Questions yield the strongest external transfer and retention with minimal representation drift.',
    descZh:
      '提出时间锚定的肿瘤分期基准 SEER-Bench，在同等训练预算下对比四种知识更新监督格式（EMQ、MSQ、FITB、SAQ），揭示扩展配对题（EMQ）通过高密度临床对比信号实现最优外部迁移与最小表征偏移。',
    bibtex: `@inproceedings{huang2026dense,
  title={Dense Clinical Contrasts Enhance Medical Knowledge Updating in Large Language Models},
  author={Huang, Yangmin and Quan, Shu and Geng, He and Ye, Xin and Du, Qianyun and He, Zhiyang and Hu, Jiaxue and Tao, Xiaodong},
  booktitle={Findings of the Association for Computational Linguistics: EMNLP 2026},
  year={2026},
  url={https://aclanthology.org/2026.findings-emnlp.1271/}
}`,
  },
  {
    id: 'spike-bench-colm2026',
    year: 2026,
    venue: 'COLM 2026',
    venueTier: 'main',
    selected: true,
    topics: ['safety', 'alignment'],
    title: 'A Blind Spot in Alignment: Quantifying Biosecurity Risks in Large Language Models',
    authors: [
      { name: 'Shu Quan' },
      { name: 'Tianfang Hao' },
      { name: 'Sitong Fang' },
      { name: 'He Geng', isSelf: true },
      { name: 'Jiayi Zhou' },
      { name: 'Boyuan Chen' },
      { name: 'Kaile Wang' },
      { name: 'Donghai Hong' },
      { name: 'Juntao Dai' },
      { name: 'Yaodong Yang' },
      { name: 'Jiaming Ji' },
    ],
    image: '/img/publications/spike-bench.png',
    paperUrl: 'https://arxiv.org/abs/2608.02684',
    highlightEn: 'Audit of 32 LLMs · Functional Harmfulness Rate (FHR)',
    highlightZh: '32 款大模型评测 · 功能性生物危害率指标',
    descEn:
      'Proposed SPIKE-Bench with a three-stage evaluation funnel over compliance, biological plausibility, and predicted toxicity. Demonstrated that text-level refusal rate fails to capture real functional risk, and introduced BioSafe-Guard for effective mitigation.',
    descZh:
      '提出生物安全基准 SPIKE-Bench 及覆盖依从性、生物合理性与预测毒性的三级评估漏斗，揭示传统文本拒答率无法反映真实功能性风险，并设计 BioSafe-Guard 在保留正常科研效用的同时显著降低风险。',
    bibtex: `@inproceedings{quan2026blind,
  title={A Blind Spot in Alignment: Quantifying Biosecurity Risks in Large Language Models},
  author={Quan, Shu and Hao, Tianfang and Fang, Sitong and Geng, He and Zhou, Jiayi and Chen, Boyuan and Wang, Kaile and Hong, Donghai and Dai, Juntao and Yang, Yaodong and Ji, Jiaming},
  booktitle={Conference on Language Modeling (COLM)},
  year={2026},
  url={https://arxiv.org/abs/2608.02684}
}`,
  },
  {
    id: 'vla-mark-emnlp2025',
    year: 2025,
    venue: 'EMNLP 2025',
    venueTier: 'main',
    selected: true,
    topics: ['multimodal', 'safety'],
    title: 'VLA-Mark: A Cross-Modal Watermark for Large Vision-Language Alignment Models',
    authors: [
      { name: 'Shuliang Liu' },
      { name: 'Zheng Qi' },
      { name: 'Jesse Jiaxi Xu' },
      { name: 'Yibo Yan' },
      { name: 'Junyan Zhang' },
      { name: 'He Geng', isSelf: true },
      { name: 'Aiwei Liu' },
      { name: 'Peijie Jiang' },
      { name: 'Jia Liu' },
      { name: 'Yik-Cheung Tam' },
      { name: 'Xuming Hu' },
    ],
    image: '/img/publications/vla-mark.png',
    paperUrl: 'https://aclanthology.org/2025.emnlp-main.1342/',
    highlightEn: '98.8% AUC Detection · 96.1% Attack Resilience',
    highlightZh: '98.8% AUC 检测率 · 96.1% 抗攻击鲁棒性',
    descEn:
      'Designed a cross-modal watermarking framework for large vision-language models that embeds detectable watermarks while preserving semantic fidelity through visual-textual coordination.',
    descZh:
      '提出面向大型视觉-语言对齐模型的跨模态水印框架 VLA-Mark，通过跨模态协同机制在无损语义保真度的前提下实现高可靠水印检测与强抗攻击能力。',
    bibtex: `@inproceedings{liu2025vlamark,
  title={VLA-Mark: A Cross-Modal Watermark for Large Vision-Language Alignment Models},
  author={Liu, Shuliang and Qi, Zheng and Xu, Jesse Jiaxi and Yan, Yibo and Zhang, Junyan and Geng, He and Liu, Aiwei and Jiang, Peijie and Liu, Jia and Tam, Yik-Cheung and Hu, Xuming},
  booktitle={Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  year={2025},
  url={https://aclanthology.org/2025.emnlp-main.1342/}
}`,
  },
  {
    id: 'proactive-survey-acl2025',
    year: 2025,
    venue: 'ACL 2025 Findings',
    venueTier: 'findings',
    selected: false,
    topics: ['safety', 'knowledge'],
    title: 'A Survey on Proactive Defense Strategies Against Misinformation in Large Language Models',
    authors: [
      { name: 'Shuliang Liu' },
      { name: 'Hongyi Liu' },
      { name: 'Aiwei Liu' },
      { name: 'Bingchen Duan' },
      { name: 'Zheng Qi' },
      { name: 'Yibo Yan' },
      { name: 'He Geng', isSelf: true },
      { name: 'Peijie Jiang' },
      { name: 'Jia Liu' },
      { name: 'Xuming Hu' },
    ],
    image: '/img/publications/proactive-survey.png',
    paperUrl: 'https://aclanthology.org/2025.findings-acl.933/',
    highlightEn: 'Three-Pillar Proactive Defense Taxonomy',
    highlightZh: '三大支柱虚假信息主动防御体系综述',
    descEn:
      'Systematically formalized proactive defense against LLM misinformation across knowledge credibility, inference reliability, and input robustness.',
    descZh:
      '系统梳理了大模型虚假信息主动防御范式，围绕知识可信度、推理可靠性与输入鲁棒性三大核心维度构建方法论与评测综述。',
    bibtex: `@inproceedings{liu2025survey,
  title={A Survey on Proactive Defense Strategies Against Misinformation in Large Language Models},
  author={Liu, Shuliang and Liu, Hongyi and Liu, Aiwei and Duan, Bingchen and Qi, Zheng and Yan, Yibo and Geng, He and Jiang, Peijie and Liu, Jia and Hu, Xuming},
  booktitle={Findings of the Association for Computational Linguistics: ACL 2025},
  year={2025},
  url={https://aclanthology.org/2025.findings-acl.933/}
}`,
  },
];
