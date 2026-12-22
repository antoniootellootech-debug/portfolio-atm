/**
 * ÚNICA FUENTE DE VERDAD DEL PORTFOLIO
 * ---------------------------------------------------------------------------
 * Edita este archivo para actualizar textos, proyectos, stack, certificaciones
 * y enlaces sin tocar la arquitectura ni los componentes de interfaz.
 *
 * Todo campo marcado con `// [EDITABLE]` contiene valores iniciales honestos
 * listos para ser sustituidos por tus datos públicos reales.
 */

export type ProjectCategory =
  | 'Software & Web'
  | 'Automatización & IA'
  | 'Seguridad & Sistemas'
  | 'Laboratorio & Ocio';

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: ProjectCategory;
  year: string;
  status: string;
  summary: string;
  tags: string[];
  problem: string;
  decisions: string[];
  verifiable: string[];
  links: {
    repo?: string;
    demo?: string;
    docs?: string;
  };
  architecture: {
    caption: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
}

export interface BentoItem {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  span: 'wide' | 'tall' | 'standard';
  widget: 'compliance' | 'hardening' | 'local-ai' | 'evidence' | 'crypto';
  metrics: { label: string; value: string }[];
}

export interface MethodologyStep {
  id: string;
  index: string;
  phase: string;
  title: string;
  summary: string;
  output: string;
  signal: string;
}

export interface StackLayer {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  description: string;
  status: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  status: string;
  year: string;
}

