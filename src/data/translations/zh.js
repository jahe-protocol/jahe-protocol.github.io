import { en } from './en';
import {
  heroMetrics,
  industryChallenges,
  architectureLayers,
  benchmarkTabs,
  patentsList,
  industrySolutions,
} from '../patentData';

export const zh = {
  ...en,
  metaTitle: 'Tesseal（契鉴）— 物理 AI 可验证视觉隐私与密码学取证底座',
  brandDisplay: 'Tesseal（契鉴）',
  brandSub: '物理 AI 合规取证底座',
  location: '中国',
  nav: [
    { label: '核心价值', href: '#manifesto' },
    { label: '效果对比', href: '#simulator' },
    { label: '商业收益', href: '#benchmarks' },
    { label: '三道防线', href: '#architecture' },
    { label: '行业方案', href: '#solutions' },
    { label: '专利资产', href: '#patents' },
  ],
  patentsBadge: '核心专利',
  bookDemo: '15 分钟免费体检',

  hero: {
    eyebrow: '新一代视觉数据合规与防泄密基础设施',
    headlineLine1: '让每一帧出域画面，',
    headlineLine2: '合规、可验、不泄密。',
    subheadline:
      '专为自动驾驶车企、具身智能机器人与大模型云厂商打造。让您的路测与终端视觉数据安全出境、安心上云训练，同时绝不拖慢设备实时避障，也不损失 AI 模型精度。',
    ctaPrimary: '预约产品演示与商业洽谈',
    ctaSecondary: '30 秒看懂方案差异',
    scrollCue: '向下了解商业价值',
    metrics: heroMetrics,
  },

  manifesto: {
    eyebrow: '01 / 核心价值',
    sublabel: '为什么是现在？',
    statement:
      '今天，决定智能汽车与机器人能否大规模量产和出海的，不只是算法有多聪明，更是数据能否安全、合规、低成本地流动。我们把原本看不见、说不清的“隐私脱敏”，变成了可量化、可审计、可跨国验收的确定性标准。',
    axioms: [
      { num: '01', title: '不卡顿：安全合规与实时运行彻底解耦', body: '机器人避障和智能驾驶不能容忍哪怕几毫秒的卡顿。我们的端侧通道让控制信号直接通行，隐私审查与拦截绝不影响设备正常运行。' },
      { num: '02', title: '可自证：监管与合作方无需原图即可验收', body: '数据跨出企业或国境后，接收方看不到原始敏感画面。我们为每段数据生成防伪凭证，即使经过多次视频转码压缩，依然能 100% 验明合规。' },
      { num: '03', title: '降成本：兼得 AI 精度与极低带宽开销', body: '既不需要因为打码而牺牲大模型的识别精度，也不需要为隐私验证额外采购昂贵服务器。端云协同带宽直省 94%，支持传统打码与 AI 清晰换脸。' },
    ],
  },

  simulator: {
    eyebrow: '03 / 效果与风险对比',
    title: '为什么传统脱敏防不住真实业务风险？',
    subtitle: '切换下方三大高频业务场景并拖动中央滑块，直观对比传统做法与契鉴体系在合规、精度与成本上的本质差距。',
    patentPrefix: '专利申请中',
    dragHint: '左右拖动对比',
    legacyTag: '传统方案痛点',
    verifiedTag: '契鉴确定性防护',
    scenarios: [
      {
        id: 'compliance', code: '场景 01', name: '视频压缩转码与跨国合规验收', patents: 'P2 · P3 · P6',
        leftLabel: '传统数字签名 / 常规审核',
        leftMetrics: [
          { k: '视频转码后验真存活率', v: '0%（转码即失效）' },
          { k: 'AI 清晰换脸审核结果', v: '100% 误判拦截' },
          { k: '凭证暗藏隐私线索风险', v: '高危（可追踪身份）' },
        ],
        rightLabel: '本体系零原图验真',
        rightMetrics: [
          { k: '视频转码后验真存活率', v: '100% 稳定通过' },
          { k: 'AI 清晰换脸审核结果', v: '100% 准确放行' },
          { k: '凭证体积与零泄露审计', v: '< 1 KB · 零泄露' },
        ],
      },
      {
        id: 'ai-cloud', code: '场景 02', name: '端云大模型协同与带宽成本', patents: 'P1 · P5',
        leftLabel: '直接传特征 / 简单打黑块',
        leftMetrics: [
          { k: '黑客逆向还原人脸风险', v: '高达 58% – 86%' },
          { k: '打黑块后 AI 识别精度', v: '暴跌至 50%' },
          { k: '传统验证报文带宽占用', v: '4,568 字节 / 次' },
        ],
        rightLabel: '本体系隐空间防泄密',
        rightMetrics: [
          { k: '黑客逆向还原人脸风险', v: '压至盲猜水平' },
          { k: '云端大模型业务精度', v: '100% 保持（反超原图）' },
          { k: '极简报文（带宽直省 94%）', v: '260 字节 · 0.0094 ms' },
        ],
      },
      {
        id: 'edge-video', code: '场景 03', name: '车端/机器人采集与编码底层', patents: 'P0 · P4',
        leftLabel: '传统前端打码 + 全解码复检',
        leftMetrics: [
          { k: '单帧漏检导致后续帧泄密', v: '最高 100% 污染' },
          { k: '高速运动打码错位漏出', v: '43.42%' },
          { k: '全解码二次审核算力开销', v: '高功耗 / 易卡顿' },
        ],
        rightLabel: '本体系端侧底层门控',
        rightMetrics: [
          { k: '视频编码跨帧泄密率', v: '0.0% 彻底清零' },
          { k: '实时控制与避障附加延迟', v: '0 ms（物理独立）' },
          { k: '免解码合规审核速度', v: '提速 6.89×' },
        ],
      },
    ],
    challenges: industryChallenges,
  },

  architecture: {
    eyebrow: '05 / 全链路三道防线',
    headlineLine1: '从设备出门到跨国交付',
    headlineLine2: '三道防线 环环相扣',
    coreCapPrefix: '专利申请中架构（Patent Pending）',
    layers: architectureLayers,
  },

  benchmarks: {
    eyebrow: '04 / 可量化商业与安全收益',
    title: '用实测结果说话',
    subtitle: '以下数据全部来自真实视频编码流、深度硬件传感器与红队攻防实测，可直接作为企业技术选型与合规验收参考。',
    badge: '实测对比',
    methodNote:
      '* 以上基准均测自通用 CPU 下的真实 H.264/H.265/AV1 码流、Kinect/TUM RGB-D、DINOv2/CLIP 与受控无捷径因果基准（P5）；完整实验边界详见《2027 技术白皮书》。',
    tabs: benchmarkTabs,
  },

  patents: {
    eyebrow: '07 / 自主核心专利壁垒（7 件 CNIPA 发明专利已递交）',
    title: '7 件 CNIPA 核心发明专利护城河（专利申请中）',
    subtitle: '同日系统化布局 7 件中国发明专利（已递交国知局，Patent Pending），覆盖端侧物理旁路、压缩域 DPB、端云防反演与生成式 ZKP 全栈链路。默认展示商业价值，点击任意条目可供研发与法务团队展开审阅核心机理与实测数据。',
    filters: [
      { id: 'all', label: '全部核心专利' },
      { id: 'layer-edge', label: '设备采集与编码安全' },
      { id: 'layer-split', label: '端云大模型与省流' },
      { id: 'layer-blind', label: '跨境验真与 AI 换脸' },
    ],
    headers: { code: '研发代号 / 状态', stage: '适用业务环节', value: '解决的核心业务问题', action: '技术详情' },
    statusLabel: '专利申请中 (2026年12月递交)',
    expand: '展开技术细节',
    collapse: '收起技术细节',
    officialTitleLabel: '申请中发明名称',
    claimsBadge: '专利申请中 · 国知局已递交（2026-12）',
    mechLabel: '技术团队审阅 · 核心机理',
    metricsLabel: '权威实测指标',
    inquireCta: '咨询该专利许可与合作',
    list: patentsList,
  },

  solutions: {
    eyebrow: '06 / 行业落地与合作模式',
    title: '您所在的行业如何快速落地？',
    subtitle: '无需推翻现有架构，提供软件 SDK、独立审计网关、芯片 IP 核及专利池授权四种灵活合作模式，助力企业快速通过合规审查并降低带宽成本。',
    patentComboPrefix: '申请中专利',
    cta: '获取方案报价',
    list: industrySolutions,
  },

  contact: {
    eyebrow: '08 / 15 分钟免费脱敏体检与 PoC 对接',
    titleLine1: '预约 15 分钟免费脱敏体检',
    titleLine2: '零风险验证合规与取证效果',
    subtitle: '无论您正在应对欧盟新《产品责任指令 (PLD)》与《机械法规》、EU AI Act，还是布局国内《人工智能法（草案）》全生命周期合规与数据入表——无需改动核心模型，支持单模块旁路 Docker 网关或码流 SDK 快速起测。',
    emailLabel: '发起人直连邮箱',
    locationLabel: '研发坐标',
    copyTitle: '复制邮箱',
    fields: {
      name: '您的姓名 *', namePh: '请输入姓名',
      org: '所在公司 / 机构 *', orgPh: '车企 / 机器人 / 云厂商 / 投资机构',
      email: '工作邮箱 *', emailPh: 'name@company.com',
      type: '合作意向',
      message: '业务场景简述（选填）', messagePh: '例如：智驾数据转码验真与 AI 换脸盲审、出海机器人 DPB 防泄密、数据入表确权等...',
    },
    inquiryTypes: [
      '15 分钟免费脱敏体检（本地开源自测 / 公开样本诊断）',
      '2–4 周签 NDA 标准 PoC（旁路 Docker 网关 / 码流 SDK）',
      '核心专利许可与国产/海外 SoC 联合研发',
      '二期端云拆分架构与个性化定制',
    ],
    submit: '预约 15 分钟免费脱敏体检',
    submitting: '正在发送预约回执...',
    success: {
      tag: '已收到预约',
      title: '您的交流预约已登记',
      body1: '感谢',
      body3: '我们将在 1 个工作日内通过您预留的联系方式与您回联：',
      reset: '提交新的预约',
    },
    fallback: {
      tag: '提交受阻',
      title: '当前网络暂时无法连接提交网关',
      body: '请检查网络后点击重试，或先复制下方已整理好的预约信息。',
      retry: '重新提交',
      back: '返回修改',
    },
  },

  footer: {
    tagline: 'Tesseal（契鉴）· 面向物理 AI 与智驾视频的非侵入式隐私保护与抗转码密码学取证底座，支持签署互惠 NDA 与商业主体签约。',
    bottomRight: 'TESSEAL（契鉴）· 7 件 CNIPA 发明专利申请中',
    copyright: '© 2027 TESSEAL（契鉴）. 保留所有权利。',
  },
};
