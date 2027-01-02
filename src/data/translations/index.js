import { en } from './en';
import { zh } from './zh';
import { fr } from './fr';
import { es } from './es';
import { ru } from './ru';
import { ar } from './ar';
import { resourcesPack } from './resourcesPack';
import { stageFocusPack } from './stageFocusPack';
import { contactChannelsPack } from './contactChannels';
import { strategyPack } from './strategyPack';

export const UN_LANGUAGES = [
  { code: 'en', short: 'EN', nativeName: 'English' },
  { code: 'zh', short: '中文', nativeName: '简体中文' },
  { code: 'fr', short: 'FR', nativeName: 'Français' },
  { code: 'es', short: 'ES', nativeName: 'Español' },
  { code: 'ru', short: 'RU', nativeName: 'Русский' },
  { code: 'ar', short: 'AR', nativeName: 'العربية' },
];

const buildPack = (pack, code) => {
  const focus = stageFocusPack[code] || stageFocusPack.en;
  const strategy = strategyPack[code] || strategyPack.en;
  const stages = focus.selector.stages || stageFocusPack.en.selector.stages;
  const decisionCards = focus.selector.decisionCards || stageFocusPack.en.selector.decisionCards;

  const enhancedLayers = pack.architecture.layers.map((layer) => ({
    ...layer,
    regulatoryTags: strategy.layerTags[layer.id] || [],
  }));

  const enhancedSolutions = {
    ...pack.solutions,
    ...(strategy.solutionsOverride || {}),
  };

  const navByHref = Object.fromEntries(pack.nav.map((item) => [item.href, item]));
  const orderedNav = [
    { label: focus.navLabel, href: '#stages' },
    { label: resourcesPack[code].navLabel, href: '#resources' },
    navByHref['#simulator'],
    navByHref['#benchmarks'],
    navByHref['#architecture'],
    navByHref['#solutions'],
    navByHref['#patents'],
  ].filter(Boolean);

  return {
    ...pack,
    nav: orderedNav,
    hero: {
      ...pack.hero,
      eyebrow: focus.heroEyebrow,
      headlineLine1: focus.heroLine1,
      headlineLine2: focus.heroLine2,
      subheadline: focus.heroSub,
      ctaPrimary: focus.heroCtaPrimary,
      ctaSecondary: focus.heroCtaSecondary,
      metrics: focus.heroMetrics,
      trustBar: focus.trustBar,
    },
    stageSelector: {
      ...focus.selector,
      decisionCards,
      stages,
    },
    architecture: {
      ...pack.architecture,
      regulatoryAlignmentLabel: strategy.regulatoryAlignmentLabel,
      layers: enhancedLayers,
    },
    benchmarks: {
      ...pack.benchmarks,
      comparisonMatrix: strategy.comparisonMatrix,
    },
    solutions: enhancedSolutions,
    resources: resourcesPack[code],
    contactChannels: contactChannelsPack[code] || contactChannelsPack.en,
  };
};

export const translations = {
  en: buildPack(en, 'en'),
  zh: buildPack(zh, 'zh'),
  fr: buildPack(fr, 'fr'),
  es: buildPack(es, 'es'),
  ru: buildPack(ru, 'ru'),
  ar: buildPack(ar, 'ar'),
};
