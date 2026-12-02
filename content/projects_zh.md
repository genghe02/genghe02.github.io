<div class="papers-list">
    <article class="paper-card">
        <div class="paper-image">
            <span class="paper-venue">EMNLP 2026 Findings</span>
            <img src="img/publications/seer-bench.png" alt="SEER-Bench">
        </div>
        <div class="paper-body">
            <h3 class="paper-title">
                <a href="https://aclanthology.org/2026.findings-emnlp.1271/" target="_blank" rel="noopener noreferrer">Dense Clinical Contrasts Enhance Medical Knowledge Updating in Large Language Models</a>
            </h3>
            <p class="paper-authors">
                Yangmin Huang*, Shu Quan*, <strong>He Geng</strong>, Xin Ye, Qianyun Du, Zhiyang He, Jiaxue Hu, Xiaodong Tao
                <em>(* 共同一作)</em>
            </p>
            <p class="paper-desc">
                提出时间锚定的肿瘤分期基准 SEER-Bench，在相同训练预算下将 NCCN 临床指南更新事件构建为四种监督格式（EMQ、MSQ、FITB、SAQ）。实验表明，扩展配对题（EMQ）通过高密度临床对比信号实现了最稳定的外部迁移与知识保持，使 4B 模型在时序锚定分期任务上达到 64.8% 的准确率，同时保持更小的表征偏移。
            </p>
            <div class="paper-meta">
                <span class="paper-status accepted">已录用</span>
            </div>
        </div>
    </article>

    <article class="paper-card">
        <div class="paper-image">
            <span class="paper-venue">COLM 2026</span>
            <img src="img/publications/spike-bench.png" alt="SPIKE-Bench">
        </div>
        <div class="paper-body">
            <h3 class="paper-title">
                <a href="https://arxiv.org/abs/2608.02684" target="_blank" rel="noopener noreferrer">A Blind Spot in Alignment: Quantifying Biosecurity Risks in Large Language Models</a>
            </h3>
            <p class="paper-authors">
                Shu Quan, Tianfang Hao, Sitong Fang, <strong>He Geng</strong>, Jiayi Zhou, Boyuan Chen,
                Kaile Wang, Donghai Hong, Juntao Dai, Yaodong Yang, Jiaming Ji
            </p>
            <p class="paper-desc">
                提出生物安全评测基准 SPIKE-Bench，结合毒素设计提示词与涵盖指令依从性、生物合理性及预测毒性的三级评估漏斗，并定义功能性危害率（FHR）指标。对 32 个大模型的评测揭示传统文本拒答率无法反映真实功能性风险；所提出的 BioSafe-Guard 可在保持正常科研可用性的同时显著降低潜在生物安全风险。
            </p>
            <div class="paper-meta">
                <span class="paper-status accepted">已录用</span>
            </div>
        </div>
    </article>

    <article class="paper-card">
        <div class="paper-image">
            <span class="paper-venue">ACL 2026</span>
            <img src="img/publications/promedical.png" alt="ProMedical">
        </div>
        <div class="paper-body">
            <h3 class="paper-title">
                <a href="https://arxiv.org/abs/2604.08326" target="_blank" rel="noopener noreferrer">ProMedical: Hierarchical Fine-Grained Criteria Modeling for Medical LLM Alignment via Explicit Injection</a>
            </h3>
            <p class="paper-authors">
                <strong>He Geng</strong>, Yangmin Huang, Lixian Lai, Qianyun Du, Hui Chu, Zhiyang He, Jiaxue Hu, Xiaodong Tao
            </p>
            <p class="paper-desc">
                提出医疗大模型细粒度对齐框架 ProMedical，融合临床医生制定的分层评估准则与多维奖励模型，将大模型与细粒度临床规范对齐，在医学专业准确性与安全合规性上均显著优于传统偏好微调基线。
            </p>
            <div class="paper-meta">
                <span class="paper-status accepted">已录用</span>
            </div>
        </div>
    </article>

    <article class="paper-card">
        <div class="paper-image">
            <span class="paper-venue">EMNLP 2025</span>
            <img src="img/publications/vla-mark.png" alt="VLA-Mark">
        </div>
        <div class="paper-body">
            <h3 class="paper-title">
                <a href="https://aclanthology.org/2025.emnlp-main.1342/" target="_blank" rel="noopener noreferrer">VLA-Mark: A Cross-Modal Watermark for Large Vision-Language Alignment Models</a>
            </h3>
            <p class="paper-authors">
                Shuliang Liu, Zheng Qi, Jesse Jiaxi Xu, Yibo Yan, Junyan Zhang, <strong>He Geng</strong>,
                Aiwei Liu, Peijie Jiang, Jia Liu, Yik-Cheung Tam, Xuming Hu
            </p>
            <p class="paper-desc">
                提出面向大型视觉-语言模型的跨模态水印框架 VLA-Mark，通过跨模态协同机制在保持语义保真度的同时嵌入可检测水印，取得了 98.8% 的 AUC 检测率与 96.1% 的抗攻击鲁棒性。
            </p>
            <div class="paper-meta">
                <span class="paper-status accepted">已录用</span>
            </div>
        </div>
    </article>

    <article class="paper-card">
        <div class="paper-image">
            <span class="paper-venue">ACL 2025 Findings</span>
            <img src="img/publications/proactive-survey.png" alt="Proactive Defense Survey">
        </div>
        <div class="paper-body">
            <h3 class="paper-title">
                <a href="https://aclanthology.org/2025.findings-acl.933/" target="_blank" rel="noopener noreferrer">A Survey on Proactive Defense Strategies Against Misinformation in Large Language Models</a>
            </h3>
            <p class="paper-authors">
                Shuliang Liu, Hongyi Liu, Aiwei Liu, Bingchen Duan, Zheng Qi, Yibo Yan,
                <strong>He Geng</strong>, Peijie Jiang, Jia Liu, Xuming Hu
            </p>
            <p class="paper-desc">
                系统梳理了大模型虚假信息主动防御范式，围绕知识可信度、推理可靠性与输入鲁棒性三大支柱展开综述分析，展示了主动防御策略相较传统事后检测方法的显著优势。
            </p>
            <div class="paper-meta">
                <span class="paper-status accepted">已录用</span>
            </div>
        </div>
    </article>
</div>
