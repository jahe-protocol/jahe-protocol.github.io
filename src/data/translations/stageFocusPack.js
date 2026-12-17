export const stageFocusPack = {
  en: {
    navLabel: 'By Product Stage',
    heroEyebrow: 'OPEN, MODULAR MULTIMODAL PRIVACY INFRASTRUCTURE FOR EMBODIED AI',
    heroLine1: 'Embodied multimodal privacy,',
    heroLine2: 'modular for every product stage',
    heroSub:
      'Built for the unique privacy risks of embodied AI and multimodal perception—spanning RGB cameras, 3D depth/point clouds, IMU streams, and edge-cloud VLA features. Cloud- and silicon-agnostic on commodity CPUs, deployable by stage or customized to your stack.',
    heroCtaPrimary: 'Match My Product Stage',
    heroCtaSecondary: 'Request a Briefing',
    heroMetrics: [
      { value: 'Open', unit: 'Agnostic', label: 'Compatible with any cloud or silicon ecosystem' },
      { value: 'CPU', unit: 'Ready', label: 'Runs on commodity CPUs—no GPU cluster required' },
      { value: '4 + 1', unit: 'Modular', label: 'Four standard stages plus bespoke customization' },
      { value: '100%', unit: 'Self-Verify', label: 'Overseas buyers & regulators verify without raw video' },
    ],
    selector: {
      exportCalloutTitle: 'Embodied hardware ready to ship globally—stalled by multimodal privacy risks?',
      exportCalloutBody:
        'Embodied devices don’t just record 2D video—3D depth, IMU kinematics, and cloud VLA features all leak identity. No 20-person cryptography team or GPU cluster needed: plug in a single lightweight SDK or Docker module in days to clear EU AI Act, GDPR, and North American buyer audits.',
      eyebrow: '01 / Modular & Bespoke Export Compliance',
      title: 'Pick your product stage or customize to fit',
      subtitle:
        'Select your current stage to deploy a lightweight module in days, or choose Bespoke Customization for proprietary sensors, custom codecs, and dedicated enterprise integration.',
      whyTitle: 'Why teams choose an open, modular foundation',
      whyPoints: [
        { k: 'Full Data Ownership', v: 'Raw footage stays strictly within your own boundary—only verifiable compliance proofs move downstream.' },
        { k: 'Open Ecosystem Fit', v: 'Decoupled from single-vendor hardware TEEs; integrates smoothly with existing cameras, CPUs, and any cloud.' },
        { k: 'Modular to Bespoke', v: 'Start with a single lightweight SDK or gateway, or co-develop custom architecture tailored to your exact product line.' },
      ],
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
            'Overseas buyers scrutinize whether hardware leaks raw home/street footage, while heavy checks lag obstacle avoidance and miss faces across compressed video frames.',
          solution:
            'Drop in our physical-bypass and codec-level gating SDK. Real-time control keeps 0 ms added delay, cross-frame face ghosting drops to 0.0% across H.264/H.265/AV1, and screening runs 6.89× faster.',
          independence:
            'Runs natively on existing edge CPUs and ISPs—integrates cleanly into current hardware roadmaps.',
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
            'Uploading visual features to cloud GPUs carries facial reconstruction risks and high egress bills—yet blacking out images destroys spatial accuracy.',
          solution:
            'Strip facial identity at the edge while keeping 100% spatial geometry. Upload packets shrink from 4,568 B to 260 B (94.3% saved), and EU/US/CN rules hot-switch in <2 MB.',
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
          name: 'Cross-Border Delivery & Buyer Audit',
          audience: 'Hardware & data exporters facing EU AI Act / GDPR / PIPL audits',
          modules: 'P2 + P3 Blind Verification Protocol',
          bottleneck:
            'Buyers and regulators demand proof that exported footage is anonymized—but C2PA signatures break 100% after transcoding, and raw originals cannot be shared.',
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
            'AI face/plate swapping keeps crisp training quality, but legacy blur-based tools flag 100% of sharp swaps as non-compliant—blocking delivery and assetization.',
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
    navLabel: '按环节选方案',
    heroEyebrow: '面向具身智能多模态感知隐私风险的开放式合规底座',
    heroLine1: '具身智能多模态隐私合规',
    heroLine2: '按产品环节灵活接入',
    heroSub:
      '直击具身智能多模态感知（RGB 视觉、3D 深度点云、IMU 姿态与端云 VLA 大模型特征流）带来的全新隐私泄密风险。开放兼容任意云平台与芯片生态，原始数据留存自有边界、普通 CPU 即可运行；支持按环节选配与深度定制。',
    heroCtaPrimary: '按产品环节选配方案',
    heroCtaSecondary: '预约交流',
    heroMetrics: [
      { value: '开放中立', unit: '跨生态', label: '无缝兼容任意云平台、芯片与私有部署' },
      { value: '普通 CPU', unit: '轻量化', label: '普通 CPU 即可运行，零 GPU 集群依赖' },
      { value: '4 + 1', unit: '选配定制', label: '四大标准产品环节 + 专属个性化定制' },
      { value: '100%', unit: '独立自证', label: '海外客户与监管不看原图即可完成验收' },
    ],
    selector: {
      exportCalloutTitle: '具身硬件已准备好出海，却卡在多模态感知隐私合规的最后一公里？',
      exportCalloutBody:
        '具身智能绝非单纯的 2D 画面——3D 深度点云、高速运动拖影与端云多模态特征都在暗中泄露身份。不需要养 20 人密码学团队，不需要额外采购 GPU，单模块 SDK / Docker 几天即可接入，直接通过欧美及大甲方合规验收。',
      eyebrow: '01 / 按需选配与个性化定制方案',
      title: '按产品环节即插即用 · 支持深度个性化定制',
      subtitle:
        '无需推翻现有架构，也无需采购重型全家桶。选择您当前所处的业务环节即可匹配标准轻量模块；如有特殊硬件、私有协议或生态融合需求，可直接选择个性化定制。',
      whyTitle: '开放式模块化底座的核心优势',
      whyPoints: [
        { k: '数据主权完全归己', v: '原始视频与敏感画面始终保留在企业自有边界内，对外仅交付最小化可验证合规凭证。' },
        { k: '开放兼容各类生态', v: '去单一硬件依赖，平滑对接现有摄像头、边缘主控芯片、主流公有云与私有化机房。' },
        { k: '标准快接 + 灵活定制', v: '标准环节数天即可集成上线，复杂场景提供 C++/Rust 极致加速与全栈联合研发定制。' },
      ],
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
          audience: '适用：机器人、智能摄像头、车载模组、工业视觉硬件企业',
          modules: 'P0 + P4 端侧轻量防泄密 SDK',
          bottleneck:
            '海外客户与监管关注硬件是否回传原始家庭/街道影像；常规前端打码既可能拖慢实时避障，又拦不住视频编码器在后续帧悄悄复用的清晰人脸残影。',
          solution:
            '集成物理旁路与编码层轻量 SDK：实时避障保持 0 ms 附加延迟，H.264/H.265/AV1 跨帧残影泄密率直接清零（0.0%），免解码合规审核提速 6.89 倍。',
          independence:
            '直接运行在现有端侧主控 CPU/ISP 上，平滑融入既有硬件路线图，无需重构底层平台。',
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
          audience: '适用：使用云端算力跑视觉大模型、关注隐私与带宽成本的团队',
          modules: 'P1 + P5 端云特征脱敏与省流网关',
          bottleneck:
            '把视觉特征上传至云端大模型时，既需防范人脸逆向还原风险，又面临跨国流量成本压力；而直接打黑块会导致 AI 识别精度明显下降。',
          solution:
            '端侧只保留“空间位置几何”发往云端，把“人脸身份纹理”留在本地销毁。单次上传报文从 4,568 字节压缩至 260 字节（带宽直省 94.3%），多国合规策略 <2 MB 热切换。',
          independence:
            '完全云中立架构：可平滑部署于任意主流公有云、海外区域云或企业自建机房。',
          outcomes: [
            { v: '94.3%', k: '端云带宽直省' },
            { v: '0.0094 ms', k: '云端网关审核' },
            { v: '< 2 MB', k: '多国策略热切换' },
          ],
        },
        {
          id: 'stage-export',
          step: '03',
          shortName: '跨境交付验收',
          name: '数据跨境流转与海外客户验收',
          audience: '适用：需通过欧盟 AI Act / GDPR / 国内 PIPL 验收的出海企业',
          modules: 'P2 + P3 抗转码零原图验真协议',
          bottleneck:
            '海外代理商、B 端客户与监管要求证明视频已彻底脱敏，但视频一经压缩转码，传统数字签名（如 C2PA）即 100% 失效，且无法交付原始未打码视频。',
          solution:
            '为视频流附加极简零原图防伪凭证，跨 H.264/H.265/AV1 多次转码后仍保持 100% 可验真；收端无需看到原图，普通电脑几毫秒即可独立验收脱敏与背景完整。',
          independence:
            '去 TEE 单点依赖：既可与现有硬件安全芯片协同增强，也可在跨国剥离证书后 100% 独立自证。',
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
          name: 'AI 清晰换脸与数据资产变现',
          audience: '适用：保留高清画质做模型训练或推进数据资产入表的企业',
          modules: 'P6 不足 1 KB 生成式零知识验真插件',
          bottleneck:
            '采用 AI 清晰换脸/换车牌保留了训练画质，但传统审核软件见清晰即判违规（100% 误杀），导致高清数据集难以交付海外客户或完成数据资产入表。',
          solution:
            '用仅 928 字节（不到 1 KB）的零知识证明，在压缩转码后依然数学级证明“换脸已彻底去身份化”，比传统全图零知识方案快 661–3,968 倍，100% 放行高清数据。',
          independence:
            '轻量独立部署：律所、会计师事务所、数据交易所及海外客户在普通 CPU 上即可独立复算验收。',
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
          name: '企业级个性化定制与生态联合研发',
          audience: '适用：特殊传感器组合、私有传输协议、高并发网关或生态深度融合',
          modules: '定制化架构交付与专属专利授权',
          bottleneck:
            '部分企业拥有定制多模态传感器（激光雷达/红外/专用 ISP）、特定国家或行业监管细则、私有码流封装，或希望将合规底座深度融入自有软硬件平台。',
          solution:
            '由核心专利架构师一对一联合研发：提供 C++/Rust/AVX2 极致性能定制（单帧 ZKP 压至 <2 ms）、私有协议适配、专属法域合规报告模板及灵活的专利池授权合作。',
          independence:
            '支持私有化全量交付、源码/IP 级合作与现有云/端平台无缝融合，灵活适配不同阶段的商业与战略需求。',
          outcomes: [
            { v: '< 2 ms', k: 'C++/Rust 极速定制' },
            { v: '按需定制', k: '传感器与私有协议' },
            { v: '灵活授权', k: 'SDK / IP / 联合研发' },
          ],
        },
      ],
    },
  },

  fr: {
    navLabel: 'Par étape produit',
    heroEyebrow: 'CONFIDENTIALITÉ MULTIMODALE OUVERTE POUR L’IA INCARNÉE',
    heroLine1: 'Confidentialité multimodale embarquée',
    heroLine2: 'Modulaire à chaque étape produit',
    heroSub:
      'Conçu pour les risques de confidentialité propres à l’IA incarnée et à la perception multimodale (RGB, profondeur 3D/nuages de points, IMU et caractéristiques VLA edge-cloud). Neutre sur CPU standard, en mode modulaire ou sur mesure.',
    heroCtaPrimary: 'Choisir mon étape produit',
    heroCtaSecondary: 'Planifier un échange',
    heroMetrics: [
      { value: 'Ouvert', unit: 'Neutre', label: 'Compatible avec tout cloud ou architecture matérielle' },
      { value: 'CPU', unit: 'Standard', label: 'Fonctionne sans cluster GPU coûteux' },
      { value: '4 + 1', unit: 'Modulaire', label: '4 étapes standard + développement sur mesure' },
      { value: '100%', unit: 'Auto-vérifiable', label: 'Auditable à l’étranger sans données brutes' },
    ],
    selector: {
      exportCalloutTitle: 'Matériel incarné prêt pour l’export, freiné par les risques multimodaux ?',
      exportCalloutBody:
        'Un appareil incarné ne capture pas que de la vidéo 2D : profondeur 3D, cinématique IMU et flux VLA exposent aussi les identités. Sans équipe cryptographique de 20 personnes ni GPU, déployez un module SDK/Docker en quelques jours pour valider l’EU AI Act et le RGPD.',
      eyebrow: '01 / Conformité Modulaire & Sur Mesure',
      title: 'Choisissez votre étape produit ou le sur-mesure',
      subtitle: 'Sélectionnez le stade actuel de votre produit pour un module prêt à l’emploi, ou choisissez l’option Sur Mesure pour vos capteurs et protocoles spécifiques.',
      whyTitle: 'Pourquoi choisir une base ouverte et modulaire',
      whyPoints: [
        { k: 'Propriété totale des données', v: 'Vos vidéos brutes restent dans votre périmètre ; seules des preuves vérifiables circulent.' },
        { k: 'Compatibilité ouverte', v: 'S’intègre aisément à vos caméras, CPU existants, clouds publics ou infrastructures privées.' },
        { k: 'Modulaire & Sur Mesure', v: 'Intégration rapide d’un module standard ou co-développement dédié selon votre feuille de route.' },
      ],
      bottleneckLabel: 'Défi',
      moduleLabel: 'Solution',
      independenceLabel: 'Compatibilité',
      ctaStage: 'Demander une offre',
      stages: null,
    },
  },

  es: {
    navLabel: 'Por etapa de producto',
    heroEyebrow: 'PRIVACIDAD MULTIMODAL ABIERTA PARA IA ENCARNADA',
    heroLine1: 'Privacidad multimodal encarnada',
    heroLine2: 'Modular para cada etapa del producto',
    heroSub:
      'Diseñado para los riesgos de privacidad de la IA encarnada y la percepción multimodal (RGB, profundidad 3D/nubes de puntos, IMU y rasgos VLA edge-cloud). Neutral en CPU estándar, con módulos listos o desarrollo a medida.',
    heroCtaPrimary: 'Elegir mi etapa de producto',
    heroCtaSecondary: 'Solicitar reunión',
    heroMetrics: [
      { value: 'Abierto', unit: 'Neutral', label: 'Compatible con cualquier nube o arquitectura' },
      { value: 'CPU', unit: 'Estándar', label: 'Sin costosos clústeres de GPU' },
      { value: '4 + 1', unit: 'Modular', label: '4 etapas estándar + personalización a medida' },
      { value: '100%', unit: 'Autoverificable', label: 'Clientes y reguladores auditan sin originales' },
    ],
    selector: {
      exportCalloutTitle: '¿Hardware encarnado listo para exportar pero frenado por riesgos multimodales?',
      exportCalloutBody:
        'Los dispositivos encarnados no solo graban vídeo 2D: la profundidad 3D, los datos IMU y los rasgos VLA en la nube también filtran identidades. Sin grandes equipos ni GPUs, integre un módulo SDK/Docker en días y supere auditorías de EU AI Act y RGPD.',
      eyebrow: '01 / Cumplimiento Modular y a Medida',
      title: 'Seleccione su etapa o personalice a medida',
      subtitle: 'Elija la etapa actual de su producto para integrar un módulo ligero, o seleccione Personalización a Medida para sensores y protocolos propios.',
      whyTitle: 'Por qué elegir una base abierta y modular',
      whyPoints: [
        { k: 'Propiedad total de datos', v: 'Sus vídeos originales permanecen en su entorno; solo circulan pruebas verificables.' },
        { k: 'Compatibilidad abierta', v: 'Se integra sin fricción con cámaras, CPUs actuales y cualquier nube pública o privada.' },
        { k: 'Modular y a Medida', v: 'Despliegue rápido por etapas o co-desarrollo dedicado según sus requisitos técnicos.' },
      ],
      bottleneckLabel: 'Reto',
      moduleLabel: 'Solución',
      independenceLabel: 'Compatibilidad',
      ctaStage: 'Solicitar propuesta',
      stages: null,
    },
  },

  ru: {
    navLabel: 'По этапам продукта',
    heroEyebrow: 'ОТКРЫТАЯ ИНФРАСТРУКТУРА МУЛЬТИМОДАЛЬНОЙ ПРИВАТНОСТИ ДЛЯ ВОПЛОЩЁННОГО ИИ',
    heroLine1: 'Мультимодальная приватность ИИ',
    heroLine2: 'Модульно для каждого этапа продукта',
    heroSub:
      'Создано для рисков приватности мультимодального восприятия воплощённого ИИ (RGB-видео, 3D-глубина и облака точек, IMU и признаки VLA). Нейтрально к облакам и чипам на обычных CPU — готовые модули и кастомизация.',
    heroCtaPrimary: 'Выбрать этап продукта',
    heroCtaSecondary: 'Запросить встречу',
    heroMetrics: [
      { value: 'Открыто', unit: 'Нейтрально', label: 'Совместимость с любыми облаками и чипами' },
      { value: 'CPU', unit: 'Обычный', label: 'Без дорогих GPU-кластеров' },
      { value: '4 + 1', unit: 'Модульно', label: '4 стандартных этапа + кастомизация' },
      { value: '100%', unit: 'Автоаудит', label: 'Зарубежная проверка без исходных данных' },
    ],
    selector: {
      exportCalloutTitle: 'Устройство готово к экспорту, но упирается в риски мультимодальной приватности?',
      exportCalloutBody:
        'Воплощённый ИИ — это не только 2D-видео: 3D-глубина, IMU и облачные VLA-признаки также раскрывают личность. Без большой команды криптографов и GPU подключите лёгкий SDK/Docker за несколько дней для соответствия EU AI Act и GDPR.',
      eyebrow: '01 / Модульный и индивидуальный комплаенс',
      title: 'Выберите этап продукта или кастомизацию',
      subtitle: 'Подключите готовый лёгкий модуль для вашего этапа или выберите индивидуальную разработку под нестандартные сенсоры и протоколы.',
      whyTitle: 'Почему команды выбирают открытую модульную основу',
      whyPoints: [
        { k: 'Полный контроль данных', v: 'Исходные видео остаются внутри вашего контура; наружу передаются только доказательства.' },
        { k: 'Открытая совместимость', v: 'Легко интегрируется с существующими камерами, CPU и любыми облачными платформами.' },
        { k: 'Модульно и под заказ', v: 'Быстрый старт со стандартным модулем или глубокая совместная разработка под вашу платформу.' },
      ],
      bottleneckLabel: 'Задача',
      moduleLabel: 'Решение',
      independenceLabel: 'Совместимость',
      ctaStage: 'Запросить решение',
      stages: null,
    },
  },

  ar: {
    navLabel: 'حسب مرحلة المنتج',
    heroEyebrow: 'بنية خصوصية متعددة الوسائط مفتوحة للذكاء الاصطناعي المجسّد',
    heroLine1: 'خصوصية الذكاء المجسّد متعدد الوسائط',
    heroLine2: 'مرن لكل مرحلة من مراحل منتجك',
    heroSub:
      'مصمم خصيصاً لمخاطر خصوصية الإدراك متعدد الوسائط في الذكاء المجسّد (كاميرات RGB، عمق 3D وسحب النقاط، مستشعرات IMU وسمات VLA السحابية). محايد ويعمل على معالجات CPU قياسية بوحدات جاهزة أو تخصيص كامل.',
    heroCtaPrimary: 'اختر مرحلة منتجك',
    heroCtaSecondary: 'احجز لقاءً',
    heroMetrics: [
      { value: 'مفتوح', unit: 'محايد', label: 'متوافق مع أي سحابة أو بنية شرائح' },
      { value: 'CPU', unit: 'قياسي', label: 'يعمل دون الحاجة لمزارع GPU مكلفة' },
      { value: '4 + 1', unit: 'مرونة', label: '4 مراحل قياسية + تخصيص حسب الطلب' },
      { value: '100%', unit: 'تحقق ذاتي', label: 'تدقيق عالمي دون كشف البيانات الأصلية' },
    ],
    selector: {
      exportCalloutTitle: 'هل أجهزتك المجسّدة جاهزة للتصدير لكن مخاطر الخصوصية متعددة الوسائط تعيقك؟',
      exportCalloutBody:
        'الذكاء المجسّد لا يلتقط فيديو 2D فحسب؛ بل تكشف بيانات عمق 3D وحركة IMU وسمات VLA الهوية أيضاً. دون فريق تشفير ضخم أو مزارع GPU، ادمج وحدة SDK أو Docker خفيفة خلال أيام لاجتياز تدقيق EU AI Act و GDPR.',
      eyebrow: '01 / حلول مرنة حسب المرحلة أو مخصصة بالكامل',
      title: 'اختر مرحلة منتجك أو اطلب حلاً مخصصاً',
      subtitle: 'اختر المرحلة الحالية لمنتجك لإدماج وحدة خفيفة فوراً، أو اختر التخصيص الكامل للمستشعرات والبروتوكولات الخاصة.',
      whyTitle: 'لماذا تختار الفرق بنية مفتوحة ومعيارية',
      whyPoints: [
        { k: 'ملكية كاملة للبيانات', v: 'تبقى المقاطع الأصلية داخل نطاقك؛ ولا يُنقل للخارج سوى إثباتات الامتثال.' },
        { k: 'توافق مفتوح مع الأنظمة', v: 'يندمج بسلاسة مع الكاميرات والمعالجات الحالية وأي سحابة عامة أو خاصة.' },
        { k: 'وحدات جاهزة وتخصيص عميق', v: 'ابدأ بحزمة قياسية خلال أيام، أو طوّر معنا حلاً مخصصاً يناسب بنيتك.' },
      ],
      bottleneckLabel: 'التحدي',
      moduleLabel: 'الحل',
      independenceLabel: 'التوافق والمرونة',
      ctaStage: 'اطلب عرضاً',
      stages: null,
    },
  },
};
