export const stageFocusPack = {
  en: {
    navLabel: 'Value & Modules',
    heroEyebrow: 'NON-INVASIVE VISUAL PRIVACY & CRYPTOGRAPHIC FORENSICS FOR PHYSICAL AI',
    heroLine1: 'Non-Invasive Trust & Forensics',
    heroLine2: 'for Physical AI Streams',
    heroSub:
      'Sidecar deployment without touching your core VLA or perception models. Keep 0 ms added control-loop latency and zero TEE lock-in on domestic or global SoCs, while turning raw streams into <1 KB transcode-resilient proofs across China AI Law (Draft), EU AI Act / PLD / Machinery Regulation, and U.S. BIPA.',
    heroCtaPrimary: 'Book a 15-Min Stream Audit',
    heroCtaSecondary: 'Run Open-Source CLI',
    heroMetrics: [
      { value: '0 ms', unit: 'Control Overhead', label: 'Sidecar bypass — zero changes to core VLA or perception models' },
      { value: '< 1 KB', unit: 'Zero-Raw Proof', label: 'Transcode-resilient blind audit & 928 B AI face-swap ZKP' },
      { value: 'Zero', unit: 'TEE Lock-In', label: 'Runs on domestic/global SoCs & commodity CPUs · 94.3% traffic ROI' },
    ],
    trustBar: {
      regulatoryLabel: 'Global Readiness',
      regulatoryItems: [
        'China AI Law (Draft, Dec 2026)',
        'EU AI Act · EU PLD (2024/2853) · Machinery Reg (2023/1230)',
        'U.S. Mobility / BIPA',
        'GDPR · PIPL',
      ],
      siliconLabel: 'Non-Invasive · Zero TEE Lock-In',
      siliconValue: 'Domestic & Global SoC / Commodity CPU Ready',
    },
    selector: {
      valueEyebrow: '01 / Why Tesseal · Built for Every Executive Stakeholder',
      valueTitle: 'Non-invasive deployment. Verifiable safe harbor. Measurable ROI.',
      valueSubtitle:
        'Start with a sidecar Docker gateway or encoder-exit SDK in days without touching core AI models. One protocol delivers 0 ms safety for CTOs, anti-inversion for CISOs, forensic safe harbor for General Counsel, and 94.3% bandwidth ROI for CFOs.',
      decisionCards: [
        {
          role: 'CTO · NON-INVASIVE & REAL-TIME',
          title: 'Zero Model Changes. 0 ms Control Overhead.',
          body: 'Sidecar deployment never modifies your core VLA or perception weights. Hardware physical bypass preserves 0 ms added latency for obstacle avoidance, while P4 blocks H.264/H.265/AV1 compressed-domain DPB leaks (0.0% leakage, 6.89× decode-free speedup).',
          stat: '0 ms added latency · 0.0% DPB leak',
        },
        {
          role: 'HARDWARE & OPS · ZERO TEE LOCK-IN',
          title: 'No Silicon Lock-in. <2 MB Policy Hot-Swap.',
          body: 'Runs natively on domestic and global edge SoCs or commodity CPUs—zero GPU or proprietary TEE lock-in. Compact <2 MB policy packs hot-swap dynamically as tiered regulations evolve with zero model retraining.',
          stat: 'Zero TEE lock-in · <2 MB hot-swap',
        },
        {
          role: 'CISO & LEGAL · FORENSIC SAFE HARBOR',
          title: 'Transcode-Resilient Safe Harbor & AI Self-Security',
          body: 'Defend against EU PLD burden-of-proof reversal and statutory audits with <1 KB zero-original cryptographic proofs that survive transcoding (100% BCH vs. 0% C2PA), plus P1/P5 anti-white-box inversion and P2/P3 anti-tampering.',
          stat: '100% BCH survival · WB-ReID 0.105–0.206',
        },
        {
          role: 'CFO & GROWTH · ROI & DATA ASSETS',
          title: 'Turn Compliance into Bandwidth ROI & Data Assets',
          body: 'Legally unlock crisp AI face/plate-swapped training datasets via P6 928 B ZKP for balance-sheet data assetization, and cut edge-cloud uplink traffic by 94.3% with P5 0-slot auditing (260 B packets).',
          stat: '928 B swap ZKP · 94.3% traffic cut',
        },
      ],
      exportCalloutTitle: 'Start low-friction: validate a single sidecar module in days—without touching your core models.',
      exportCalloutBody:
        'Deploy Tesseal as a standalone Docker audit gateway or an encoder-exit C/C++ bitstream SDK on commodity CPUs to prove compliance across China AI Law (Draft), EU AI Act, EU PLD (2024/2853), EU Machinery Regulation (2023/1230), and U.S. BIPA.',
      eyebrow: 'Start Low-Friction · Modular & Bespoke by Deployment Depth',
      title: 'Start with zero-invasion sidecars—expand only when ready',
      subtitle:
        'Ordered from lowest engineering friction (1-day Docker sidecar & encoder-exit SDK) to Phase-2 model-architecture co-design, so your team can prove value immediately.',
      bottleneckLabel: 'Challenge',
      moduleLabel: 'Solution',
      independenceLabel: 'Deployment Fit',
      ctaStage: 'Book a 15-Min Audit for This Module',
      stages: [
        {
          id: 'stage-export',
          step: '01',
          shortName: 'Audit Gateway',
          name: 'Tesseal Audit Gateway — Transcode-Resilient Blind Audit & ZKP',
          audience: 'Autonomous driving & embodied AI data-loop teams (Fastest 1-day PoC)',
          modules: 'P2 + P3 + P6 Sidecar Docker / Offline CLI',
          bottleneck:
            'Standard C2PA manifests collapse to 0% after a single FFmpeg transcode, legacy blur auditors reject 100% of crisp AI face/plate swaps, and auditors cannot view raw footage across borders.',
          solution:
            'Drop in a non-invasive Docker sidecar or offline CLI inside your local VPC—zero changes to perception or VLA models. Attach transcode-resilient P2/P3 proofs (100% BCH survival) and P6 928 B ZKP verifying crisp AI swaps with 0 bytes of raw face input.',
          independence:
            'Pure sidecar container on commodity CPUs: zero GPU required, zero TEE lock-in, ready to test on your own streams in 1 day.',
          outcomes: [
            { v: '100%', k: 'BCH transcode survival' },
            { v: '928 B', k: 'AI swap ZKP size' },
            { v: '0 Raw', k: 'Originals needed' },
          ],
        },
        {
          id: 'stage-capture',
          step: '02',
          shortName: 'Bitstream Guard',
          name: 'Tesseal Bitstream Guard — Codec-Level DPB Zero-Residual SDK',
          audience: 'Export robotics, smart-home vacuums, dashcams & IPC hardware OEMs',
          modules: 'P4 + P0 Lightweight C/C++ Encoder-Exit SDK',
          bottleneck:
            'Even when front-end blur misses just 1 frame (33 ms), H.264/H.265/AV1 reference buffers (DPB) leak ghost-face textures across up to 100% of subsequent GOP frames—failing GDPR Art. 25 & EU PLD.',
          solution:
            'Mount our lightweight C/C++ SDK directly at the H.264/H.265/AV1 encoder exit with zero re-encoding delay. Hardware physical bypass keeps 0 ms added control latency, DPB cross-frame leakage drops to 0.0%, and decode-free verification runs 6.89× faster.',
          independence:
            'Native domestic & global edge SoC / ISP compatibility—no proprietary hardware TEE required.',
          outcomes: [
            { v: '0.0%', k: 'DPB codec leak' },
            { v: '0 ms', k: 'Added control latency' },
            { v: '6.89×', k: 'Decode-free audit' },
          ],
        },
        {
          id: 'stage-swap',
          step: '03',
          shortName: 'AI Swap & Assets',
          name: 'Crisp AI Face/Plate-Swap Verification & Data Assetization',
          audience: 'Perception teams monetizing sharp datasets under PIPL / EU AI Act',
          modules: 'P6 928 B Generative ZKP Verifier Suite',
          bottleneck:
            'Blurring and black boxes ruin autonomous driving & robotic perception accuracy, yet crisp AI face/plate swaps trigger 100% false rejections in legacy compliance audits.',
          solution:
            'Generate a 928 B (<1 KB) Bulletproofs IPA zero-knowledge proof mathematically proving identity orthogonality and post-compression binding—661×–3,968× faster than full-image ZKP, unlocking compliant training assets.',
          independence:
            'Independently verifiable by law firms, CPAs, data exchanges, and overseas buyers on any standard CPU.',
          outcomes: [
            { v: '928 B', k: 'Core ZKP footprint' },
            { v: '100%', k: 'Honest swap pass' },
            { v: '661×+', k: 'Faster than ZKP' },
          ],
        },
        {
          id: 'stage-cloud',
          step: '04',
          shortName: 'Split-Inference (Phase 2)',
          name: 'Edge-Cloud Split Inference & 94.3% Bandwidth Reduction',
          audience: 'Phase-2 architecture teams optimizing VLA / ViT / Mamba cloud inference',
          modules: 'P1 + P5 Anti-Inversion & 0-Slot Gateway',
          bottleneck:
            'Uploading raw visual tensors to cloud GPUs carries white-box face reconstruction risks (AI self-security exposure) and steep cellular/cloud egress bills.',
          solution:
            'Decouple spatial geometry from facial identity at the edge (WB-ReID suppressed to 0.105–0.206 with <1% LoRA). Shrink audit packets from 4,568 B to 260 B (94.3% bandwidth saved) and hot-swap EU/US/CN policies in <2 MB without retraining.',
          independence:
            'Cloud- and backbone-agnostic across ViT, DINOv2, Mamba, and ConvNeXt—ideal as Phase-2 expansion after initial sidecar PoC.',
          outcomes: [
            { v: '94.3%', k: 'Bandwidth saved' },
            { v: '0.0094 ms', k: 'Cloud audit time' },
            { v: '< 2 MB', k: 'Policy hot-swap' },
          ],
        },
        {
          id: 'stage-custom',
          step: '05',
          shortName: 'Bespoke & SoC',
          name: 'Bespoke Enterprise & Domestic/Global SoC Co-Design',
          audience: 'Automotive/edge SoC vendors, custom multi-sensor rigs & strategic partners',
          modules: 'Tailored C++/Rust/AVX2 SDK, IP Core & Patent Licensing',
          bottleneck:
            'Specialized sensor fusion stacks (RGB-D + LiDAR + thermal + proprietary ISP) or silicon-level compliance differentiation require tailored low-level integration.',
          solution:
            'Work directly with Tesseal’s core patent architects for C++/Rust/AVX2 acceleration (<2 ms ZKP), domestic/global SoC IP blocks, private wire formats, and flexible patent-pool licensing.',
          independence:
            'Available under mutual NDA with source/IP licensing, on-premise deployment, and seamless fit into your existing engineering roadmap.',
          outcomes: [
            { v: '< 2 ms', k: 'C++/Rust ZKP path' },
            { v: 'Custom', k: 'SoC & sensor fit' },
            { v: 'Flexible', k: 'SDK / IP licensing' },
          ],
        },
      ],
    },
  },

  zh: {
    navLabel: '核心价值与选配',
    heroEyebrow: '面向物理 AI 与智驾视频的非侵入式隐私保护与密码学取证底座',
    heroLine1: '不改核心模型，给物理 AI 装上',
    heroLine2: '转码不碎的密码学证据链',
    heroSub:
      '旁路部署，原始画面不出本地 VPC，绝不改动您的核心 VLA 或感知大模型。0 毫秒控制环路附加延迟、零 TEE 芯片绑定（国产与海外 SoC 及通用 CPU 均原生适配），彻底打通传统打码毁数据、C2PA 转码失效与高清换脸无法盲审的合规死结。',
    heroCtaPrimary: '预约 15 分钟免费脱敏体检',
    heroCtaSecondary: '5 分钟本地跑通开源 CLI',
    heroMetrics: [
      { value: '0 ms', unit: '控制零延迟', label: '旁路隔离部署，不改核心 VLA / 感知模型，绝不拖慢避障' },
      { value: '< 1 KB', unit: '零原图取证', label: '抗转码盲审与 928 B AI 换脸零知识证明，原片零出境' },
      { value: '零绑定', unit: '去 TEE 依赖', label: '国产/海外 SoC 与普通 CPU 通用 · 端云带宽最高省 94.3%' },
    ],
    trustBar: {
      regulatoryLabel: '国内大法 + 欧美出海双引擎',
      regulatoryItems: [
        '中国《人工智能法（草案）》(2026-12)',
        '欧盟 AI Act · 新《产品责任指令 PLD》(2024/2853) · 《机械法规》(2023/1230)',
        '美网联车 / BIPA',
        'PIPL · 数据资产入表',
      ],
      siliconLabel: '旁路部署 · 零 TEE 绑定',
      siliconValue: '原生适配国产/海外 SoC 与通用 CPU',
    },
    selector: {
      valueEyebrow: '01 / 为什么选择 Tesseal（契鉴）· 四位核心决策人的刚需底座',
      valueTitle: '不改核心模型，统筹安全、降本、司法免责与 AI 自身安全',
      valueSubtitle:
        '无需推翻现有算法架构——从 1 天可测的旁路 Docker 网关与编码器出口 SDK 切入，一套协议同时满足 CTO 零延迟、CISO 防反演、法务司法级抗辩与 CFO 降本增效。',
      decisionCards: [
        {
          role: 'CTO · 非侵入与物理安全',
          title: '不改核心模型 · 0 ms 控制环路零延迟',
          body: '旁路架构绝不动您现有的感知或 VLA 模型权重。端侧 0 ms 物理旁路保障避障与抓取实时性，同时通过 P4 在 H.264/H.265/AV1 编码器出口阻断 DPB 跨帧残影（0.0% 泄露、免解码提速 6.89×）。',
          stat: '不改模型 · 0 ms 延迟 · 0.0% DPB 泄露',
        },
        {
          role: '硬件与研发 · 自主可控',
          title: '零 TEE 芯片绑定 · <2 MB 动态策略热切换',
          body: '不依赖昂贵 GPU 或海外芯片专属 TEE，原生跑在国产智驾/端侧 SoC 与普通 CPU 上；<2 MB 策略库免重训热切换，从容应对《人工智能法（草案）》与欧盟法规的动态演进。',
          stat: '零 TEE 绑定 · <2 MB 免重训热切换',
        },
        {
          role: 'CISO 与法务 · 司法级抗辩',
          title: '抗转码免责证据链 + 守护 AI 自身安全',
          body: '直面欧盟新 PLD（2024/2853）举证倒置与国内全生命周期合规审查：用抗转码存证（100% BCH vs. C2PA 0%）与 <1 KB 零知识证明自证尽责，并用 P1/P5 防白盒反演、P2/P3 防篡改。',
          stat: '100% 抗转码 · 白盒反演压至 0.105–0.206',
        },
        {
          role: 'CFO 与业务 · 降本与资产入表',
          title: '解锁高清训练数据资产 + 带宽直降 94.3%',
          body: '用 P6 928 B 零知识证明合法解锁高清 AI 换脸/换车牌感知训练数据，直接支撑企业数据资产入表；二期接入 P5 无槽位端云网关，车云/端云上行带宽再砍 94.3%。',
          stat: '928 B 换脸确权 · 带宽最高省 94.3%',
        },
      ],
      exportCalloutTitle: '先测最轻的旁路模块：不改模型、原片不出本地 VPC，1 天跑通实测验收。',
      exportCalloutBody:
        '无需养 20 人密码学团队，无需额外采购 GPU。先用单模块旁路 Docker 网关或编码器出口 SDK 在普通 CPU 上验证真实视频流，同步覆盖中国《人工智能法（草案）》、欧盟 AI Act / 新 PLD / 机械法规及美国 BIPA 抗辩要求。',
      eyebrow: '从零侵入旁路切入 · 按落地深度按需选配',
      title: '先落地两天见效的旁路模块，再按需演进深水区架构',
      subtitle:
        '按工程侵入性由低到高排列：首选 1 天可测的旁路网关与码流 SDK 解决当下合规痛点；涉及端云模型拆分的架构级能力可作为二期扩展平滑升级。',
      bottleneckLabel: '核心业务痛点',
      moduleLabel: '模块化解决方案',
      independenceLabel: '部署与低侵入特性',
      ctaStage: '预约 15 分钟该模块实测诊断',
      stages: [
        {
          id: 'stage-export',
          step: '01',
          shortName: '抗转码盲审网关',
          name: 'Tesseal 抗转码盲审与 ZKP 脱敏存证网关（推荐首测）',
          audience: '适用：智驾与具身数据闭环团队、需过欧美/国内合规验收的企业（1 天完成测试接入）',
          modules: 'P2 + P3 + P6 旁路 Docker 容器 / 离线 CLI',
          bottleneck:
            '视频一经 FFmpeg 压缩转码，传统 C2PA 签章存活率直接跌至 0%；采用 AI 清晰换脸/换车牌又被传统模糊审核 100% 误杀，且原始敏感画面绝不能出境交付第三方核对。',
          solution:
            '在本地 VPC 内以旁路 Docker 容器或离线 CLI 部署，完全不改感知或 VLA 模型。为出域视频附加抗 H.264/H.265/AV1 转码的 P2/P3 凭证（BCH 100% 存活）及 P6 928 B 换脸零知识证明，第三方零原图即可秒级验收。',
          independence:
            '纯旁路容器、普通 CPU 运行、零 GPU / 零 TEE 依赖，明天即可拿贵司一段测试视频完成验真。',
          outcomes: [
            { v: '100%', k: 'BCH 跨转码存活' },
            { v: '928 B', k: '换脸零知识证明' },
            { v: '0 原图', k: '盲审零敏感出域' },
          ],
        },
        {
          id: 'stage-capture',
          step: '02',
          shortName: '码流 DPB 守卫',
          name: 'Tesseal 码流级 DPB 零残留 SDK（硬件出海首选）',
          audience: '适用：出海扫地机、服务/人形机器人、车载记录仪、IPC 与国产视觉 SoC 厂商',
          modules: 'P4 + P0 轻量级 C/C++ 编码器出口 SDK',
          bottleneck:
            '前端模糊只要因高速运动漏检 1 帧（33 ms），H.264/H.265/AV1 参考帧缓冲区（DPB）就会把“幽灵人脸残影”复制到后续最高 100% 的 GOP 视频帧，触发 GDPR、欧盟新 PLD 与机械法规追责。',
          solution:
            '轻量级 C/C++ SDK 直接挂载在 H.264/H.265/AV1 编码器出口，零重编码延迟。端侧物理旁路保持 0 ms 附加控制延迟，压缩域 DPB 跨帧泄密率彻底清零（0.0%），免解码审计提速 6.89 倍。',
          independence:
            '原生适配国产智驾/端侧 SoC、通用 CPU 与 ISP，彻底去除海外芯片 TEE 绑定。',
          outcomes: [
            { v: '0.0%', k: 'DPB 跨帧泄密' },
            { v: '0 ms', k: '附加控制延迟' },
            { v: '6.89×', k: '免解码审核提速' },
          ],
        },
        {
          id: 'stage-swap',
          step: '03',
          shortName: '换脸确权入表',
          name: 'AI 清晰换脸/换车牌零知识确权与数据资产入表',
          audience: '适用：需保留高清画质做模型训练、并推进国内数据资产入表的企业',
          modules: 'P6 928 B 生成式零知识盲审套件',
          bottleneck:
            '传统打黑块与模糊严重破坏智驾和机器人感知精度；改用 AI 清晰换脸/换车牌后，传统审计工具见清晰即拦（100% 误杀），导致高清数据集无法入表确权或交付甲方。',
          solution:
            '生成仅 928 字节（不到 1 KB）的 Bulletproofs IPA 零知识证明，数学级自证身份已彻底替换且防原图掉包，较传统全图 ZKP 提速 661–3,968 倍，合法解锁高价值训练数据资产。',
          independence:
            '律所、会计师事务所、数据交易所及大甲方在普通笔记本 CPU 上即可离线独立复算验收。',
          outcomes: [
            { v: '928 B', k: '核心证明体积' },
            { v: '100%', k: '高清换脸放行' },
            { v: '661×+', k: '较全图 ZKP 提速' },
          ],
        },
        {
          id: 'stage-cloud',
          step: '04',
          shortName: '端云拆分 (二期)',
          name: '端云协同拆分推理、防白盒反演与 94.3% 省流（二期深度演进）',
          audience: '适用：端云 VLA / ViT / Mamba 协同推理、追求 AI 自身安全与极致带宽降本的团队',
          modules: 'P1 + P5 隐空间解耦与 0-Slot 云网关',
          bottleneck:
            '将视觉中间特征直接上云存在白盒神经反演还原人脸的 AI 自身安全隐患，同时面临高昂车云/端云流量费用；简单打黑块又会让空间交互精度暴跌。',
          solution:
            '在端侧剥离身份纹理同时 100% 保留空间几何特征（白盒 Re-ID 压至 0.105–0.206，仅增 <1% LoRA 参数）；单样本校验报文从 4,568 B 压至 260 B（省流 94.3%），<2 MB 策略库免重训热切换。',
          independence:
            '完全云中立、架构中立（兼容 ViT/DINOv2/Mamba/ConvNeXt），推荐在首期旁路验证达标后按需接入。',
          outcomes: [
            { v: '94.3%', k: '端云带宽直省' },
            { v: '0.0094 ms', k: '云端网关审核' },
            { v: '< 2 MB', k: '动态策略热切换' },
          ],
        },
        {
          id: 'stage-custom',
          step: '05',
          shortName: '定制与芯片合作',
          name: '企业级个性化定制与国产/海外 SoC 联合研发',
          audience: '适用：智驾与视觉 SoC 芯片原厂、特殊多传感器组合或大厂平台深度融合',
          modules: '定制化 C++/Rust/AVX2 SDK、芯片 IP 核与专利池授权',
          bottleneck:
            '专用多传感器阵列（RGB-D / 激光雷达 / 红外 / 专用 ISP）、芯片级差异化安全卖点或企业私有协议需要底层定向适配与极致性能优化。',
          solution:
            '由契鉴核心专利发明人团队一对一联合研发：提供 C++/Rust/AVX2 加速（单帧 ZKP 压至 <2 ms）、国产 SoC IP/SDK 授权、私有协议封装与灵活的专利许可合作。',
          independence:
            '支持互惠 NDA 下源码/IP 级交付、纯私有化部署，与贵司既有技术栈平滑融合。',
          outcomes: [
            { v: '< 2 ms', k: 'C++/Rust 极速定制' },
            { v: '按需定制', k: '国产 SoC 与私有协议' },
            { v: '灵活授权', k: 'SDK / IP / 专利许可' },
          ],
        },
      ],
    },
  },

  fr: {
    navLabel: 'Valeur & Modules',
    heroEyebrow: 'CONFIDENTIALITÉ VISUELLE NON INTRUSIVE ET PREUVES CRYPTOGRAPHIQUES POUR L’IA PHYSIQUE',
    heroLine1: 'Confiance non intrusive',
    heroLine2: 'pour flux d’IA physique',
    heroSub:
      'Déploiement en sidecar sans modifier vos modèles VLA ou de perception. 0 ms de latence de contrôle, zéro verrouillage TEE sur SoC globaux/locaux, et preuves <1 Ko résistantes au transcodage pour EU AI Act, Directive PLD (2024/2853), Règlement Machines (2023/1230), Loi IA Chine et BIPA.',
    heroCtaPrimary: 'Réserver un audit gratuit (15 min)',
    heroCtaSecondary: 'Tester la CLI Open-Source',
    heroMetrics: [
      { value: '0 ms', unit: 'Surcoût contrôle', label: 'Sidecar non intrusif — aucune modification de vos modèles IA' },
      { value: '< 1 Ko', unit: 'Audit sans brut', label: 'Preuve résistante au transcodage et ZKP échange facial 928 o' },
      { value: 'Zéro', unit: 'Verrouillage TEE', label: 'Compatible CPU/SoC standards · jusqu’à 94,3 % de flux économisé' },
    ],
    trustBar: {
      regulatoryLabel: 'Couverture mondiale',
      regulatoryItems: ['Loi IA Chine (Projet, déc. 2026)', 'EU AI Act · EU PLD (2024/2853) · Règlement Machines (2023/1230)', 'U.S. Mobility / BIPA', 'RGPD · PIPL'],
      siliconLabel: 'Non intrusif · Zéro TEE',
      siliconValue: 'Compatible SoC globaux, locaux et CPU standard',
    },
    selector: {
      valueEyebrow: '01 / Pourquoi Tesseal · Conçu pour chaque décideur',
      valueTitle: 'Déploiement non intrusif. Preuve juridique. ROI mesurable.',
      valueSubtitle:
        'Commencez par un conteneur Docker sidecar ou un SDK en sortie de codeur en quelques jours sans toucher vos modèles : 0 ms pour les CTO, anti-inversion pour les CISO, preuve PLD/AI Act pour les juristes et -94,3 % de trafic pour les CFO.',
      decisionCards: null,
      exportCalloutTitle: 'Démarrez sans friction : testez un module sidecar en 1 jour sans toucher vos modèles.',
      exportCalloutBody:
        'Intégrez Tesseal sur CPU standard pour produire des preuves opposables face à EU AI Act, la nouvelle Directive PLD (2024/2853), le Règlement Machines (2023/1230), le projet de Loi IA chinois et BIPA.',
      eyebrow: 'Déploiement progressif · Sidecars sans friction au sur-mesure',
      title: 'Commencez par un sidecar non intrusif, évoluez à votre rythme',
      subtitle: 'Classé du déploiement le plus léger (passerelle Docker 1 jour & SDK flux) aux intégrations architecturales de phase 2.',
      bottleneckLabel: 'Défi',
      moduleLabel: 'Solution',
      independenceLabel: 'Compatibilité',
      ctaStage: 'Réserver un audit 15 min pour ce module',
      stages: null,
    },
  },

  es: {
    navLabel: 'Valor y Módulos',
    heroEyebrow: 'PRIVACIDAD VISUAL NO INTRUSIVA Y FORENSE CRIPTOGRÁFICO PARA IA FÍSICA',
    heroLine1: 'Confianza no intrusiva',
    heroLine2: 'para flujos de IA física',
    heroSub:
      'Despliegue sidecar sin tocar sus modelos VLA o de percepción. 0 ms de latencia añadida, cero bloqueo TEE en SoCs globales/locales y pruebas <1 KB resistentes a transcodificación para EU AI Act, Directiva PLD (2024/2853), Reglamento de Máquinas (2023/1230), Ley IA China y BIPA.',
    heroCtaPrimary: 'Reservar auditoría gratuita (15 min)',
    heroCtaSecondary: 'Probar CLI Open-Source',
    heroMetrics: [
      { value: '0 ms', unit: 'Latencia control', label: 'Despliegue sidecar sin modificar sus modelos de IA' },
      { value: '< 1 KB', unit: 'Auditoría ciega', label: 'Prueba resistente a transcodificación y ZKP de 928 B' },
      { value: 'Cero', unit: 'Bloqueo TEE', label: 'CPU/SoC estándar · hasta 94,3 % de ahorro de tráfico' },
    ],
    trustBar: {
      regulatoryLabel: 'Preparación global',
      regulatoryItems: ['Ley IA China (Borrador, dic. 2026)', 'EU AI Act · EU PLD (2024/2853) · Reg. Máquinas (2023/1230)', 'Movilidad US / BIPA', 'RGPD · PIPL'],
      siliconLabel: 'No intrusivo · Sin TEE',
      siliconValue: 'Compatible con SoCs globales, locales y CPU estándar',
    },
    selector: {
      valueEyebrow: '01 / Por qué Tesseal · Valor para cada área directiva',
      valueTitle: 'Despliegue no intrusivo. Respaldo legal. ROI medible.',
      valueSubtitle:
        'Comience con un contenedor Docker sidecar o SDK de salida de códec en días sin tocar sus modelos: 0 ms para CTOs, anti-inversión para CISOs, prueba PLD/AI Act para legales y 94,3 % de ahorro para CFOs.',
      decisionCards: null,
      exportCalloutTitle: 'Empiece sin fricción: valide un módulo sidecar en 1 día sin tocar sus modelos.',
      exportCalloutBody:
        'Integre Tesseal en CPU estándar para generar evidencia verificable ante EU AI Act, EU PLD (2024/2853), Reglamento de Máquinas (2023/1230), Ley IA China y BIPA.',
      eyebrow: 'Despliegue progresivo · De sidecar ligero a medida',
      title: 'Empiece con sidecars sin invasión y escale cuando lo necesite',
      subtitle: 'Ordenado desde menor fricción (pasarela Docker 1 día y SDK de flujo) hasta arquitectura Fase 2.',
      bottleneckLabel: 'Reto',
      moduleLabel: 'Solución',
      independenceLabel: 'Compatibilidad',
      ctaStage: 'Reservar auditoría de 15 min',
      stages: null,
    },
  },

  ru: {
    navLabel: 'Ценность и Модули',
    heroEyebrow: 'НЕИНВАЗИВНАЯ ВИЗУАЛЬНАЯ ПРИВАТНОСТЬ И КРИПТОГРАФИЧЕСКАЯ ЭКСПЕРТИЗА ДЛЯ ФИЗИЧЕСКОГО ИИ',
    heroLine1: 'Неинвазивный слой доверия',
    heroLine2: 'для потоков физического ИИ',
    heroSub:
      'Sidecar-развёртывание без изменения ваших VLA или моделей восприятия. 0 мс дополнительной задержки управления, без привязки к TEE на локальных и мировых SoC, доказательства <1 КБ для EU AI Act, директивы EU PLD (2024/2853), Регламента по машинам (2023/1230), Закона об ИИ Китая и BIPA.',
    heroCtaPrimary: 'Записаться на аудит (15 мин)',
    heroCtaSecondary: 'Запустить Open-Source CLI',
    heroMetrics: [
      { value: '0 мс', unit: 'Контур управления', label: 'Sidecar-обход без изменения ваших ИИ-моделей' },
      { value: '< 1 КБ', unit: 'Слепой аудит', label: 'Устойчивые к перекодированию доказательства и 928 Б ZKP' },
      { value: 'Ноль', unit: 'Привязки к TEE', label: 'Обычные CPU/SoC · экономия трафика до 94,3 %' },
    ],
    trustBar: {
      regulatoryLabel: 'Глобальная готовность',
      regulatoryItems: ['Закон об ИИ Китая (проект, дек. 2026)', 'EU AI Act · EU PLD (2024/2853) · Machinery Reg (2023/1230)', 'US Mobility / BIPA', 'GDPR · PIPL'],
      siliconLabel: 'Неинвазивно · Без TEE',
      siliconValue: 'Совместимость с локальными/мировыми SoC и CPU',
    },
    selector: {
      valueEyebrow: '01 / Почему Tesseal · Ценность для всех руководителей',
      valueTitle: 'Неинвазивный запуск. Юридический щит. Измеримый ROI.',
      valueSubtitle:
        'Начните с Docker-шлюза или SDK на выходе кодека за дни без правки моделей: 0 мс для CTO, защита от инверсии для CISO, доказательства PLD/AI Act для юристов и экономия 94,3 % трафика для CFO.',
      decisionCards: null,
      exportCalloutTitle: 'Быстрый старт без риска: проверьте sidecar-модуль за 1 день без правки моделей.',
      exportCalloutBody:
        'Запустите Tesseal на обычном CPU для получения криптографических доказательств под EU AI Act, EU PLD (2024/2853), Machinery Regulation (2023/1230), проект Закона об ИИ Китая и BIPA.',
      eyebrow: 'Поэтапное внедрение · От sidecar до кастомизации',
      title: 'Начните с неинвазивного sidecar — расширяйтесь по мере роста',
      subtitle: 'Упорядочено от минимального вмешательства (Docker-шлюз и битовый SDK) к архитектуре Фазы 2.',
      bottleneckLabel: 'Задача',
      moduleLabel: 'Решение',
      independenceLabel: 'Совместимость',
      ctaStage: 'Запросить 15-мин диагностику',
      stages: null,
    },
  },

  ar: {
    navLabel: 'القيمة والوحدات',
    heroEyebrow: 'خصوصية بصرية غير تداخلية وأدلة جنائية تشفيرية للذكاء الفيزيائي',
    heroLine1: 'طبقة ثقة غير تداخلية',
    heroLine2: 'لتدفقات الذكاء الفيزيائي',
    heroSub:
      'نشر جانبي (Sidecar) دون المساس بنماذج VLA أو الإدراك لديكم. 0 مللي ثانية تأخير إضافي للتحكم، دون تقييد بشرائح TEE على المعالجات المحلية والعالمية، مع إثباتات أقل من 1 كيلوبايت تصمد بعد إعادة الترميز وفق قانون الذكاء الاصطناعي الأوروبي وتوجيه PLD (2024/2853) ولائحة الآلات (2023/1230) وقانون الصين و BIPA.',
    heroCtaPrimary: 'احجز فحصاً مجانياً (15 دقيقة)',
    heroCtaSecondary: 'شغّل أداة CLI المفتوحة',
    heroMetrics: [
      { value: '0 ms', unit: 'تأخير التحكم', label: 'نشر جانبي دون تعديل نماذج الذكاء الاصطناعي الأساسية' },
      { value: '< 1 KB', unit: 'تدقيق أعمى', label: 'إثباتات تصمد بعد إعادة الترميز وإثبات 928 بايت لتبديل الوجوه' },
      { value: 'صفر', unit: 'تقييد TEE', label: 'متوافق مع CPU/SoC القياسية · توفير حتى 94.3% من البيانات' },
    ],
    trustBar: {
      regulatoryLabel: 'جاهزية عالمية',
      regulatoryItems: ['قانون الذكاء الصيني (مسودة ديسمبر 2026)', 'EU AI Act · توجيه PLD (2024/2853) · لائحة الآلات (2023/1230)', 'قواعد المركبات الأمريكية / BIPA', 'GDPR · PIPL'],
      siliconLabel: 'غير تداخلي · دون TEE',
      siliconValue: 'متوافق مع شرائح SoC المحلية والعالمية ومعالجات CPU',
    },
    selector: {
      valueEyebrow: '01 / لماذا Tesseal · مصمم لكل صاحب قرار تنفيذي',
      valueTitle: 'نشر غير تداخلي. حماية قانونية موثقة. عائد قابل للقياس.',
      valueSubtitle:
        'ابدأ ببوابة Docker جانبية أو حزمة SDK عند مخرج الترميز خلال أيام دون تعديل النماذج: 0 ms لمديري التقنية، ومقاومة الاستعادة العكسية لأمن المعلومات، وأدلة امتثال PLD/AI Act للشؤون القانونية.',
      decisionCards: null,
      exportCalloutTitle: 'ابدأ بأقل احتكاك: اختبر وحدة جانبية في يوم واحد دون تعديل نماذجك.',
      exportCalloutBody:
        'شغّل Tesseal على معالجات CPU قياسية لتلبية متطلبات EU AI Act و EU PLD (2024/2853) ولائحة الآلات (2023/1230) ومسودة قانون الذكاء الصيني و BIPA.',
      eyebrow: 'نشر تدريجي · من وحدات جانبية خفيفة إلى التخصيص الكامل',
      title: 'ابدأ بوحدات جانبية غير تداخلية وتوسّع عند الحاجة',
      subtitle: 'مرتّبة من الأسرع تشغيلاً (بوابة Docker خلال يوم واحد و SDK للترميز) إلى تكاملات المرحلة الثانية.',
      bottleneckLabel: 'التحدي',
      moduleLabel: 'الحل',
      independenceLabel: 'التوافق والمرونة',
      ctaStage: 'احجز فحص 15 دقيقة لهذه الوحدة',
      stages: null,
    },
  },
};