export const PORTFOLIO = {
  // [EDITABLE]: Identidad pública y metadatos SEO
  identity: {
    initials: 'ATM',
    handle: 'antxon',
    fullName: 'Antonio Tello Molina', // [EDITABLE]
    roleTag: 'Granada · Remoto · Software, Webs, Automatización & Sistemas', // [EDITABLE]
    headlineLines: ['Software, webs y automatización.', 'Hechos para funcionar.'],
    subheadline:
      'Desarrollo webs, embudos de captación y programas internos (clientes, agendas, facturación), monto automatizaciones con n8n e IA y sostengo la base de sistemas y seguridad detrás.',
    manifesto: {
      quote: 'La creatividad requiere el coraje de dejar ir las certezas.',
      author: 'Erich Fromm',
    },
    location: 'Granada, España · CET (UTC+1)', // [EDITABLE]
    buildVersion: 'v2026.12 · static-edge',
    runtimeMode: '0 € / static / local-first',
    email: 'antoniootelloo.tech@gmail.com', // [EDITABLE]
    pgpFingerprint: '', // [EDITABLE]: Opcional (huella pública PGP para correo cifrado). Vacío = oculto.
    pgpPublicKeyUrl: '', // [EDITABLE]: Ej. '/keys/antxon-pgp.asc'
    social: {
      github: 'https://github.com/tu-usuario', // [EDITABLE]
      linkedin: 'https://linkedin.com/in/tu-usuario', // [EDITABLE]
    },
    seo: {
      title: 'Antonio Tello Molina (ATM) — Software, Webs, Automatización & Sistemas',
      description:
        'Antonio Tello Molina: desarrollo de software a medida, webs y embudos, automatizaciones con n8n e IA local, sistemas y ciberseguridad.',
      siteUrl: 'https://antxon.dev', // [EDITABLE]
    },
  },

  // [EDITABLE]: Navegación principal anclada
  nav: [
    { id: 'enfoque', label: 'Enfoque' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'metodo', label: 'Método' },
    { id: 'stack', label: 'Stack' },
    { id: 'trayectoria', label: 'Trayectoria' },
    { id: 'contacto', label: 'Contacto' },
  ],

  // Áreas de valor orientadas a cliente real (la ciberseguridad como ventaja diferencial, no solo el gancho)
  bento: [
    {
      id: 'software',
      index: '01',
      eyebrow: 'Software a Medida',
      title: 'Programas internos hechos para tu operativa',
      description:
        'Gestión de clientes, agendas de recogidas y avisos, facturación conectada y paneles internos. Sin pagar por diez SaaS distintos ni pelearse con hojas de cálculo rotas.',
      span: 'wide',
      widget: 'crypto',
      metrics: [
        { label: 'Casos', value: 'Clientes · Facturación · Paneles' },
        { label: 'Objetivo', value: 'Ahorrar horas reales' },
      ],
    },
    {
      id: 'web-funnels',
      index: '02',
      eyebrow: 'Webs, Landings & Embudos',
      title: 'Presencia rápida pensada para convertir',
      description:
        'Webs corporativas, landing pages y embudos de captación con formularios conectados, buen rendimiento y despliegue ligero (hasta coste 0 € de hosting en sitios estáticos).',
      span: 'tall',
      widget: 'evidence',
      metrics: [
        { label: 'Entrega', value: 'Web · Landing · Embudo' },
        { label: 'Hosting', value: 'Edge rápido y barato' },
      ],
    },
    {
      id: 'automation',
      index: '03',
      eyebrow: 'Automatización & n8n',
      title: 'Quitar tareas repetitivas del día a día',
      description:
        'Flujos en n8n y Python para respuestas automáticas de correo, seguimiento, avisos y conexión entre herramientas — sin inflar cuotas mensuales por ejecución.',
      span: 'standard',
      widget: 'local-ai',
      metrics: [
        { label: 'Stack', value: 'n8n · Python · Docker' },
        { label: 'Enfoque', value: 'Control humano' },
      ],
    },
    {
      id: 'local-ai',
      index: '04',
      eyebrow: 'IA Aplicada & Docs',
      title: 'Asistentes útiles sobre tu propia información',
      description:
        'Asistentes internos que responden usando únicamente tu documentación autorizada, con control de permisos y opción de ejecución local (Ollama/WSL) para máxima privacidad.',
      span: 'standard',
      widget: 'hardening',
      metrics: [
        { label: 'Privacidad', value: 'Local-first / Permisos' },
        { label: 'Uso', value: 'Soporte · Documentación' },
      ],
    },
    {
      id: 'security-plus',
      index: '05',
      eyebrow: 'El Extra: Seguridad & Sistemas',
      title: 'No solo funciona: queda protegido y bien montado',
      description:
        'Mi respaldo técnico en auditoría (ENS), revisión de accesos, 2FA, permisos, backups, Linux y racks garantiza que lo que construyo no se caiga ni deje puertas abiertas.',
      span: 'wide',
      widget: 'compliance',
      metrics: [
        { label: 'Respaldo', value: 'ENS · Backups · 2FA' },
        { label: 'Nivel', value: 'Cert. Nivel 3 Ciber' },
      ],
    },
  ] satisfies BentoItem[],

  // 7 proyectos reales ordenados de más tangible/comercial a laboratorio y experimentos
  projects: [
    {
      id: 'prospector-app',
      code: 'LAB-01',
      title: 'Prospector (App web dockerizada + Python)',
      category: 'Software & Web',
      year: '2026', // [EDITABLE]
      status: 'En iteración', // [EDITABLE]
      summary:
        'Aplicación web montada en contenedores Docker con API gratuita y motor en Python para redactar textos y agilizar tareas de análisis y prospección.',
      tags: ['Docker', 'Python', 'API', 'Web App'],
      problem:
        'Preparar análisis previos y borradores de comunicación repetitivos consumía mucho tiempo manual y obligaba a saltar entre varias herramientas sin un flujo unificado.',
      decisions: [
        'Contenedores Docker para levantar y aislar todo el entorno con un solo comando.',
        'Motor de procesamiento y redacción desacoplado en Python para evolucionar prompts y reglas.',
        'Uso de API gratuita para mantener el coste operativo cercano a cero.',
      ],
      verifiable: [
        'Despliegue reproducible en contenedor sin contaminar el equipo anfitrión.',
        'Interfaz web centralizada conectada al backend en Python.',
        'Revisión humana sobre cada texto antes de enviarlo.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Aplicación web contenerizada conectada a un motor de asistencia en Python.',
        nodes: [
          { id: 'ui', label: 'Web UI', detail: 'Gestión / Entrada', x: 60, y: 110 },
          { id: 'api', label: 'Backend Python', detail: 'Lógica + Reglas', x: 245, y: 110 },
          { id: 'llm', label: 'API Gratuita', detail: 'Asistencia texto', x: 435, y: 110 },
          { id: 'res', label: 'Borradores', detail: 'Revisión humana', x: 620, y: 110 },
        ],
        edges: [
          { from: 'ui', to: 'api', label: 'HTTP' },
          { from: 'api', to: 'llm', label: 'prompt' },
          { from: 'llm', to: 'res', label: 'output' },
        ],
      },
    },
    {
      id: 'n8n-local-automations',
      code: 'LAB-02',
      title: 'Flujos de correo y operativa en n8n local',
      category: 'Automatización & IA',
      year: '2026', // [EDITABLE]
      status: 'Activo', // [EDITABLE]
      summary:
        'Flujos autoalojados en contenedor Docker con n8n —incluida respuesta automática de correo— para quitar tareas repetitivas sin pagar cuotas por ejecución.',
      tags: ['n8n', 'Docker', 'Self-Hosted', 'Automatización'],
      problem:
        'Muchas herramientas de automatización SaaS cobran por cada ejecución y obligan a pasar el correo interno por servidores de terceros.',
      decisions: [
        'Despliegue self-hosted en contenedor Docker integrado en el propio entorno de trabajo.',
        'Flujos pensados para agilizar lo repetitivo sin perder control humano sobre lo que sale.',
        'Sin licencias mensuales por tarea.',
      ],
      verifiable: [
        'Ejecución local en contenedor sin dependencia de planes de pago.',
        'Flujos exportables en JSON para versionarlos o moverlos de máquina.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Instancia n8n en contenedor local ejecutando flujos de correo y avisos.',
        nodes: [
          { id: 'ev', label: 'Trigger', detail: 'Email / Webhook', x: 60, y: 110 },
          { id: 'n8n', label: 'n8n Local', detail: 'Docker container', x: 245, y: 110 },
          { id: 'log', label: 'Reglas', detail: 'Filtro + Lógica', x: 435, y: 110 },
          { id: 'act', label: 'Acción', detail: 'Respuesta / Aviso', x: 620, y: 110 },
        ],
        edges: [
          { from: 'ev', to: 'n8n', label: 'in' },
          { from: 'n8n', to: 'log', label: 'route' },
          { from: 'log', to: 'act', label: 'exec' },
        ],
      },
    },
    {
      id: 'memory-engine',
      code: 'LAB-03',
      title: 'Memory Engine (Obsidian + Markdown)',
      category: 'Automatización & IA',
      year: '2026', // [EDITABLE]
      status: 'En uso diario', // [EDITABLE]
      summary:
        'Sistema local de organización y memoria documental en archivos .md sobre Obsidian para ordenar proyectos, notas y contexto técnico compatible con IA local.',
      tags: ['Obsidian', 'Markdown', 'IA Local', 'Local-First'],
      problem:
        'La documentación técnica, las notas de investigación y los avances de proyectos terminan dispersos en chats y carpetas sin estructura.',
      decisions: [
        'Texto plano (.md) interoperable, versionable y legible sin software propietario.',
        'Estructura clara para reordenar datos y recuperar contexto por proyecto.',
        'Enfoque local-first para no enviar notas privadas a servicios externos.',
      ],
      verifiable: [
        'Portabilidad total: todo el corpus reside en archivos Markdown estándar.',
        'Reestructuración de notas sin perder la información original.',
        'Separación clara entre trabajo, referencias técnicas y laboratorio.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Base de conocimiento en texto plano (.md) ordenada para lectura humana e IA local.',
        nodes: [
          { id: 'raw', label: 'Notas / Docs', detail: 'Entradas crudas', x: 60, y: 110 },
          { id: 'org', label: 'Memory Engine', detail: 'Reordenación .md', x: 245, y: 110 },
          { id: 'vault', label: 'Obsidian Vault', detail: 'Local-first', x: 435, y: 110 },
          { id: 'ctx', label: 'Contexto', detail: 'Recuperación', x: 620, y: 110 },
        ],
        edges: [
          { from: 'raw', to: 'org', label: 'ingest' },
          { from: 'org', to: 'vault', label: 'structure' },
          { from: 'vault', to: 'ctx', label: 'query' },
        ],
      },
    },
    {
      id: 'workstation-launcher',
      code: 'LAB-04',
      title: 'Workstation Launcher (Entorno por modos)',
      category: 'Seguridad & Sistemas',
      year: '2026', // [EDITABLE]
      status: 'En uso diario', // [EDITABLE]
      summary:
        'Lanzador propio para abrir VS Code, terminal Ubuntu (WSL), Prospector, n8n y nuevos proyectos según el modo: Desarrollo, Automatización, Investigación, Ciberseguridad y Web.',
      tags: ['WSL / Ubuntu', 'Workflow', 'Productividad', 'CLI'],
      problem:
        'Cambiar de tarea entre desarrollo web, automatizaciones, investigación o ciberseguridad obligaba a abrir manualmente las mismas herramientas cada vez.',
      decisions: [
        'Modos de trabajo separados para cargar solo las herramientas que hacen falta.',
        'Acceso directo a servicios locales (Prospector, n8n) y terminales (Code, Ubuntu).',
        'Diseño ligero pensado para empezar a trabajar sin fricción.',
      ],
      verifiable: [
        'Arranque centralizado de servicios locales y terminales en un paso.',
        'Estructura simple para añadir nuevos modos o aplicaciones.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Lanzador central que abre herramientas de escritorio, WSL y contenedores según modo.',
        nodes: [
          { id: 'hub', label: 'Workstation', detail: 'Selector de modo', x: 60, y: 110 },
          { id: 'dev', label: 'Code + WSL', detail: 'Ubuntu / Git', x: 245, y: 110 },
          { id: 'svc', label: 'Servicios', detail: 'Prospector · n8n', x: 435, y: 110 },
          { id: 'mode', label: 'Contexto', detail: 'Sec / Web / Inv', x: 620, y: 110 },
        ],
        edges: [
          { from: 'hub', to: 'dev', label: 'launch' },
          { from: 'hub', to: 'svc', label: 'start' },
          { from: 'dev', to: 'mode', label: 'ready' },
        ],
      },
    },
    {
      id: 'https-audit-radar',
      code: 'LAB-05',
      title: 'Radar de cabeceras HTTPS y auditoría web',
      category: 'Seguridad & Sistemas',
      year: '2026', // [EDITABLE]
      status: 'Operativo', // [EDITABLE]
      summary:
        'Análisis pasivo y automatizado sobre datos públicos de webs: evaluación de HTTPS, calificación de cabeceras de seguridad, detección de strings expuestos y reporte para auditoría.',
      tags: ['Python', 'HTTPS', 'Headers / CSP', 'Auditoría'],
      problem:
        'Revisar a mano el estado HTTPS, las cabeceras de seguridad y la exposición pública de varias webs es lento y fácil de pasar por alto.',
      decisions: [
        'Inspección estrictamente pasiva y legal sobre respuestas HTTP públicas.',
        'Separación entre extracción de datos (cabeceras, redirecciones, strings) y calificación.',
        'Salida estructurada lista para adjuntar en una revisión técnica.',
      ],
      verifiable: [
        'Estado TLS/HTTPS y redirecciones HTTP → HTTPS capturados en bruto.',
        'Evaluación de cabeceras críticas (CSP, HSTS, X-Frame-Options, Referrer-Policy).',
        'Relación directa entre cada nota y la evidencia concreta detectada.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Inspección pasiva sobre respuestas públicas con salida trazable para auditoría.',
        nodes: [
          { id: 'in', label: 'URL Pública', detail: 'Scope legal', x: 60, y: 110 },
          { id: 'scan', label: 'Collector', detail: 'HTTPS / Strings', x: 245, y: 110 },
          { id: 'score', label: 'Evaluator', detail: 'Headers + Grade', x: 435, y: 110 },
          { id: 'out', label: 'Evidencia', detail: 'Informe auditable', x: 620, y: 110 },
        ],
        edges: [
          { from: 'in', to: 'scan', label: 'GET' },
          { from: 'scan', to: 'score', label: 'raw' },
          { from: 'score', to: 'out', label: 'grade' },
        ],
      },
    },
    {
      id: 'pokemon-anil-manager',
      code: 'LAB-06',
      title: 'Pokémon Añil — Gestor Web y Exportador a Showdown',
      category: 'Laboratorio & Ocio',
      year: '2026', // [EDITABLE]
      status: 'Funcional', // [EDITABLE]
      summary:
        'Herramienta local iniciada con un .bat que lee directamente los archivos del juego, descarga sprites, levanta una web por perfil con equipo y PC, permite ajustar niveles y exporta a Showdown (Añil 4).',
      tags: ['Parser Local', 'Web UI', 'Showdown', 'Creatividad'],
      problem:
        'Organizar equipos y probar niveles para simular en Showdown desde una partida de Pokémon Añil obligaba a transcribir todo a mano.',
      decisions: [
        'Lectura directa de los archivos locales del juego para reflejar fielmente cada perfil.',
        'Interfaz web visual con sprites para ver equipo actual y PC de un vistazo.',
        'Exportación directa para Showdown (en GitHub se publica solo el código, sin archivos del juego ni sprites).',
      ],
      verifiable: [
        'Inicio en un clic con lanzador .bat local sin instalación compleja.',
        'Vista separada de equipo actual y PC por perfil.',
        'Salida de texto compatible con el importador de Pokémon Showdown.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Lectura local de partida → interfaz web visual con sprites → exportación a Showdown.',
        nodes: [
          { id: 'bat', label: 'Lanzador .bat', detail: 'Inicio local', x: 60, y: 110 },
          { id: 'prs', label: 'Parser', detail: 'Archivos partida', x: 245, y: 110 },
          { id: 'web', label: 'App Web', detail: 'Perfil · PC · Sprites', x: 435, y: 110 },
          { id: 'exp', label: 'Showdown', detail: 'Export Añil 4', x: 620, y: 110 },
        ],
        edges: [
          { from: 'bat', to: 'prs', label: 'read' },
          { from: 'prs', to: 'web', label: 'render' },
          { from: 'web', to: 'exp', label: 'export' },
        ],
      },
    },
    {
      id: 'alecta-app',
      code: 'LAB-07',
      title: 'Alecta — App móvil de uso y avisos',
      category: 'Laboratorio & Ocio',
      year: '2026', // [EDITABLE]
      status: 'Prototipo', // [EDITABLE]
      summary:
        'Prototipo de aplicación móvil para medir el tiempo real de uso del dispositivo y lanzar avisos configurables cuando se superan los límites definidos.',
      tags: ['Mobile / PWA', 'TypeScript', 'Local-First', 'UX'],
      problem:
        'El uso automático del móvil pasa desapercibido hasta que ya se ha consumido demasiado tiempo; hacían falta avisos claros y una lectura directa sin ruido.',
      decisions: [
        'Medición centrada en el tiempo real de uso y umbrales configurables.',
        'Avisos sobrios sin gamificación invasiva.',
        'Interfaz simple pensada para consultarse en segundos.',
      ],
      verifiable: [
        'Registro del tiempo de uso del dispositivo con lectura clara.',
        'Avisos al alcanzar los límites definidos.',
      ],
      links: {
        repo: '', // [EDITABLE]
      },
      architecture: {
        caption: 'Seguimiento local de tiempo de uso con umbrales configurables y avisos.',
        nodes: [
          { id: 'use', label: 'Uso Móvil', detail: 'Sesiones activas', x: 60, y: 110 },
          { id: 'trk', label: 'Tracker', detail: 'Conteo local', x: 245, y: 110 },
          { id: 'thr', label: 'Umbrales', detail: 'Reglas tiempo', x: 435, y: 110 },
          { id: 'not', label: 'Avisos', detail: 'Pausa consciente', x: 620, y: 110 },
        ],
        edges: [
          { from: 'use', to: 'trk', label: 'events' },
          { from: 'trk', to: 'thr', label: 'check' },
          { from: 'thr', to: 'not', label: 'notify' },
        ],
      },
    },
  ] satisfies ProjectItem[],

  // [EDITABLE]: 4 fases del scrollytelling metodológico
  methodology: [
    {
      id: 'observacion',
      index: '01 / 04',
      phase: 'Observación / Hipótesis',
      title: 'Delimitar el sistema antes de opinar',
      summary:
        'Inventario real de activos, fronteras de confianza, dependencias y flujos de datos. Se formulan hipótesis falsables en lugar de asumir causas o aplicar parches a ciegas.',
      output: 'Mapa de superficie + lista de hipótesis',
      signal: 'SCOPE_DEFINED',
    },
    {
      id: 'aislamiento',
      index: '02 / 04',
      phase: 'Aislamiento',
      title: 'Reducir variables en entorno controlado',
      summary:
        'Reproducción en contenedor, WSL o segmento de red dedicado con privilegios mínimos. Se elimina ruido de terceros para comprobar el comportamiento exacto del componente afectado.',
      output: 'Entorno efímero reproducible',
      signal: 'SANDBOX_LOCKED',
    },
    {
      id: 'verificacion',
      index: '03 / 04',
      phase: 'Verificación',
      title: 'Comprobar con evidencia reproducible',
      summary:
        'Pruebas directas, captura de logs, diffs de configuración y validación de controles. Una hipótesis solo pasa a hecho cuando puede volver a demostrarse con los mismos parámetros.',
      output: 'Logs, métricas y pruebas repetibles',
      signal: 'EVIDENCE_PASS',
    },
    {
      id: 'documentacion',
      index: '04 / 04',
      phase: 'Documentación auditable',
      title: 'Entregar claridad para decidir y mantener',
      summary:
        'Registro conciso de contexto, hallazgos, decisiones tomadas, riesgos residuales y pasos de reversión. Sin relleno corporativo: útil hoy y dentro de seis meses.',
      output: 'Informe técnico + checklist de cierre',
      signal: 'AUDIT_READY',
    },
  ] satisfies MethodologyStep[],

  // [EDITABLE]: Capas del stack y ecosistema
  stack: [
    {
      id: 'sistemas-redes',
      index: '01',
      title: 'Sistemas y Redes',
      description: 'Administración, diagnóstico y endurecimiento en entornos mixtos.',
      items: ['Linux', 'WSL 2', 'Windows', 'PowerShell', 'Bash', 'TCP/IP', 'DNS / TLS', 'UFW / nftables'],
    },
    {
      id: 'seguridad-grc',
      index: '02',
      title: 'Seguridad y GRC',
      description: 'Evaluación técnica, cumplimiento normativo y gestión de postura.',
      items: ['Auditoría web', 'RGPD / LSSI', 'Hardening', 'CSP / Headers', 'SIEM / Logs', 'PGP / Ed25519', 'Threat Modeling'],
    },
    {
      id: 'contenedores-cloud',
      index: '03',
      title: 'Contenedores y Edge',
      description: 'Despliegue reproducible, estático y con superficie mínima.',
      items: ['Docker', 'Compose', 'Cloudflare Pages', 'Workers Static', 'Git / CI', 'Zero-cost Edge'],
    },
    {
      id: 'desarrollo-ia',
      index: '04',
      title: 'Desarrollo e IA Local',
      description: 'Herramientas de análisis, automatización técnica e inferencia aislada.',
      items: ['Python', 'TypeScript', 'Astro', 'React', 'Ollama', 'SQLite', 'REST / JSON'],
    },
  ] satisfies StackLayer[],

  // [EDITABLE]: Marquee de disciplinas y tecnologías
  marqueeRows: {
    top: [
      'CIBERSEGURIDAD & GRC',
      'HARDENING LINUX',
      'AUDITORÍA TÉCNICA',
      'CRIPTOGRAFÍA APLICADA',
      'IA LOCAL (OLLAMA)',
      'PRIVILEGIO MÍNIMO',
    ],
    bottom: [
      'PYTHON',
      'DOCKER',
      'WSL 2',
      'RGPD / LSSI',
      'CLOUDFLARE STATIC',
      'TYPESCRIPT',
      'SIEM & LOGS',
      'PGP / TLS',
    ],
  },

  // Trayectoria profesional (sin Bachillerato — va en el bloque separado de Formación)
  timeline: [
    {
      period: 'Actualidad',
      role: 'Co-fundador — Marketing Digital, Automatizaciones y Embudos',
      organization: 'Proyecto empresarial propio',
      description:
        'Dirección técnica y operativa en la creación de embudos de captación, webs orientadas a conversión, automatizaciones de procesos e integraciones a medida para clientes.',
      status: 'ACTIVO',
    },
    {
      period: 'Actualidad · Freelance (~6 meses)',
      role: 'Colaborador Técnico Freelance & Consultor ENS',
      organization: 'QMA · Colaboración independiente',
      description:
        'Desarrollo de software a medida, webs y automatizaciones como colaborador técnico freelance, junto a auditorías del Esquema Nacional de Seguridad (ENS), revisión de accesos, permisos, backups y documentación técnica.',
      status: 'ACTIVO',
    },
    {
      period: '1 año',
      role: 'Informático',
      organization: 'Infotec Sevilla',
      description:
        'Administración y soporte informático, mantenimiento de equipos y redes, resolución de incidencias y gestión operativa del entorno técnico.',
      status: 'EXPERIENCIA',
    },
    {
      period: '6 meses',
      role: 'Especialista de Soporte Informático y Sistemas',
      organization: 'Aima Formación Sevilla',
      description:
        'Sostuve la continuidad operativa de la infraestructura informática interna resolviendo incidencias de red, equipos y software.',
      status: 'EXPERIENCIA',
    },
    {
      period: '1 año',
      role: 'Técnico Informático y Administración de Entornos',
      organization: 'Alfa Formación Bilbao',
      description:
        'Gestioné puestos, redes locales y aulas técnicas completas mediante mantenimiento preventivo, despliegue de sistemas y soporte técnico ágil a equipos y alumnado.',
      status: 'EXPERIENCIA',
    },
    {
      period: '2 meses · Prácticas',
      role: 'Prácticas Técnicas en Entorno Industrial',
      organization: 'And & Or (Ingeniería Industrial)',
      description:
        'Trabajé en contacto directo con maquinaria y operativa industrial real, ganando criterio práctico en resolución de incidencias, hardware y comprensión de procesos de producción.',
      status: 'PRÁCTICAS',
    },
  ] satisfies TimelineEntry[],

  // Formación académica (separada del recorrido laboral)
  education: [
    {
      period: 'UNED',
      title: 'Grado en Ingeniería Informática',
      detail: 'Universidad Nacional de Educación a Distancia',
    },
  ],

  // Certificaciones y formación oficial
  certifications: [
    {
      name: 'Certificado de Profesionalidad en Ciberseguridad (Nivel 3)',
      issuer: 'Oficial (España)',
      status: 'Completado',
      year: '—',
    },
    {
      name: 'Certificado de Profesionalidad de Docencia de la Formación Profesional',
      issuer: 'Oficial (España)',
      status: 'Completado',
      year: '—',
    },
    {
      name: 'Administración de Sistemas Informáticos en Red (ASIR)',
      issuer: 'Titulación técnica',
      status: 'Completado',
      year: '—',
    },
    {
      name: 'CompTIA Security+',
      issuer: 'CompTIA',
      status: 'Completado',
      year: '—',
    },
    {
      name: 'Automatización con IA y Código',
      issuer: 'Especialización técnica',
      status: 'Completado',
      year: '—',
    },
    {
      name: 'eJPT (Junior Penetration Tester)',
      issuer: 'INE Security',
      status: 'En preparación',
      year: '—',
    },
    {
      name: 'ISO/IEC 27001 Foundation',
      issuer: 'Seguridad / GRC',
      status: 'En preparación',
      year: '—',
    },
  ] satisfies CertificationItem[],
} as const;

export const PROJECT_CATEGORIES: ReadonlyArray<'Todos' | ProjectCategory> = [
  'Todos',
  'Software & Web',
  'Automatización & IA',
  'Seguridad & Sistemas',
  'Laboratorio & Ocio',
];
