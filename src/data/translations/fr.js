import { en } from './en';

export const fr = {
  ...en,
  metaTitle: 'Tesseal — Couche de Confiance et Preuves Forensiques pour l’IA Physique',
  brandDisplay: 'Tesseal',
  brandSub: 'Confiance Forensique IA',
  location: 'Multi-juridictions · UE / US / APAC',
  nav: [
    { label: 'Valeur', href: '#manifesto' },
    { label: 'Comparatif', href: '#simulator' },
    { label: 'Résultats', href: '#benchmarks' },
    { label: 'Défense', href: '#architecture' },
    { label: 'Secteurs', href: '#solutions' },
    { label: 'Brevets', href: '#patents' },
  ],
  patentsBadge: 'BREVETS',
  bookDemo: 'Audit 15 min',

  hero: {
    eyebrow: 'INFRASTRUCTURE DE CONFORMITÉ VISUELLE NOUVELLE GÉNÉRATION',
    headlineLine1: 'Chaque image sortante,',
    headlineLine2: 'conforme, vérifiable, privée.',
    subheadline:
      'Conçu pour les flottes autonomes, la robotique incarnée et les clouds IA multimodaux. Transférez vos données visuelles à l’international et vers le cloud en toute conformité, sans ralentir le contrôle temps réel ni réduire la précision IA.',
    ctaPrimary: 'Planifier une démonstration',
    ctaSecondary: 'Comparer en 30 secondes',
    scrollCue: 'Découvrir la valeur métier',
    metrics: [
      { value: '0 ms', unit: 'Latence', label: 'Aucun impact sur l’évitement d’obstacles' },
      { value: '100%', unit: 'Vérifiable', label: 'Résiste au transcodage vidéo transfrontalier' },
      { value: '94%', unit: 'Moins de flux', label: 'Économie massive de bande passante cloud' },
      { value: '100%', unit: 'Auto-vérifiable', label: 'Conformité auditable sans vidéos originales' },
    ],
  },

  manifesto: {
    eyebrow: '01 / Valeur Fondamentale',
    sublabel: 'Pourquoi maintenant ?',
    statement:
      'La capacité des véhicules autonomes et des robots à se déployer mondialement ne dépend plus seulement de l’intelligence des modèles, mais de la circulation conforme, vérifiable et économique des données visuelles. Nous transformons l’anonymisation en un standard auditable.',
    axioms: [
      { num: '01', title: 'Zéro latence : la sécurité avant tout', body: 'La conduite et la robotique ne tolèrent aucune latence. Notre voie matérielle dédiée isole totalement le contrôle temps réel du filtrage de confidentialité.' },
      { num: '02', title: 'Audit à l’aveugle sans originaux', body: 'Une fois les vidéos transférées hors frontières, les auditeurs ne voient plus les visages d’origine. Nos preuves légères vérifient la conformité en quelques millisecondes après transcodage.' },
      { num: '03', title: 'Coûts réduits, précision IA préservée', body: 'Conservez 100 % de la compréhension spatiale tout en réduisant la bande passante de 94 %. Compatible avec le masquage classique et le remplacement facial par IA.' },
    ],
  },

  simulator: {
    ...en.simulator,
    eyebrow: '03 / Comparatif Risques & Valeur',
    title: 'Pourquoi l’anonymisation classique échoue sur le terrain',
    subtitle: 'Basculez entre trois scénarios clés et faites glisser le curseur central pour comparer les limites traditionnelles à la protection déterministe.',
    patentPrefix: 'En instance de brevet',
    dragHint: 'GLISSER POUR COMPARER',
    legacyTag: 'Limites classiques',
    verifiedTag: 'Tesseal Vérifié',
    scenarios: [
      {
        id: 'compliance', code: 'CAS 01', name: 'Transcodage & Audit Transfrontalier', patents: 'P2 · P3 · P6',
        leftLabel: 'Signatures classiques / Audit par flou',
        leftMetrics: [
          { k: 'Survie après transcodage vidéo', v: '0% (Échec immédiat)' },
          { k: 'Audit remplacement facial IA', v: '100% faux rejets' },
          { k: 'Fuite cachée dans les preuves', v: 'Risque critique' },
        ],
        rightLabel: 'Vérification à l’aveugle',
        rightMetrics: [
          { k: 'Survie après transcodage vidéo', v: '100% vérifiable' },
          { k: 'Audit remplacement facial IA', v: '100% validé' },
          { k: 'Volume de preuve & zéro fuite', v: '< 1 Ko · Zéro fuite' },
        ],
      },
      {
        id: 'ai-cloud', code: 'CAS 02', name: 'IA Edge-Cloud & Coûts Réseau', patents: 'P1 · P5',
        leftLabel: 'Caractéristiques brutes / Masquage noir',
        leftMetrics: [
          { k: 'Risque de reconstruction faciale', v: '58% – 86% exposé' },
          { k: 'Précision IA après masquage noir', v: 'Chute à 50%' },
          { k: 'Taille de paquet classique', v: '4 568 octets' },
        ],
        rightLabel: 'Protection Latente',
        rightMetrics: [
          { k: 'Risque de reconstruction faciale', v: 'Niveau aléatoire' },
          { k: 'Précision métier IA cloud', v: '100% préservée' },
          { k: 'Paquet 0-slot (-94,3% flux)', v: '260 o · 0,0094 ms' },
        ],
      },
      {
        id: 'edge-video', code: 'CAS 03', name: 'Capture Véhicule/Robot & Codecs', patents: 'P0 · P4',
        leftLabel: 'Masquage frontal + Décodage complet',
        leftMetrics: [
          { k: 'Fuite inter-trames sur 1 oubli', v: 'Jusqu’à 100%' },
          { k: 'Fuite en mouvement rapide', v: '43,42%' },
          { k: 'Coût de calcul décodage complet', v: 'Élevé / Latence' },
        ],
        rightLabel: 'Porte Codec',
        rightMetrics: [
          { k: 'Fuite inter-trames codec', v: '0,0% éliminée' },
          { k: 'Latence ajoutée au contrôle', v: '0 ms (Isolé)' },
          { k: 'Accélération sans décodage', v: '6,89× plus rapide' },
        ],
      },
    ],
    challenges: [
      { id: 'c1', tag: 'Défi 01 · Conformité Internationale', title: 'Le transcodage détruit les preuves classiques et bloque l’export', breakthrough: 'Même après recompression H.264, H.265 ou AV1, les auditeurs vérifient la conformité sans voir les images d’origine.', stat: 'Classique 0% → 100%' },
      { id: 'c2', tag: 'Défi 02 · Précision vs Confidentialité', title: 'Le masquage aveugle l’IA ; les données brutes exposent les visages', breakthrough: 'Séparation géométrie/identité en périphérie : précision IA intacte, visages détruits localement, -94,3% de bande passante.', stat: 'Précision IA intacte · -94,3% bande passante' },
      { id: 'c3', tag: 'Défi 03 · Fuites Codecs & IA Générative', title: 'Les codecs recopient les visages ; l’échange facial IA est rejeté', breakthrough: 'Bloque les fuites inter-trames (0,0%) et prouve l’anonymisation par IA générative via une preuve ZKP inférieure à 1 Ko.', stat: '0,0% fuite codec · 100% validation IA' },
    ],
  },

  architecture: {
    ...en.architecture,
    eyebrow: '05 / Trois Lignes de Défense',
    headlineLine1: 'De la capture embarquée à l’audit mondial.',
    headlineLine2: 'Trois lignes de défense coordonnées.',
    coreCapPrefix: 'Architecture en instance de brevet (Patent Pending)',
  },

  benchmarks: {
    ...en.benchmarks,
    eyebrow: '04 / ROI & Sécurité Mesurés',
    title: 'Des résultats prouvés sur flux réels',
    subtitle: 'Données issues de flux H.264/H.265/AV1 réels, capteurs de profondeur et tests d’attaques en boîte blanche.',
    badge: 'MESURES',
  },

  patents: {
    ...en.patents,
    eyebrow: '07 / Portefeuille de Propriété Intellectuelle',
    title: 'Portefeuille de brevets fondamentaux',
    subtitle: 'Une propriété intellectuelle systématique formant un rempart complet. Cliquez sur une ligne pour consulter les spécifications techniques.',
    filters: [
      { id: 'all', label: 'Tous les brevets' },
      { id: 'layer-edge', label: 'Capture & Codecs' },
      { id: 'layer-split', label: 'IA Edge-Cloud' },
      { id: 'layer-blind', label: 'Audit & ZKP' },
    ],
    headers: { code: 'Référence', stage: 'Domaine', value: 'Problème métier résolu', action: 'Détails' },
    expand: 'Voir technique',
    collapse: 'Masquer',
    officialTitleLabel: 'Titre officiel du brevet',
    inquireCta: 'Demander une licence',
  },

  solutions: {
    ...en.solutions,
    eyebrow: '06 / Déploiement Industriel',
    title: 'Intégration rapide selon votre secteur',
    subtitle: 'SDK logiciels, passerelles d’audit indépendantes, blocs IP codec ou licences de brevets.',
    patentComboPrefix: 'En instance de brevet',
    cta: 'Demander une offre',
  },

  contact: {
    eyebrow: '08 / Audit Gratuit 15 Min & PoC',
    titleLine1: 'Réservez un audit',
    titleLine2: 'gratuit de 15 minutes',
    subtitle: 'EU AI Act, nouvelle Directive PLD (2024/2853), Règlement Machines (2023/1230), projet de Loi IA chinois ou BIPA — démarrez par un module sidecar Docker ou SDK sans toucher vos modèles.',
    channelModeLabel: 'Canal',
    channelModeValue: 'Formulaire direct (réponse sous 24 h)',
    emailLabel: 'E-mail direct fondateur',
    locationLabel: 'Couverture juridique',
    copyTitle: 'Copier l’adresse',
    fields: {
      name: 'Nom complet *', namePh: 'Votre nom',
      org: 'Entreprise / Organisation *', orgPh: 'Constructeur / Robotique / Cloud',
      email: 'E-mail professionnel *', emailPh: 'nom@entreprise.com',
      type: 'Objet de la demande',
      message: 'Contexte du projet (Optionnel)', messagePh: 'Décrivez brièvement votre besoin en conformité visuelle...',
    },
    inquiryTypes: [
      'Audit gratuit de 15 min (sans transfert d’images brutes)',
      'PoC standard de 2–4 semaines sous NDA (Docker / SDK)',
      'Licence de brevets et co-conception SoC',
      'Architecture Phase 2 et sur-mesure',
    ],
    submit: 'Réserver un audit 15 min',
    submitting: 'Envoi en cours...',
    success: {
      tag: 'CONFIRMÉ',
      title: 'Votre demande a bien été transmise',
      body1: 'Merci,',
      body2: 'Votre message a été envoyé à',
      body3: 'Nous vous répondrons sous 1 jour ouvré à l’adresse',
      reset: 'Nouvelle demande',
      attach: 'Envoyer un e-mail complémentaire',
    },
    fallback: {
      tag: 'CONNEXION INTERROMPUE',
      title: 'Impossible de joindre la passerelle',
      body: 'Veuillez réessayer ou copier votre demande ci-dessous.',
      retry: 'Réessayer',
      back: 'Modifier',
    },
  },

  footer: {
    tagline: 'Des données multimodales (RGB, profondeur 3D, IMU et flux VLA) conformes, vérifiables et sans fuite pour l’IA incarnée et les flottes autonomes.',
    bottomRight: 'TESSEAL · PORTEFEUILLE DE BREVETS EN INSTANCE',
    copyright: '© 2027 TESSEAL. TOUS DROITS RÉSERVÉS.',
  },
};
