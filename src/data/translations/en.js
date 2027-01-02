export const en = {
  metaTitle: 'Tesseal (契鉴) — Verifiable Visual Privacy & Forensic Trust Layer for Physical AI',
  brandDisplay: 'Tesseal',
  brandSub: 'Physical AI Forensic Trust',
  location: 'Multi-Jurisdiction · EU / US / APAC',
  nav: [
    { label: 'Value', href: '#manifesto' },
    { label: 'Comparison', href: '#simulator' },
    { label: 'Results', href: '#benchmarks' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Industries', href: '#solutions' },
    { label: 'Patents', href: '#patents' },
  ],
  patentsBadge: 'IP PORTFOLIO',
  bookDemo: '15-Min Audit',

  hero: {
    eyebrow: 'NEXT-GENERATION VISUAL DATA COMPLIANCE INFRASTRUCTURE',
    headlineLine1: 'Every outbound frame,',
    headlineLine2: 'compliant, verifiable, private.',
    subheadline:
      'Built for autonomous vehicle fleets, embodied robotics, and multimodal AI clouds. Move visual data across borders and into cloud training securely—without slowing real-time control or degrading AI accuracy.',
    ctaPrimary: 'Book Executive Demo',
    ctaSecondary: 'Compare in 30 Seconds',
    scrollCue: 'Explore Business Value',
    metrics: [
      { value: '0 ms', unit: 'Latency', label: 'Zero impact on real-time obstacle avoidance' },
      { value: '100%', unit: 'Verifiable', label: 'Survives cross-border video transcoding' },
      { value: '94%', unit: 'Less Traffic', label: 'Massive edge-to-cloud bandwidth savings' },
      { value: '100%', unit: 'Self-Verify', label: 'Auditable compliance without raw originals' },
    ],
  },

  manifesto: {
    eyebrow: '01 / Core Value',
    sublabel: 'Why Now?',
    statement:
      'What determines whether autonomous vehicles and robots can scale globally is no longer just model intelligence—it is whether visual data can move compliantly, verifiably, and affordably. We turn opaque privacy redaction into a measurable, auditable standard.',
    axioms: [
      {
        num: '01',
        title: 'Zero Control Delay: Safety First',
        body: 'Driving and robotic obstacle avoidance cannot tolerate even millisecond stalls. Our hardware-bypass path keeps real-time control completely isolated from compliance gating.',
      },
      {
        num: '02',
        title: 'Blind Verification: No Originals Needed',
        body: 'Once footage crosses organizational or national borders, auditors cannot view raw faces. Our lightweight proofs verify compliance in milliseconds—even after heavy video transcoding.',
      },
      {
        num: '03',
        title: 'Lower Cost, Higher AI Utility',
        body: 'Preserve full spatial understanding for cloud AI while cutting upload bandwidth by 94%. Natively supports both classic masking and crisp AI face/plate swapping.',
      },
    ],
  },

  simulator: {
    eyebrow: '03 / Risk & Value Comparison',
    title: 'Why legacy redaction fails in real operations',
    subtitle:
      'Switch between three critical business scenarios and drag the divider to compare legacy limitations against our deterministic protection.',
    patentPrefix: 'Patent-Pending',
    dragHint: 'DRAG TO COMPARE',
    legacyTag: 'Legacy Risks',
    verifiedTag: 'Tesseal Verified',
    scenarios: [
      {
        id: 'compliance',
        code: 'CASE 01',
        name: 'Cross-Border Transcoding & Audit',
        patents: 'P2 · P3 · P6',
        leftLabel: 'Legacy Signatures / Blur Audit',
        leftMetrics: [
          { k: 'Verification after transcoding', v: '0% (Breaks immediately)' },
          { k: 'AI crisp face-swap audit', v: '100% False Rejection' },
          { k: 'Hidden identity leakage in proofs', v: 'Critical Risk' },
        ],
        rightLabel: 'Zero-Original Blind Verification',
        rightMetrics: [
          { k: 'Verification after transcoding', v: '100% Survival' },
          { k: 'AI crisp face-swap audit', v: '100% Accurate Pass' },
          { k: 'Proof footprint & leakage audit', v: '< 1 KB · Zero Leak' },
        ],
      },
      {
        id: 'ai-cloud',
        code: 'CASE 02',
        name: 'Edge-Cloud AI & Bandwidth Cost',
        patents: 'P1 · P5',
        leftLabel: 'Raw Features / Black-Box Masking',
        leftMetrics: [
          { k: 'Face reconstruction risk by attackers', v: '58% – 86% Exposed' },
          { k: 'AI accuracy after black masking', v: 'Drops to 50%' },
          { k: 'Legacy verification packet size', v: '4,568 Bytes / frame' },
        ],
        rightLabel: 'Latent-Space Protection',
        rightMetrics: [
          { k: 'Face reconstruction risk by attackers', v: 'Random-Guess Floor' },
          { k: 'Cloud AI task accuracy', v: '100% Retained' },
          { k: '0-slot packet (94.3% savings)', v: '260 B · 0.0094 ms' },
        ],
      },
      {
        id: 'edge-video',
        code: 'CASE 03',
        name: 'Vehicle/Robot Capture & Video Codecs',
        patents: 'P0 · P4',
        leftLabel: 'Front-End Mask + Full Decode Audit',
        leftMetrics: [
          { k: 'Cross-frame ghosting from 1 missed frame', v: 'Up to 100% Leak' },
          { k: 'High-speed motion leakage rate', v: '43.42%' },
          { k: 'Full-decode audit compute cost', v: 'High Power / Lag' },
        ],
        rightLabel: 'Codec-Level Gate',
        rightMetrics: [
          { k: 'Codec cross-frame leakage', v: '0.0% Eliminated' },
          { k: 'Real-time control added delay', v: '0 ms (Isolated)' },
          { k: 'Decode-free audit speedup', v: '6.89× Faster' },
        ],
      },
    ],
    challenges: [
      {
        id: 'compliance-wall',
        tag: 'Challenge 01 · Cross-Border Compliance',
        title: 'Transcoding breaks legacy proofs, stalling data export',
        breakthrough:
          'Even after H.264, H.265, or AV1 transcoding, auditors and overseas clouds can verify privacy redaction and scene integrity in milliseconds—without ever seeing raw originals.',
        stat: 'Legacy survival 0% → Our Stack 100%',
      },
      {
        id: 'utility-vs-privacy',
        tag: 'Challenge 02 · Accuracy vs. Privacy',
        title: 'Heavy masking blinds AI; raw features leak faces',
        breakthrough:
          'We separate spatial geometry from identity textures at the edge. Cloud AI keeps full obstacle understanding while facial identity is destroyed locally—cutting bandwidth by 94.3%.',
        stat: 'Task accuracy preserved · 94.3% bandwidth saved',
      },
      {
        id: 'hidden-leak-and-ai-swap',
        tag: 'Challenge 03 · Hidden Leaks & AI Swapping',
        title: 'Codecs leak ghost faces; AI swaps face 100% false rejection',
        breakthrough:
          'Stops cross-frame reference leakage inside video codecs (0.0% leak, 6.89× faster) and proves AI crisp face/plate swaps are truly anonymized using a <1 KB zero-knowledge proof.',
        stat: '0.0% codec leak · 100% AI face-swap pass',
      },
    ],
  },

  architecture: {
    eyebrow: '05 / Three Lines of Defense',
    headlineLine1: 'From device capture to global delivery',
    headlineLine2: 'Three interlocking lines of defense',
    coreCapPrefix: 'Patent-Pending Architecture',
    layers: [
      {
        id: 'layer-edge',
        index: 'LINE 01',
        name: 'Device Capture & Video Codec Gate',
        subtitle: 'Securing the very first exit on vehicles and robots',
        patents: ['P0', 'P4'],
        summary:
          'Keep fleets moving safely while exporting compliant footage. Real-time control bypasses compliance checks with zero latency, while codec-level gating eliminates cross-frame face ghosting without expensive full decoding.',
        capabilities: [
          { title: 'Zero-Latency Control Bypass', desc: 'Cameras and depth sensors feed local driving and obstacle-avoidance loops directly—privacy gating never interrupts safety.' },
          { title: 'High-Speed Motion Protection', desc: 'Predictive directional expansion prevents fast-moving pedestrians or vehicles from slipping outside redaction bounds.' },
          { title: 'Eliminate Codec Cross-Frame Ghosting', desc: 'Blocks H.264/H.265/AV1 reference buffers from carrying unmasked faces into subsequent frames, cutting leakage to 0.0%.' },
          { title: '3D Depth Poster Rejection', desc: 'Distinguishes real 3D people from flat billboards and screens at 100% accuracy, avoiding wasted redaction on road signs.' },
        ],
        metrics: [
          { label: 'Control Added Latency', value: '0 ms' },
          { label: 'Codec Cross-Frame Leak', value: '0.0%' },
          { label: 'Decode-Free Speedup', value: '6.89×' },
          { label: '3D Human vs. Poster', value: '100%' },
        ],
      },
      {
        id: 'layer-split',
        index: 'LINE 02',
        name: 'Edge-Cloud AI Synergy Gate',
        subtitle: 'Cloud AI sees the task—never the person',
        patents: ['P1', 'P5'],
        summary:
          'Purpose-built for split inference across ViT, Mamba, and ConvNeXt backbones. Strips identity textures without retraining models while slashing upload traffic by 94.3% for million-device cloud fleets.',
        capabilities: [
          { title: 'Keep Accuracy, Remove Identity', desc: 'Preserves human-obstacle spatial geometry for cloud reasoning while destroying facial texture locally.' },
          { title: 'Resists White-Box Reconstruction', desc: 'Even if attackers retrain inversion networks on intercepted cloud features, identity recovery stays at random-guess levels.' },
          { title: 'Instant Regional Policy Switching', desc: 'Compact <2 MB policy packs switch between EU, US, and China privacy rules on the fly with zero model retraining.' },
          { title: '94% Lower Bandwidth Overhead', desc: 'Zero-slot auditing requires no face coordinates or masks in transit—auditing each sample in 0.0094 ms.' },
        ],
        metrics: [
          { label: 'Bandwidth Saved', value: '94.3%' },
          { label: 'Cloud Audit Latency', value: '0.0094 ms' },
          { label: 'Policy Pack Footprint', value: '< 2 MB' },
          { label: 'Edge Overhead (Mamba · P5)', value: '+1.29%' },
        ],
      },
      {
        id: 'layer-blind',
        index: 'LINE 03',
        name: 'Cross-Border & Third-Party Audit',
        subtitle: '100% verifiable compliance—without seeing raw footage',
        patents: ['P2', 'P3', 'P6'],
        summary:
          'Solves the last mile of cross-enterprise and cross-border data handoff. Whether footage uses traditional blurring or modern AI face swapping, auditors verify integrity and anonymization blindly after transcoding.',
        capabilities: [
          { title: 'Transcode-Resilient Verification', desc: 'Unlike C2PA signatures that fail at 0% after transcoding, our proofs survive H.264/H.265/AV1 re-encoding at 100%.' },
          { title: 'Two-Way Side-Channel Blocking', desc: 'Scrubs hidden identity hints from verification metadata and automatically rejects non-compliant senders at the gateway.' },
          { title: 'Tamper & Hardware-Strip Resilience', desc: 'Content-level physics holds veto power—even if hardware TEE signatures are stripped across borders, data remains self-verifiable.' },
          { title: '<1 KB Proof for AI Face Swapping', desc: 'Mathematically proves AI-swapped faces/plates belong to no real person—661× to 3,968× faster than full-image ZKP.' },
        ],
        metrics: [
          { label: 'Transcode Survival', value: '100%' },
          { label: 'AI Swap Proof Size', value: '928 B' },
          { label: 'Speedup vs. Full ZKP', value: '661×+' },
          { label: 'Zero-Leakage Audit', value: 'Pass' },
        ],
      },
    ],
  },

  benchmarks: {
    eyebrow: '04 / Quantifiable ROI & Security',
    title: 'Measured in real codecs & red-team tests',
    subtitle:
      'All metrics are verified on real H.264/H.265/AV1 streams, depth sensors, and adaptive white-box attack benchmarks.',
    badge: 'BENCHMARK',
    methodNote:
      '* Measured on commodity CPUs across real H.264/H.265/AV1 streams, Kinect/TUM RGB-D, DINOv2/CLIP, and controlled shortcut-free causal benchmarks (P5); see the 2027 Whitepaper for full methodological bounds.',
    tabs: [
      {
        id: 'transcode',
        label: 'Compliance Survival (Transcoding)',
        subtitle: 'Whether third parties can still verify redaction after H.264 / H.265 / AV1 re-encoding',
        footnote: 'Executive Takeaway: Standard cryptographic signing (C2PA) drops to 0% after transcoding; Our stack maintains 98%–100% survival for uninterrupted global data pipelines.',
        items: [
          { name: 'Legacy Media Signing (C2PA after transcoding)', value: 0, display: '0.0%', highlight: false },
          { name: 'Our Stack · Lightweight Blind Audit (Full)', value: 98.33, display: '98.33%', highlight: true },
          { name: 'Our Stack · Enterprise Protocol Gate (BCH)', value: 100, display: '100.0%', highlight: true },
          { name: 'Our Stack · AI Face-Swap ZKP (H.264 CRF 20→26)', value: 100, display: '100.0%', highlight: true },
        ],
      },
      {
        id: 'reid',
        label: 'Anti-Reconstruction Safety (Lower = Safer)',
        subtitle: 'Probability an attacker recovers real identity after retraining on cloud features (random guess ≈ 12.5%)',
        footnote: 'Executive Takeaway: Raw uploads or naive post-hoc redaction leave 58%–86% recovery risk; Our stack suppresses identity recovery down to random-guess levels.',
        items: [
          { name: 'Naive Post-Hoc Redaction (Broken under retraining)', value: 85.75, display: '85.8% Risk', highlight: false },
          { name: 'Raw Features Uploaded to Cloud', value: 64.5, display: '64.5% Risk', highlight: false },
          { name: 'Our Stack · Mainstream ViT / CLIP Protection', value: 20.6, display: '20.6% Protected', highlight: true },
          { name: 'Our Stack · Next-Gen Mamba / ConvNeXt', value: 10.5, display: '10.5% Floor', highlight: true },
        ],
      },
      {
        id: 'dpb',
        label: 'Codec Cross-Frame Leak (Lower = Better)',
        subtitle: 'Percentage of subsequent video frames leaking clear faces when a single frame is missed',
        footnote: 'Executive Takeaway: Without codec-level gating, one missed frame contaminates entire clips. Our gate drops leakage to 0.0% across all three codecs while running 6.89× faster.',
        items: [
          { name: 'H.264 Unprotected Baseline (49 frames polluted)', value: 100, display: '100.0% Leak', highlight: false },
          { name: 'AV1 Unprotected Baseline', value: 34.69, display: '34.7% Leak', highlight: false },
          { name: 'H.265 Unprotected Baseline', value: 32.65, display: '32.7% Leak', highlight: false },
          { name: 'With Our Codec Gate (H.264 / H.265 / AV1)', value: 2, display: '0.0% Eliminated', highlight: true },
        ],
      },
      {
        id: 'overhead',
        label: 'Bandwidth & Compute Savings (Smaller = Cheaper)',
        subtitle: 'Network payload overhead per compliance verification across fleet-scale deployments',
        footnote: 'Executive Takeaway: Removing mask coordinates saves 94.3% bandwidth on edge-cloud inference, while AI face-swap proofs fit under 1 KB—directly lowering cloud egress bills.',
        items: [
          { name: 'Legacy Coordinate-Carrying Audit Packet (100%)', value: 100, display: '4,568 Bytes', highlight: false },
          { name: 'Our Stack · 0-Slot Cloud Audit (-94.3%)', value: 5.7, display: '260 B · 0.0094 ms', highlight: true },
          { name: 'Our Stack · Delta Video Integrity (-75.3%)', value: 3.5, display: '159 B · 2.0 ms', highlight: true },
          { name: 'Our Stack · AI Face-Swap ZKP Core Proof', value: 20.3, display: '928 B (< 1 KB)', highlight: true },
        ],
      },
    ],
  },

  patents: {
    eyebrow: '07 / Intellectual Property Moat',
    title: 'Core invention patent portfolio',
    subtitle:
      'Systematically engineered proprietary IP forming a full-stack compliance moat. Business value is shown by default; expand any row for technical specifications and empirical results.',
    filters: [
      { id: 'all', label: 'All Core IP' },
      { id: 'layer-edge', label: 'Device & Codec' },
      { id: 'layer-split', label: 'Edge-Cloud AI' },
      { id: 'layer-blind', label: 'Cross-Border & ZKP' },
    ],
    headers: { code: 'Ref / Status', stage: 'Stage', value: 'Business Problem Solved', action: 'Tech Specs' },
    statusLabel: 'Patent Pending (Filed Dec 2026)',
    expand: 'Tech Details',
    collapse: 'Hide Details',
    officialTitleLabel: 'Patent-Pending Title',
    claimsBadge: 'Patent Pending · CNIPA Filed (Dec 2026)',
    mechLabel: 'Technical Review · Core Mechanism',
    metricsLabel: 'Verified Lab Benchmarks',
    inquireCta: 'Inquire Licensing',
    list: [
      {
        code: 'CN2026120653554', shortId: 'P0 · Anchor', layer: 'layer-edge', layerLabel: 'Device Capture',
        execTitle: 'Zero-Delay Control & High-Speed Motion Protection',
        execSummary: 'Keeps robot/vehicle real-time obstacle avoidance uninterrupted while preventing fast-motion redaction misses.',
        title: 'Embodied-AI Sensor Outbound Footprint Verification Method & Device',
        mechanisms: [
          'Dual-domain physical bypass isolates real-time control loops from outbound compliance gating.',
          'Scale-linked three-ring verification overcomes detector premature decay across logged and black-box modes.',
          'Frustum zone tracking + asymmetric leading-edge expansion cuts motion leakage from 43.42% to 22.37%.',
        ],
        metrics: [
          { k: 'H.264/H.265 Pass/Block', v: '60/60 (100%)' },
          { k: 'Motion Leakage Reduction', v: '43.42% → 22.37%' },
          { k: 'Decode-Free Conservatism', v: '120/120 (100%)' },
          { k: '3D Human vs. Wall Separation', v: '100%' },
        ],
      },
      {
        code: 'CN202612065354X', shortId: 'P1', layer: 'layer-split', layerLabel: 'Edge-Cloud AI',
        execTitle: 'Anti-Reconstruction Engine for Mainstream ViT Models',
        execSummary: 'Retains spatial interaction accuracy in cloud inference while preventing attackers from reconstructing user faces.',
        title: 'Split-Inference Sparse Key-Value Decoupling Method, Connector & System',
        mechanisms: [
          'Freezes ViT backbone; retains geometric keys K while nulling sensitive texture values V on ≤15% tokens.',
          'Compact <2 MB (~1.18 MB FP16) sketch library synthesizes oblique erasure operators with hot policy switching.',
          'Zero-original four-bound gateway validates slot compliance, residual privacy, manifold, and task utility.',
        ],
        metrics: [
          { k: 'CLIP Spatial Interaction', v: '0.756 (beats Raw 0.619)' },
          { k: 'White-Box Retrain Re-ID', v: '0.206 (PostHoc 0.581)' },
          { k: 'Edge Overhead (DINOv2 · P1)', v: '+2.99%' },
          { k: 'Sketch Library Size', v: '~1.18 MB' },
        ],
      },
      {
        code: 'CN2026120653535', shortId: 'P2', layer: 'layer-blind', layerLabel: 'Blind Audit',
        execTitle: 'Transcode-Resilient Zero-Original Redaction Proof',
        execSummary: 'Allows overseas clouds to verify redaction and background integrity after compression without seeing raw images.',
        title: 'Redactable Visual Commitment & Blind Verification Method, System & Gateway',
        mechanisms: [
          '32×32 Morton macroblocks + 1-bit Wyner-Ziv phase shift; builds Merkle tree first, then zeroes sensitive phases.',
          'Dual-channel blind verification validates background integrity and contrast-invariant redaction sufficiency.',
          'Native I/P/B frame support, GOP hash chain, and Delta-Merkle reducing P-frame overhead to 158.9 B (-75.3%).',
        ],
        metrics: [
          { k: 'H.264↔H.265 Transcoding', v: 'V1 100% / Full 98.33%' },
          { k: 'Cross-Frame Probe AUC', v: '0.9105 → 0.5000' },
          { k: 'Delta-Merkle Compression', v: '158.9 B (-75.3%)' },
          { k: 'Sign / Verify Latency', v: '3.1 / 2.0 ms' },
        ],
      },
      {
        code: 'CN2026120653465', shortId: 'P3', layer: 'layer-blind', layerLabel: 'Protocol Gate',
        execTitle: 'Universal Side-Channel Blocking & Multi-Hop Audit Gate',
        execSummary: 'Unifies black-box, mosaic, and blur verification while blocking hidden metadata leaks across multi-hop transfers.',
        title: 'Lossy-Resilient Visual Integrity Side-Channel Blocking Method, Gateway & System',
        mechanisms: [
          'Unifies BCH syndrome, RS fuzzy extractor helper data, and DCT-LSH error-correction backends.',
          'Sender scrubbing + receiver reverse compliance audit rejects any unzeroed sensitive slot immediately.',
          'Decouples hardware TEE from content physics—content blind audit holds veto and self-verifies if TEE is stripped.',
        ],
        metrics: [
          { k: 'H.264/H.265/AV1 Survival', v: 'BCH 100% (C2PA 0%)' },
          { k: 'Post-Scrub Identity AUC', v: '0.98+ → 0.5000' },
          { k: '3-Hop TEE-Strip Survival', v: '100% · 6/6 Attacks Blocked' },
          { k: 'CPU Sign / Verify Time', v: '4.06 / 4.90 ms' },
        ],
      },
      {
        code: 'CN2026120653501', shortId: 'P4', layer: 'layer-edge', layerLabel: 'Codec & Chips',
        execTitle: 'Codec-Level Cross-Frame Face Ghosting Blocker',
        execSummary: 'Runs inside H.264/H.265/AV1 streams without full decoding—6.89× faster and 0.0% cross-frame leakage.',
        title: 'Compressed-Domain Cross-Frame Privacy Pollution Blocking & Multimodal Gate',
        mechanisms: [
          'Zero-copy entropy parsing skips IDCT and loop filtering to read prediction modes, MVs, and QP directly.',
          'DPB pollution propagation graph traces forward L0 and backward B-frame L1 references to trigger intra refresh.',
          'Hardware RGB-D SVD plane fitting separates 3D humans from flat posters/screens at 100% accuracy.',
        ],
        metrics: [
          { k: 'Codec Cross-Frame Leak', v: 'Up to 100% → 0.0%' },
          { k: 'Decode-Free Speedup', v: '6.89× (H.264) / 5.98×' },
          { k: 'Bitrate Overhead', v: '+1.27% ～ +4.26%' },
          { k: 'Benign False-Block Rate', v: '0.0% (2,226 blocks)' },
        ],
      },
      {
        code: 'CN2026120653499', shortId: 'P5', layer: 'layer-split', layerLabel: 'Next-Gen Cloud',
        execTitle: 'Next-Gen Models (Mamba/ConvNeXt) & 94% Bandwidth-Saving Gateway',
        execSummary: 'Eliminates mask coordinate uploads completely; audits each cloud sample in 0.0094 ms.',
        title: 'Cross-Architecture Split-Inference Routing-Texture Decoupling & Audit Gateway',
        mechanisms: [
          'Decouples selective-scan routing in 2D-SSM/Mamba and spatial gating in ConvNeXt from sensitive textures.',
          'Lightweight LoRA (<1% params) further suppresses white-box retrained Re-ID down to 0.1050.',
          '0-byte-slot, 0-coordinate cloud audit gateway executes four-bound deterministic checks in 0.0094 ms.',
        ],
        metrics: [
          { k: '2D-SSM / ConvNeXt Utility', v: '100.0% (Drop 50%)' },
          { k: 'LoRA White-Box Re-ID', v: '0.1050 (PostHoc 0.625)' },
          { k: 'Cloud Audit Latency', v: '0.0094 ms / sample' },
          { k: 'Payload & Savings / Overhead', v: '260 B (-94.31%) · +1.29% Mamba' },
        ],
      },
      {
        code: 'CN2026120653484', shortId: 'P6', layer: 'layer-blind', layerLabel: 'AI Face-Swap',
        execTitle: '<1 KB Zero-Knowledge Proof for Crisp AI Face & Plate Swapping',
        execSummary: 'Mathematically proves AI-swapped faces are fully anonymized after video compression—without showing raw frames.',
        title: 'Generative Visual Anonymization Zero-Original Blind Verification Method & Gateway',
        mechanisms: [
          'Generalized Rayleigh orthogonal projection maps faces to compact integer spheres resilient to JPEG/H.264.',
          'Pedersen commitment + 32D Bulletproofs IPA proves identity repulsion in just 928 B (<1 KB).',
          'Cauchy-Schwarz drift interlock blocks proof-payload substitution while verifying background integrity.',
        ],
        metrics: [
          { k: 'Core Proof + Signature', v: '928 B (< 1 KB)' },
          { k: 'H.264 CRF 20→26 Survival', v: '100% (0 false rejects)' },
          { k: 'Speedup vs. Full ZKP', v: '661× – 3,968×' },
          { k: 'Red-Team Zero-Leak AUC', v: '0.4788 – 0.4849' },
        ],
      },
    ],
  },

  solutions: {
    eyebrow: '06 / Deployment & Integration',
    title: 'How your industry deploys our stack',
    subtitle:
      'Drop-in SDKs, standalone audit gateways, codec IP cores, or patent-pool licensing—engineered to fit existing production lines.',
    patentComboPrefix: 'Patent-Pending',
    cta: 'Request Proposal',
    list: [
      {
        id: 'autonomous', badge: 'Autonomous Vehicles & Mobility',
        title: 'Compliant fleet data export & crisp AI face-swap training',
        desc: 'Meet regional automotive data regulations and global audit rules. Verify redacted footage after any transcoding without originals, and unblock crisp AI face/plate swapping for perception training.',
        patents: ['P2', 'P3', 'P6'],
        deliverables: [
          'In-vehicle lightweight compliance signing SDK',
          'Zero-original third-party audit gateway',
          '<1 KB cryptographic verification suite for AI face/plate swaps',
        ],
        outcomes: [
          { metric: '100%', label: 'Transcode audit survival' },
          { metric: '< 1 KB', label: 'AI swap proof overhead' },
          { metric: '0%', label: 'False rejects on swaps' },
        ],
      },
      {
        id: 'embodied', badge: 'Embodied AI & Humanoid Robotics',
        title: 'Safe home & commercial deployment with zero control lag',
        desc: 'Bring robots into homes, hospitals, and factories with verifiable privacy guarantees. Physical control bypass keeps obstacle avoidance instant while cloud VLA models never see raw identities.',
        patents: ['P0', 'P1', 'P5'],
        deliverables: [
          'Edge physical-bypass SDK (isolated real-time control)',
          'High-speed motion & 3D depth anti-spoofing module',
          'Anti-inversion inference plugin for VLA / ViT / Mamba',
        ],
        outcomes: [
          { metric: '0 ms', label: 'Added control latency' },
          { metric: '+1.29%', label: 'Minimal edge compute' },
          { metric: '100%', label: '3D human vs. poster' },
        ],
      },
      {
        id: 'cloud-ai', badge: 'Cloud & Multimodal AI Platforms',
        title: 'Million-QPS blind cloud auditing with 94% less traffic',
        desc: 'Audit incoming terminal features in microseconds without touching raw imagery. Hot-switch regional compliance policies with zero model retraining and slash network egress costs.',
        patents: ['P1', 'P3', 'P5'],
        deliverables: [
          '0-slot high-concurrency cloud compliance gateway',
          '<2 MB multi-jurisdiction hot-switchable policy engine',
          'Multi-hop cross-organization verification gate',
        ],
        outcomes: [
          { metric: '94.3%', label: 'Bandwidth cost saved' },
          { metric: '0.0094 ms', label: 'Per-sample cloud audit' },
          { metric: 'Zero', label: 'Model retraining needed' },
        ],
      },
      {
        id: 'silicon', badge: 'Video SoCs & Edge Hardware',
        title: 'Stop codec cross-frame leaks at the silicon layer',
        desc: 'Built for automotive ISPs/VPUs, security SoCs, and edge boxes. Intercept reference-frame face ghosting directly in compressed bitstreams—replacing power-hungry full decoding.',
        patents: ['P4', 'P2', 'P3'],
        deliverables: [
          'H.264 / H.265 / AV1 compressed-domain gating IP & C++ lib',
          'Decode-free verification for black-box, mosaic, and blur',
          'Tamper-evident delta video integrity module',
        ],
        outcomes: [
          { metric: '6.89×', label: 'Faster than decode audit' },
          { metric: '0.0%', label: 'Codec cross-frame leak' },
          { metric: '+1.27%', label: 'Minimal bitrate impact' },
        ],
      },
    ],
  },

  contact: {
    eyebrow: '08 / 15-Min Free Stream Audit & PoC',
    titleLine1: 'Book a 15-minute',
    titleLine2: 'free stream audit',
    subtitle:
      'Whether verifying readiness for EU AI Act / New PLD (2024/2853) / Machinery Regulation (2023/1230), China’s AI Law (Draft), or U.S. BIPA—start with zero-invasion sidecar diagnostics on your own test clip without touching core VLA or perception models.',
    channelModeLabel: 'Fast Onboarding',
    channelModeValue: 'Sidecar Docker / Bitstream SDK · Ready in 1 Day',
    emailLabel: 'Direct Founder Email',
    locationLabel: 'Jurisdiction Scope',
    copyTitle: 'Copy email',
    fields: {
      name: 'Your Name *', namePh: 'Full name',
      org: 'Company / Organization *', orgPh: 'OEM / Robotics / Cloud / Investor',
      email: 'Work Email *', emailPh: 'name@company.com',
      type: 'Inquiry Topic',
      message: 'Project Context (Optional)', messagePh: 'Briefly describe your fleet, robotics, or cloud compliance scenario...',
    },
    inquiryTypes: [
      '15-Min Free Stream Audit (Zero Raw Data Upload)',
      '2–4 Week Standard PoC Under NDA (Docker Gateway / Bitstream SDK)',
      'Core Patent-Pending IP Licensing & SoC Co-Design',
      'Bespoke Architecture & Phase-2 Split Inference',
    ],
    submit: 'Book 15-Min Free Audit',
    submitting: 'Sending receipt...',
    success: {
      tag: 'RECEIVED',
      title: 'Your briefing request has been received',
      body1: 'Thank you,',
      body3: 'Our team will reach out within 1 business day via',
      reset: 'Submit Another Request',
    },
    fallback: {
      tag: 'CONNECTION INTERRUPTED',
      title: 'Unable to reach the submission gateway',
      body: 'Please check your network and retry, or copy your request below so nothing is lost.',
      retry: 'Retry Submission',
      back: 'Edit Form',
    },
  },

  footer: {
    tagline: 'Non-invasive, transcode-resilient visual privacy and cryptographic forensic verification for Physical AI—0 ms control overhead, zero TEE lock-in.',
    bottomRight: 'TESSEAL · PATENT-PENDING FORENSIC TRUST ARCHITECTURE',
    copyright: '© 2027 TESSEAL. ALL RIGHTS RESERVED.',
  },
};
