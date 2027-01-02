import { en } from './en';

export const es = {
  ...en,
  metaTitle: 'Tesseal — Capa Verificable de Privacidad y Forense para IA Física',
  brandDisplay: 'Tesseal',
  brandSub: 'Confianza Forense IA',
  location: 'Multijurisdicción · UE / EE. UU. / APAC',
  nav: [
    { label: 'Valor', href: '#manifesto' },
    { label: 'Comparativa', href: '#simulator' },
    { label: 'Resultados', href: '#benchmarks' },
    { label: 'Defensa', href: '#architecture' },
    { label: 'Sectores', href: '#solutions' },
    { label: 'Patentes', href: '#patents' },
  ],
  patentsBadge: 'PATENTES',
  bookDemo: 'Auditoría 15 min',

  hero: {
    eyebrow: 'INFRAESTRUCTURA DE CUMPLIMIENTO VISUAL DE NUEVA GENERACIÓN',
    headlineLine1: 'Cada fotograma saliente,',
    headlineLine2: 'conforme, verificable y privado.',
    subheadline:
      'Diseñado para flotas autónomas, robótica encarnada y nubes de IA multimodal. Transfiera datos visuales entre fronteras y hacia la nube con total cumplimiento, sin frenar el control en tiempo real ni perder precisión de IA.',
    ctaPrimary: 'Agendar demostración ejecutiva',
    ctaSecondary: 'Comparar en 30 segundos',
    scrollCue: 'Explorar valor de negocio',
    metrics: [
      { value: '0 ms', unit: 'Latencia', label: 'Sin impacto en evasión de obstáculos' },
      { value: '100%', unit: 'Verificable', label: 'Sobrevive a la transcodificación global' },
      { value: '94%', unit: 'Menos tráfico', label: 'Ahorro masivo de ancho de banda' },
      { value: '100%', unit: 'Autoverificable', label: 'Cumplimiento auditable sin originales' },
    ],
  },

  manifesto: {
    eyebrow: '01 / Valor Estratégico',
    sublabel: '¿Por qué ahora?',
    statement:
      'Lo que determina si los vehículos autónomos y los robots pueden escalar globalmente ya no es solo la inteligencia del modelo, sino si los datos visuales pueden fluir de forma conforme, verificable y rentable. Convertimos la privacidad en un estándar auditable.',
    axioms: [
      { num: '01', title: 'Cero retraso: seguridad primero', body: 'La conducción y la robótica no toleran demoras. Nuestra ruta física de bypass aísla totalmente el control en tiempo real de las compuertas de cumplimiento.' },
      { num: '02', title: 'Auditoría ciega sin originales', body: 'Una vez que el vídeo cruza fronteras, los auditores no ven rostros originales. Nuestras pruebas ligeras verifican el cumplimiento en milisegundos tras la compresión.' },
      { num: '03', title: 'Menor coste, máxima precisión IA', body: 'Mantenga la comprensión espacial completa reduciendo el ancho de banda en un 94%. Compatible con difuminado tradicional y sustitución facial nítida por IA.' },
    ],
  },

  simulator: {
    ...en.simulator,
    eyebrow: '03 / Comparativa de Riesgo y Valor',
    title: 'Por qué el ocultamiento tradicional falla en operación real',
    subtitle: 'Alterne entre tres escenarios clave y deslice el divisor central para comparar las soluciones tradicionales frente a la protección determinista.',
    patentPrefix: 'Patente en trámite',
    dragHint: 'DESLIZAR PARA COMPARAR',
    legacyTag: 'Riesgos tradicionales',
    verifiedTag: 'Tesseal Verificado',
    scenarios: [
      {
        id: 'compliance', code: 'CASO 01', name: 'Transcodificación y Auditoría Global', patents: 'P2 · P3 · P6',
        leftLabel: 'Firmas tradicionales / Auditoría de borrosidad',
        leftMetrics: [
          { k: 'Verificación tras transcodificar', v: '0% (Falla al instante)' },
          { k: 'Auditoría de cambio facial IA', v: '100% falsos rechazos' },
          { k: 'Fuga oculta en metadatos', v: 'Riesgo crítico' },
        ],
        rightLabel: 'Verificación Ciega',
        rightMetrics: [
          { k: 'Verificación tras transcodificar', v: '100% supervivencia' },
          { k: 'Auditoría de cambio facial IA', v: '100% aprobación precisa' },
          { k: 'Tamaño de prueba y cero fugas', v: '< 1 KB · Cero fugas' },
        ],
      },
      {
        id: 'ai-cloud', code: 'CASO 02', name: 'IA Edge-Cloud y Coste de Red', patents: 'P1 · P5',
        leftLabel: 'Rasgos crudos / Cuadro negro',
        leftMetrics: [
          { k: 'Riesgo de reconstrucción facial', v: '58% – 86% expuesto' },
          { k: 'Precisión IA con cuadro negro', v: 'Cae al 50%' },
          { k: 'Paquete tradicional', v: '4.568 bytes' },
        ],
        rightLabel: 'Protección Latente',
        rightMetrics: [
          { k: 'Riesgo de reconstrucción facial', v: 'Nivel aleatorio' },
          { k: 'Precisión de IA en la nube', v: '100% conservada' },
          { k: 'Paquete 0-slot (-94,3% tráfico)', v: '260 B · 0,0094 ms' },
        ],
      },
      {
        id: 'edge-video', code: 'CASO 03', name: 'Captura y Códecs de Vídeo', patents: 'P0 · P4',
        leftLabel: 'Máscara frontal + Decodificación total',
        leftMetrics: [
          { k: 'Fuga entre fotogramas por 1 fallo', v: 'Hasta 100%' },
          { k: 'Fuga en movimiento rápido', v: '43,42%' },
          { k: 'Consumo de decodificación total', v: 'Alto coste / Latencia' },
        ],
        rightLabel: 'Compuerta Códec',
        rightMetrics: [
          { k: 'Fuga entre fotogramas', v: '0,0% eliminada' },
          { k: 'Retraso añadido al control', v: '0 ms (Aislado)' },
          { k: 'Aceleración sin decodificar', v: '6,89× más rápido' },
        ],
      },
    ],
    challenges: [
      { id: 'c1', tag: 'Desafío 01 · Cumplimiento Transfronterizo', title: 'La transcodificación rompe las pruebas y frena la exportación', breakthrough: 'Incluso tras recomprimir en H.264, H.265 o AV1, terceros verifican la privacidad y la integridad sin ver los originales.', stat: 'Tradicional 0% → 100%' },
      { id: 'c2', tag: 'Desafío 02 · Precisión vs Privacidad', title: 'El ocultamiento ciega la IA; los rasgos crudos exponen rostros', breakthrough: 'Separamos geometría espacial e identidad en el borde: precisión IA intacta y 94,3% menos tráfico.', stat: 'Precisión IA intacta · 94,3% ahorro' },
      { id: 'c3', tag: 'Desafío 03 · Fugas de Códec e IA Generativa', title: 'Los códecs filtran rostros fantasma y rechazan el cambio facial IA', breakthrough: 'Bloquea fugas de referencia (0,0%) y prueba el anonimato por IA generativa con menos de 1 KB.', stat: '0,0% fuga códec · 100% paso cambio facial' },
    ],
  },

  architecture: {
    ...en.architecture,
    eyebrow: '05 / Tres Líneas de Defensa',
    headlineLine1: 'De la captura en el vehículo a la entrega global.',
    headlineLine2: 'Tres líneas de defensa integradas.',
    coreCapPrefix: 'Arquitectura en trámite de patente (Patent Pending)',
  },

  benchmarks: {
    ...en.benchmarks,
    eyebrow: '04 / ROI y Seguridad Cuantificados',
    title: 'Resultados medidos en flujos reales',
    subtitle: 'Datos verificados en códecs H.264/H.265/AV1 reales, sensores de profundidad y pruebas adversarias.',
    badge: 'RESULTADOS',
  },

  patents: {
    ...en.patents,
    eyebrow: '07 / Cartera de Propiedad Intelectual',
    title: 'Cartera de patentes fundamentales',
    subtitle: 'Propiedad intelectual integral diseñada como foso técnico de cumplimiento. Haga clic en cualquier fila para ver especificaciones técnicas.',
    filters: [
      { id: 'all', label: 'Todas las patentes' },
      { id: 'layer-edge', label: 'Captura y Códecs' },
      { id: 'layer-split', label: 'IA Edge-Cloud' },
      { id: 'layer-blind', label: 'Auditoría y ZKP' },
    ],
    headers: { code: 'ID Patente', stage: 'Etapa', value: 'Problema de negocio resuelto', action: 'Detalles' },
    expand: 'Ver técnica',
    collapse: 'Ocultar',
    officialTitleLabel: 'Título oficial de la patente',
    inquireCta: 'Consultar licencia',
  },

  solutions: {
    ...en.solutions,
    eyebrow: '06 / Despliegue Industrial',
    title: 'Cómo se integra en su industria',
    subtitle: 'SDKs de software, pasarelas de auditoría, núcleos IP de códec o licenciamiento de patentes.',
    patentComboPrefix: 'Patente en trámite',
    cta: 'Solicitar propuesta',
  },

  contact: {
    eyebrow: '08 / Auditoría Gratuita 15 Min y PoC',
    titleLine1: 'Reserve una auditoría',
    titleLine2: 'gratuita de 15 minutos',
    subtitle: 'EU AI Act, nueva Directiva PLD (2024/2853), Reglamento de Máquinas (2023/1230), Ley IA China o BIPA — empiece con un módulo sidecar Docker o SDK sin tocar sus modelos.',
    channelModeLabel: 'Canal',
    channelModeValue: 'Formulario directo (respuesta en 24 h)',
    emailLabel: 'Correo directo del fundador',
    locationLabel: 'Alcance regulatorio',
    copyTitle: 'Copiar correo',
    fields: {
      name: 'Nombre *', namePh: 'Su nombre completo',
      org: 'Empresa / Organización *', orgPh: 'Automotriz / Robótica / Cloud',
      email: 'Correo corporativo *', emailPh: 'nombre@empresa.com',
      type: 'Motivo de consulta',
      message: 'Contexto del proyecto (Opcional)', messagePh: 'Describa brevemente su escenario de datos visuales...',
    },
    inquiryTypes: [
      'Auditoría gratuita de 15 min (sin subir datos brutos)',
      'PoC estándar de 2–4 semanas bajo NDA (Docker / SDK)',
      'Licenciamiento de patentes y codiseño SoC',
      'Arquitectura Fase 2 e integración a medida',
    ],
    submit: 'Reservar auditoría de 15 min',
    submitting: 'Enviando solicitud...',
    success: {
      tag: 'CONFIRMADO',
      title: 'Su solicitud ha sido enviada',
      body1: 'Gracias,',
      body2: 'Su mensaje fue entregado a',
      body3: 'Responderemos en 1 día hábil a',
      reset: 'Enviar otra consulta',
      attach: 'Enviar correo adicional',
    },
    fallback: {
      tag: 'CONEXIÓN INTERRUMPIDA',
      title: 'No se pudo conectar con el servidor',
      body: 'Inténtelo de nuevo o copie su solicitud a continuación.',
      retry: 'Reintentar',
      back: 'Editar',
    },
  },

  footer: {
    tagline: 'Datos multimodales (RGB, profundidad 3D, IMU y rasgos VLA) conformes, verificables y sin fugas para IA encarnada y flotas autónomas.',
    bottomRight: 'TESSEAL · CARTERA DE PATENTES EN TRÁMITE',
    copyright: '© 2027 TESSEAL. TODOS LOS DERECHOS RESERVADOS.',
  },
};
