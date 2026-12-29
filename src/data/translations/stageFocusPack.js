export const stageFocusPack = {
  en: {
    navLabel: 'Core Value & Stages',
    heroEyebrow: 'FULL-LIFECYCLE SAFETY, PRIVACY & COMPLIANCE INFRASTRUCTURE FOR PHYSICAL AI',
    heroLine1: 'The Verifiable Trust Layer',
    heroLine2: 'for Physical AI',
    heroSub:
      'Turn raw multimodal streams into audit-ready, attack-resilient intelligence—from edge codecs to cloud VLA. Cut uplink bandwidth by 94.3% with zero added control-loop latency, while proving compliance across EU AI Act, U.S. mobility rules, and China’s AI Law framework.',
    heroCtaPrimary: 'Match My Product Stage',
    heroCtaSecondary: 'Request a Briefing',
    heroMetrics: [
      { value: '0 ms', unit: 'Control Overhead', label: 'Physical safety loops fully isolated' },
      { value: '94.3%', unit: 'Bandwidth Saved', label: 'Measurable edge-cloud uplink ROI' },
      { value: '< 1 KB', unit: 'Zero-Raw Audit', label: 'Transcode-resilient liability safe-harbor proof' },
    ],
    trustBar: {
      regulatoryLabel: 'Global Readiness',
      regulatoryItems: ['EU AI Act (Art. 50 & High-Risk)', 'U.S. Mobility / BIPA', 'China AI Law (Draft, Dec 2026)', 'GDPR · PIPL'],
      siliconLabel: 'Zero TEE Lock-In',
      siliconValue: 'Domestic & Global SoC / Commodity CPU Ready',
    },
    selector: {
      valueEyebrow: '01 / Why JAHE Protocol · Built for Every Executive Stakeholder',
      valueTitle: 'Safety, AI self-security, safe harbor, and measurable ROI',
      valueSubtitle:
        'Compliance should never be a pure cost center or an export-only patch. One open protocol delivers physical safety for CTOs, anti-inversion for CISOs, liability safe harbor for General Counsel, and 94.3% bandwidth ROI for CFOs.',
      decisionCards: [
        {
          role: 'CTO · PERFORMANCE & SAFETY',
          title: 'Zero Safety-Compliance Tradeoff',
          body: 'End-to-end 0 ms physical bypass keeps obstacle avoidance and manipulation deterministic, while blocking H.264/H.265/AV1 compressed-domain cross-frame privacy leaks (0.0% leakage, 6.89× decode-free speedup).',
          stat: '0 ms added latency · 0.0% DPB leak',
        },
        {
          role: 'HARDWARE & OPS · AUTONOMY',
          title: 'No Silicon Lock-in. Policy Hot-Swap.',
          body: 'Runs natively on domestic and global edge SoCs or commodity CPUs—zero GPU or proprietary TEE lock-in. Compact <2 MB policy packs hot-swap dynamically as tiered regulations evolve with zero model retraining.',
          stat: 'Zero TEE lock-in · <2 MB hot-swap',
        },
        {
          role: 'CISO & LEGAL · SAFE HARBOR',
          title: 'Liability Safe Harbor & AI Self-Security',
          body: 'More than privacy redaction: <1 KB zero-knowledge and transcode-resilient proofs demonstrate statutory duty fulfillment, while P1/P5 anti-white-box inversion and P2/P3 anti-tampering defend AI self-security.',
          stat: 'WB-ReID 0.105–0.206 · 100% tamper block',
        },
        {
          role: 'CFO & GROWTH · ROI & ASSETS',
          title: 'Turn Compliance into ROI & Data Assets',
          body: 'Cut edge-cloud uplink traffic by 94.3% with 0-slot auditing (260 B), and legally unlock crisp AI face/plate-swapped perception datasets via P6 <1 KB ZKP for compliant data-asset monetization.',
          stat: '94.3% traffic cut · 928 B swap ZKP',
        },
      ],
      exportCalloutTitle: 'Ready for global markets & domestic AI governance—without building a 20-person crypto team?',
      exportCalloutBody:
        'Physical AI streams combine RGB video, 3D depth, IMU kinematics, and cloud VLA tensors. Plug in a single lightweight SDK or Docker module in days on commodity CPUs to satisfy EU AI Act, U.S. mobility rules, China’s AI Law framework, and enterprise buyer audits.',
      eyebrow: 'Modular & Bespoke Deployment by Product Stage',
      title: 'Pick your product stage or customize to fit',
      subtitle:
        'Select your current stage to deploy a lightweight module in days, or choose Bespoke Customization for proprietary sensors, custom codecs, and dedicated enterprise integration.',
      bottleneckLabel: 'Challenge',
      moduleLabel: 'Solution',
      independenceLabel: 'Ecosystem Fit',
      ctaStage: 'Request This Proposal',
      stages: [
        {
          id: 'stage-capture',
          step: '01',
          shortName: 'Capture & Codec',
          name: 'Device Capture & Video Encoding',
          audience: 'Smart cameras, robotics, dashcams, industrial vision OEMs',
          modules: 'P0 + P4 Lightweight Edge SDK',
          bottleneck:
            'Regulators and buyers scrutinize whether edge hardware leaks raw home/street footage, while heavy checks lag obstacle avoidance and miss faces across compressed video frames.',
          solution:
            'Drop in our physical-bypass and codec-level gating SDK. Real-time control keeps 0 ms added delay, cross-frame face ghosting drops to 0.0% across H.264/H.265/AV1, and screening runs 6.89× faster.',
          independence:
            'Runs natively on existing domestic or global edge CPUs and ISPs—zero hardware TEE lock-in.',
          outcomes: [
            { v: '0 ms', k: 'Added control latency' },
            { v: '0.0%', k: 'Codec frame leak' },
            { v: '6.89×', k: 'Faster screening' },
          ],
        },
        {
          id: 'stage-cloud',
          step: '02',
          shortName: 'Edge-Cloud AI',
          name: 'Device-to-Cloud AI Inference',
          audience: 'Robotics & AI teams running split inference across cloud compute',
          modules: 'P1 + P5 Decoupling & 0-Slot Gateway',
          bottleneck:
            'Uploading visual features to cloud GPUs carries white-box facial reconstruction risks and high egress bills—yet blacking out images destroys spatial accuracy.',
          solution:
            'Strip facial identity at the edge while keeping 100% spatial geometry. Upload packets shrink from 4,568 B to 260 B (94.3% saved), and EU/US/CN rules hot-switch in <2 MB without retraining.',
          independence:
            'Fully cloud-agnostic: works seamlessly across AWS, Azure, GCP, regional clouds, or on-premise clusters.',
          outcomes: [
            { v: '94.3%', k: 'Bandwidth saved' },
            { v: '0.0094 ms', k: 'Gateway audit' },
            { v: '< 2 MB', k: 'Policy hot-swap' },
          ],
        },
        {
          id: 'stage-export',
          step: '03',
          shortName: 'Cross-Border Audit',
          name: 'Cross-Border Delivery & Regulatory Audit',
          audience: 'Hardware & data teams facing EU AI Act / GDPR / China AI Law / PIPL',
          modules: 'P2 + P3 Blind Verification Protocol',
          bottleneck:
            'Buyers and regulators demand proof that footage is anonymized and untampered—but C2PA signatures break 100% after transcoding, and raw originals cannot be shared.',
          solution:
            'Attach lightweight blind-verification proofs that survive H.264/H.265/AV1 transcoding at 100%. Auditors verify redaction and scene integrity on standard CPUs with zero raw pixels.',
          independence:
            'TEE-decoupled: complements hardware security enclaves when present, and remains 100% self-verifiable across borders.',
          outcomes: [
            { v: '100%', k: 'Transcode survival' },
            { v: '0.5000', k: 'Zero side-channel' },
            { v: '0 Raw', k: 'Originals needed' },
          ],
        },
        {
          id: 'stage-swap',
          step: '04',
          shortName: 'AI Face-Swap',
          name: 'AI Crisp Face-Swap & Data Assetization',
          audience: 'Autonomous perception, AIGC & dataset builders monetizing footage',
          modules: 'P6 <1 KB Generative ZKP Blind Audit',
          bottleneck:
            'AI face/plate swapping keeps crisp training quality, but legacy blur-based tools flag 100% of sharp swaps as non-compliant—blocking delivery and balance-sheet assetization.',
          solution:
            'Generate a 928 B (<1 KB) zero-knowledge proof mathematically proving the swapped face is orthogonal to the original—surviving compression at 100%, 661×–3,968× faster than full ZKP.',
          independence:
            'Self-contained and lightweight: verifiable by any law firm, CPA, data exchange, or buyer on a standard CPU.',
          outcomes: [
            { v: '928 B', k: 'Core ZKP size' },
            { v: '100%', k: 'Swap pass rate' },
            { v: '661×+', k: 'Faster than ZKP' },
          ],
        },
        {
          id: 'stage-custom',
          step: '05',
          shortName: 'Bespoke Custom',
          name: 'Bespoke Enterprise Customization',
          audience: 'Unique sensor stacks, private protocols, or deep ecosystem co-design',
          modules: 'Tailored Architecture & Joint R&D',
          bottleneck:
            'Standard modules may not cover proprietary multi-sensor rigs (LiDAR + thermal + custom ISP), specialized regional audit rubrics, or deep platform integration.',
          solution:
            'Our core patent architects co-design custom SDKs, C++/Rust/AVX2 high-throughput gateways (<2 ms ZKP), proprietary wire formats, and dedicated patent-pool licensing tailored to your roadmap.',
          independence:
            'Delivered with full source/IP licensing options, on-premise deployment, and seamless fit into your existing engineering stack.',
          outcomes: [
            { v: '< 2 ms', k: 'C++/Rust ZKP path' },
            { v: 'Custom', k: 'Sensor & protocol' },
            { v: 'Flexible', k: 'SDK / IP licensing' },
          ],
        },
      ],
    },
  },

  zh: {
    navLabel: '核心价值与选配',
    heroEyebrow: '面向具身智能与多模态大模型的全生命周期安全合规底座',
    heroLine1: '物理 AI 的可验证安全与合规基座',
    heroLine2: '全生命周期防治 · 降本增效 · 同步出海',
    heroSub:
      '从端侧编解码到端云 VLA 协同，构建覆盖数据采集、推理脱敏与跨境审计的全生命周期风险防治链路。0 毫秒附加控制延迟、节省 94.3% 上行带宽，一套协议同步满足国内《人工智能法（草案）》合规演进、数据资产入表及欧美出海审计。',
    heroCtaPrimary: '按产品环节选配方案',
    heroCtaSecondary: '预约交流',
    heroMetrics: [
      { value: '0 ms', unit: '控制零干扰', label: '端侧物理安全旁路，绝不拖慢避障与抓取' },
      { value: '94.3%', unit: '端云省带宽', label: '直接算得出 ROI 的算力与流量降本' },
      { value: '零原图', unit: '尽责免责存证', label: '抗转码密码学证据链 · 7 件 CNIPA 发明专利申请中' },
    ],
    trustBar: {
      regulatoryLabel: '国内大法 + 全球出海双引擎',
      regulatoryItems: ['中国《人工智能法（草案）》(2026-12)', '生成合成内容标识', '数据资产入表', '欧盟 AI Act', '美网联车 / BIPA'],
      siliconLabel: '去单一硬件 TEE 绑定',
      siliconValue: '原生适配国产智驾/端侧芯片与通用 CPU',
    },
    selector: {
      valueEyebrow: '01 / 为什么选择 JAHE Protocol · 四位核心决策人的刚需底座',
      valueTitle: '不止防罚款：统筹安全、降本、免责与 AI 自身安全',
      valueSubtitle:
        '把“合规成本项”变成兼顾物理安全、算力降本、法务免责与数据变现的基础设施——一套开放协议同时满足国内《人工智能法（草案）》演进与欧美出海验收。',
      decisionCards: [
        {
          role: 'CTO · 性能与物理安全',
          title: '物理安全与合规零冲突',
          body: '紧扣“统筹发展与安全”：端侧 0 ms 物理旁路确保避障/抓取实时性，同时在 H.264/H.265/AV1 压缩域彻底阻断跨帧隐私泄露（0.0% 泄漏、免解码提速 6.89×）。',
          stat: '0 ms 附加延迟 · 0.0% 跨帧泄漏',
        },
        {
          role: '硬件与合规运营 · 自主可控',
          title: '去 TEE 绑定 + 动态监管热切换',
          body: '不依赖昂贵 GPU 或海外芯片专属 TEE，原生跑在国产智驾/端侧芯片与通用 CPU 上；<2 MB 策略库热切换，从容应对《人工智能法》“分级分类、动态监管”演进，已部署的机器人与 VLA 无需重训。',
          stat: '适配国产芯片 · <2 MB 免重训热切换',
        },
        {
          role: 'CISO 与法务 · 免责与自身安全',
          title: '尽责免责证据链 + 守护 AI 自身安全',
          body: '不只是防隐私泄露：一方面用 <1 KB 零知识证明 + 抗转码存证证明企业已履行法定义务（尽责免责护盾）；另一方面用 P1/P5 防白盒特征反演、P2/P3 防多跳篡改，直接回应草案保护“人工智能自身安全”的新要求。',
          stat: '防白盒反演 0.105–0.206 · 100% 拦篡改',
        },
        {
          role: 'CFO 与业务 · 降本与资产入表',
          title: '从合规成本变成数据与算力收益',
          body: '直接省下 94.3% 端云上行带宽成本（无槽位 260 B），并用 P6 不足 1 KB 零知识换脸/换牌验证合法解锁高质量感知训练数据，直接支撑企业数据资产入表与降本增效。',
          stat: '省流 94.3% · 928 B 换脸确权证明',
        },
      ],
      exportCalloutTitle: '国内《人工智能法（草案）》与欧美出海双线承压，如何轻量化一步到位？',
      exportCalloutBody:
        '具身智能绝非单纯的 2D 画面——RGB、3D 深度点云、IMU 姿态与端云 VLA 特征都需要全生命周期防治。不需要养 20 人密码学团队，不需要额外采购 GPU，单模块 SDK / Docker 几天即可在国产芯片或普通 CPU 上接入。',
      eyebrow: '按企业产品环节，按需选配与个性化定制',
      title: '按产品环节即插即用 · 支持深度个性化定制',
      subtitle:
        '无需推翻现有架构，也无需采购重型全家桶。选择您当前所处的业务环节即可匹配标准轻量模块；如有特殊传感器、国产芯片深度适配或私有协议需求，可直接选择个性化定制。',
      bottleneckLabel: '核心业务痛点',
      moduleLabel: '模块化解决方案',
      independenceLabel: '部署与生态兼容',
      ctaStage: '获取该方案报价与对接',
      stages: [
        {
          id: 'stage-capture',
          step: '01',
          shortName: '硬件采集编码',
          name: '硬件采集与视频出厂编码',
          audience: '适用：机器人、智能摄像头、车载模组、国产 SoC 视觉硬件企业',
          modules: 'P0 + P4 端侧轻量防泄密 SDK',
          bottleneck:
            '高敏场景（家庭/医院/道路）监管与客户高度关注原始影像出域风险；常规前端打码既可能拖慢实时避障，又拦不住视频编码器在后续帧悄悄复用的清晰人脸残影。',
          solution:
            '集成物理旁路与编码层轻量 SDK：实时避障保持 0 ms 附加延迟，H.264/H.265/AV1 跨帧残影泄密率直接清零（0.0%），免解码合规审核提速 6.89 倍。',
          independence:
            '原生适配国产智驾/端侧芯片与普通 CPU/ISP，去单一海外 TEE 依赖，平滑融入既有硬件路线图。',
          outcomes: [
            { v: '0 ms', k: '附加控制延迟' },
            { v: '0.0%', k: '编码跨帧泄密' },
            { v: '6.89×', k: '免解码审核提速' },
          ],
        },
        {
          id: 'stage-cloud',
          step: '02',
          shortName: '端云 AI 推理',
          name: '设备连云与大模型协同推理',
          audience: '适用：端云 VLA / 视觉大模型推理、关注 AI 自身安全与带宽成本的团队',
          modules: 'P1 + P5 端云特征脱敏与省流网关',
          bottleneck:
            '把视觉特征上传至云端大模型时，既面临白盒神经反演还原人脸的 AI 自身安全风险，又背负高昂流量费；直接打黑块又会让空间交互精度暴跌。',
          solution:
            '端侧保留“空间位置几何”发往云端、本地销毁“身份纹理”。单次上传报文从 4,568 B 压至 260 B（省流 94.3%），<2 MB 策略库零重训热切换，动态适配国内分级监管与欧美法规。',
          independence:
            '完全云中立架构：无缝部署于国内信创云、公有云、海外区域云或自建机房。',
          outcomes: [
            { v: '94.3%', k: '端云带宽直省' },
            { v: '0.0094 ms', k: '云端网关审核' },
            { v: '< 2 MB', k: '动态策略热切换' },
          ],
        },
        {
          id: 'stage-export',
          step: '03',
          shortName: '免责存证与跨境',
          name: '生成标识留存、尽责存证与跨境验收',
          audience: '适用：需满足中国生成内容标识/PIPL 及欧盟 AI Act / GDPR 验收的企业',
          modules: 'P2 + P3 抗转码零原图验真协议',
          bottleneck:
            '监管与大甲方要求证明视频已合规脱敏且带有机读标识，但视频一经二次压缩转码，传统数字签名（如 C2PA）即 100% 失效，且绝不能交付原始敏感画面核对。',
          solution:
            '为视频流附加极简零原图防伪凭证，跨 H.264/H.265/AV1 多次转码后仍保持 100% 可验真；收端无需看到原图，普通电脑几毫秒即可独立出具尽责免责验收报告。',
          independence:
            '去 TEE 单点依赖：既可与现有硬件安全芯片协同增强，也可在国产化或跨国剥离证书后 100% 独立自证。',
          outcomes: [
            { v: '100%', k: '跨转码验真存活' },
            { v: '0.5000', k: '凭证零隐私泄露' },
            { v: '0 原图', k: '无需留存敏感原片' },
          ],
        },
        {
          id: 'stage-swap',
          step: '04',
          shortName: 'AI 换脸与入表',
          name: 'AI 清晰换脸与数据资产入表确权',
          audience: '适用：保留高清画质做智驾/具身模型训练或推进数据资产入表的企业',
          modules: 'P6 不足 1 KB 生成式零知识验真插件',
          bottleneck:
            '采用 AI 清晰换脸/换车牌保留了训练画质，但传统审核软件见清晰即判违规（100% 误杀），导致高清数据集难以完成数据资产入表或交付海外客户。',
          solution:
            '用仅 928 字节（不到 1 KB）的零知识证明，在压缩转码后依然数学级证明“换脸已彻底去身份化”，比传统全图零知识方案快 661–3,968 倍，合法解锁高价值训练资产。',
          independence:
            '轻量独立部署：律所、会计师事务所、数据交易所及大甲方在普通 CPU 上即可独立复算验收。',
          outcomes: [
            { v: '928 B', k: '核心证明体积' },
            { v: '100%', k: '高清换脸准确放行' },
            { v: '661×+', k: '较传统 ZKP 提速' },
          ],
        },
        {
          id: 'stage-custom',
          step: '05',
          shortName: '个性化定制',
          name: '企业级个性化定制与芯片/生态联合研发',
          audience: '适用：国产 SoC 芯片原厂、特殊多传感器组合或大型平台深度融合',
          modules: '定制化架构交付与专属专利授权',
          bottleneck:
            '部分企业拥有定制多模态传感器（激光雷达/红外/专用 ISP）、国产芯片底层指令集加速需求，或希望将合规底座深度融入自有云端与车端平台。',
          solution:
            '由核心专利架构师一对一联合研发：提供 C++/Rust/AVX2 极致性能定制（单帧 ZKP 压至 <2 ms）、国产 SoC IP/SDK 适配、私有协议封装及灵活的专利池授权合作。',
          independence:
            '支持私有化全量交付、源码/IP 级合作与现有云/端平台无缝融合，灵活适配不同阶段的商业与战略需求。',
          outcomes: [
            { v: '< 2 ms', k: 'C++/Rust 极速定制' },
            { v: '按需定制', k: '国产 SoC 与私有协议' },
            { v: '灵活授权', k: 'SDK / IP / 联合研发' },
          ],
        },
      ],
    },
  },

  fr: {
    navLabel: 'Valeur & Étapes',
    heroEyebrow: 'INFRASTRUCTURE DE CONFIANCE ET CONFORMITÉ CYCLE COMPLET POUR L’IA PHYSIQUE',
    heroLine1: 'La couche de confiance vérifiable',
    heroLine2: 'pour l’IA physique',
    heroSub:
      'Transformez les flux multimodaux bruts en intelligence auditable et résiliente aux attaques, des codecs embarqués au VLA cloud. Réduisez la bande passante de 94,3 % à latence nulle tout en prouvant la conformité UE, États-Unis et Chine.',
    heroCtaPrimary: 'Choisir mon étape produit',
    heroCtaSecondary: 'Planifier un échange',
    heroMetrics: [
      { value: '0 ms', unit: 'Surcoût contrôle', label: 'Sécurité physique totalement isolée' },
      { value: '94.3%', unit: 'Flux économisé', label: 'ROI immédiat sur la bande passante cloud' },
      { value: '< 1 Ko', unit: 'Audit sans brut', label: 'Preuve cryptographique résistante au transcodage' },
    ],
    trustBar: {
      regulatoryLabel: 'Couverture mondiale',
      regulatoryItems: ['EU AI Act (Art. 50 & Haut Risque)', 'U.S. Mobility / BIPA', 'Loi IA Chine (Projet, déc. 2026)', 'RGPD · PIPL'],
      siliconLabel: 'Zéro verrouillage TEE',
      siliconValue: 'Compatible SoC globaux, locaux et CPU standard',
    },
    selector: {
      valueEyebrow: '01 / Conçu pour chaque décideur',
      valueTitle: 'Sécurité physique, auto-sécurité IA, preuve légale et ROI',
      valueSubtitle:
        'Un seul protocole ouvert concilie temps réel pour les CTO, défense anti-inversion pour les CISO, preuve de diligence pour les juristes et -94,3 % de bande passante pour les CFO.',
      decisionCards: null,
      exportCalloutTitle: 'Prêt pour les réglementations mondiales sans mobiliser 20 cryptographes ?',
      exportCalloutBody:
        'L’IA physique combine vidéo RGB, profondeur 3D, IMU et tenseurs VLA. Intégrez un module SDK ou Docker sur CPU standard en quelques jours pour valider EU AI Act, règles US et cadre chinois.',
      eyebrow: 'Déploiement Modulaire & Sur Mesure',
      title: 'Choisissez votre étape produit ou le sur-mesure',
      subtitle: 'Sélectionnez le stade actuel de votre produit pour un module prêt à l’emploi, ou choisissez l’option Sur Mesure pour vos capteurs et protocoles spécifiques.',
      bottleneckLabel: 'Défi',
      moduleLabel: 'Solution',
      independenceLabel: 'Compatibilité',
      ctaStage: 'Demander une offre',
      stages: null,
    },
  },

  es: {
    navLabel: 'Valor y Etapas',
    heroEyebrow: 'INFRAESTRUCTURA DE CONFIANZA Y CUMPLIMIENTO INTEGRAL PARA IA FÍSICA',
    heroLine1: 'La capa de confianza verificable',
    heroLine2: 'para la IA física',
    heroSub:
      'Convierta flujos multimodales crudos en inteligencia auditable y resistente a ataques, del códec al VLA en la nube. Reduzca el tráfico en un 94,3 % con 0 ms de latencia añadida cumpliendo EU AI Act, EE. UU. y China.',
    heroCtaPrimary: 'Elegir mi etapa de producto',
    heroCtaSecondary: 'Solicitar reunión',
    heroMetrics: [
      { value: '0 ms', unit: 'Latencia control', label: 'Seguridad física totalmente aislada' },
      { value: '94.3%', unit: 'Ahorro tráfico', label: 'ROI directo en ancho de banda cloud' },
      { value: '< 1 KB', unit: 'Auditoría ciega', label: 'Prueba criptográfica resistente a transcodificación' },
    ],
    trustBar: {
      regulatoryLabel: 'Preparación global',
      regulatoryItems: ['EU AI Act (Art. 50 y Alto Riesgo)', 'Movilidad US / BIPA', 'Ley IA China (Borrador, dic. 2026)', 'RGPD · PIPL'],
      siliconLabel: 'Sin bloqueo TEE',
      siliconValue: 'Compatible con SoCs globales, locales y CPU estándar',
    },
    selector: {
      valueEyebrow: '01 / Valor para cada área directiva',
      valueTitle: 'Seguridad física, autoseguridad IA, respaldo legal y ROI',
      valueSubtitle:
        'Un protocolo abierto entrega tiempo real para CTOs, defensa anti-inversión para CISOs, respaldo probatorio para legales y 94,3 % de ahorro de red para CFOs.',
      decisionCards: null,
      exportCalloutTitle: '¿Listo para la regulación global sin montar un equipo criptográfico de 20 personas?',
      exportCalloutBody:
        'La IA física combina vídeo RGB, profundidad 3D, IMU y tensores VLA. Integre un módulo SDK o Docker en días en CPU estándar para cumplir EU AI Act, normas de EE. UU. y China.',
      eyebrow: 'Despliegue Modular y a Medida',
      title: 'Seleccione su etapa o personalice a medida',
      subtitle: 'Elija la etapa actual de su producto para integrar un módulo ligero, o seleccione Personalización a Medida para sensores y protocolos propios.',
      bottleneckLabel: 'Reto',
      moduleLabel: 'Solución',
      independenceLabel: 'Compatibilidad',
      ctaStage: 'Solicitar propuesta',
      stages: null,
    },
  },

  ru: {
    navLabel: 'Ценность и Этапы',
    heroEyebrow: 'ИНФРАСТРУКТУРА ПОЛНОГО ЦИКЛА БЕЗОПАСНОСТИ И КОМПЛАЕНСА ДЛЯ ФИЗИЧЕСКОГО ИИ',
    heroLine1: 'Проверяемый уровень доверия',
    heroLine2: 'для физического ИИ',
    heroSub:
      'Превращайте сырые мультимодальные потоки в проверяемый и защищённый интеллект — от видеокодеков до облачных VLA. Экономьте 94,3 % трафика с нулевой задержкой управления при соответствии EU AI Act, правилам США и закону об ИИ Китая.',
    heroCtaPrimary: 'Выбрать этап продукта',
    heroCtaSecondary: 'Запросить встречу',
    heroMetrics: [
      { value: '0 мс', unit: 'Контур управления', label: 'Полная физическая изоляция безопасности' },
      { value: '94.3%', unit: 'Экономия трафика', label: 'Прямой ROI на передаче данных в облако' },
      { value: '< 1 КБ', unit: 'Слепой аудит', label: 'Криптодоказательство, устойчивое к перекодированию' },
    ],
    trustBar: {
      regulatoryLabel: 'Глобальная готовность',
      regulatoryItems: ['EU AI Act (ст. 50 и High-Risk)', 'US Mobility / BIPA', 'Закон об ИИ Китая (проект, дек. 2026)', 'GDPR · PIPL'],
      siliconLabel: 'Без привязки к TEE',
      siliconValue: 'Совместимость с локальными/мировыми SoC и обычными CPU',
    },
    selector: {
      valueEyebrow: '01 / Ценность для всех руководителей',
      valueTitle: 'Физическая безопасность, самозащита ИИ, юридический щит и ROI',
      valueSubtitle:
        'Один открытый протокол даёт CTO нулевую задержку, CISO — защиту от инверсии, юристам — доказательную базу, а CFO — экономию 94,3 % трафика.',
      decisionCards: null,
      exportCalloutTitle: 'Готовы к мировым стандартам без команды из 20 криптографов?',
      exportCalloutBody:
        'Физический ИИ объединяет RGB, 3D-глубину, IMU и облачные VLA-тензоры. Подключите лёгкий SDK или Docker за несколько дней на обычных CPU для соответствия требованиям ЕС, США и Китая.',
      eyebrow: 'Модульное и индивидуальное внедрение',
      title: 'Выберите этап продукта или кастомизацию',
      subtitle: 'Подключите готовый лёгкий модуль для вашего этапа или выберите индивидуальную разработку под нестандартные сенсоры и протоколы.',
      bottleneckLabel: 'Задача',
      moduleLabel: 'Решение',
      independenceLabel: 'Совместимость',
      ctaStage: 'Запросить решение',
      stages: null,
    },
  },

  ar: {
    navLabel: 'القيمة والمراحل',
    heroEyebrow: 'بنية السلامة والامتثال والثقة الكاملة لدورة حياة الذكاء الفيزيائي',
    heroLine1: 'طبقة الثقة القابلة للتحقق',
    heroLine2: 'للذكاء الاصطناعي الفيزيائي',
    heroSub:
      'حوّل التدفقات متعددة الوسائط الخام إلى ذكاء قابل للتدقيق ومقاوم للهجمات من برامج الترميز الطرفية إلى نماذج VLA السحابية. وفّر 94.3% من النطاق الترددي بصفر تأخير إضافي للتحكم مع الامتثال لقوانين أوروبا وأمريكا والصين.',
    heroCtaPrimary: 'اختر مرحلة منتجك',
    heroCtaSecondary: 'احجز لقاءً',
    heroMetrics: [
      { value: '0 ms', unit: 'تأخير التحكم', label: 'عزل مادي كامل لحلقة السلامة الفورية' },
      { value: '94.3%', unit: 'توفير البيانات', label: 'عائد مالي مباشر على تكاليف النقل السحابي' },
      { value: '< 1 KB', unit: 'تدقيق أعمى', label: 'إثبات تشفيري يصمد بعد إعادة الترميز' },
    ],
    trustBar: {
      regulatoryLabel: 'جاهزية عالمية',
      regulatoryItems: ['EU AI Act (المادة 50 وعالي المخاطر)', 'قواعد المركبات الأمريكية / BIPA', 'قانون الذكاء الاصطناعي الصيني (مسودة ديسمبر 2026)', 'GDPR · PIPL'],
      siliconLabel: 'دون تقييد بشرائح TEE',
      siliconValue: 'متوافق مع شرائح SoC المحلية والعالمية ومعالجات CPU',
    },
    selector: {
      valueEyebrow: '01 / مصمم لكل صاحب قرار تنفيذي',
      valueTitle: 'السلامة الفيزيائية، أمان الذكاء الاصطناعي الذاتي، الحماية القانونية والعائد',
      valueSubtitle:
        'بروتوكول مفتوح واحد يجمع الأداء الفوري لمديري التقنية، الحماية من الاستعادة العكسية لأمن المعلومات، الإثبات القانوني، وتوفير 94.3% من النطاق الترددي.',
      decisionCards: null,
      exportCalloutTitle: 'هل منتجك جاهز للتشريعات العالمية دون بناء فريق تشفير من 20 مهندساً؟',
      exportCalloutBody:
        'يجمع الذكاء الفيزيائي بين فيديو RGB وعمق 3D وحركة IMU وسمات VLA. ادمج وحدة SDK أو Docker خفيفة خلال أيام على معالجات CPU قياسية للامتثال في أوروبا وأمريكا والصين.',
      eyebrow: 'حلول مرنة حسب المرحلة أو مخصصة بالكامل',
      title: 'اختر مرحلة منتجك أو اطلب حلاً مخصصاً',
      subtitle: 'اختر المرحلة الحالية لمنتجك لإدماج وحدة خفيفة فوراً، أو اختر التخصيص الكامل للمستشعرات والبروتوكولات الخاصة.',
      bottleneckLabel: 'التحدي',
      moduleLabel: 'الحل',
      independenceLabel: 'التوافق والمرونة',
      ctaStage: 'اطلب عرضاً',
      stages: null,
    },
  },
};
