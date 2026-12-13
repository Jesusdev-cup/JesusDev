import type { Lang } from '../i18n/ui';

export interface CaseStudy {
  slug: string;
  role: Record<Lang, string>;
  problem: Record<Lang, string>;
  solution: Record<Lang, string[]>;
  highlights: Record<Lang, string[]>;
}

export const caseStudies: Record<string, CaseStudy> = {
  'arc-intranet': {
    slug: 'arc-intranet',
    role: { es: 'Backend & APIs', en: 'Backend & APIs', pt: 'Backend & APIs' },
    problem: {
      es: 'La empresa necesitaba una intranet segura con inicio de sesión único de Google, email integrado y permisos granulares por compañía — sin depender de plugins genéricos que no cubrían su flujo operativo.',
      en: 'The company needed a secure intranet with Google single sign-on, integrated email and granular per-company permissions — without relying on generic plugins that did not fit their operational flow.',
      pt: 'A empresa precisava de uma intranet segura com login único do Google, email integrado e permissões granulares por empresa — sem depender de plugins genéricos que não cobriam seu fluxo operacional.',
    },
    solution: {
      es: [
        'Flujo OAuth verificado en servidor con páginas de error brandeadas y auditoría de cada inicio de sesión.',
        'Sincronización bidireccional con Gmail: espejo de bandeja, archivar, borrar y mover se reflejan en Gmail.',
        'Proxy de Drive y Calendar, tickets internos y buscador global del portal.',
        'Matriz de permisos por empresa y usuario con una vista consolidada compartida entre admin y diagnósticos.',
        'Onboarding de usuarios externos con aprobación admin, roles limitados y asientos controlados.',
      ],
      en: [
        'Server-verified OAuth flow with branded error pages and an audit trail for every sign-in.',
        'Bidirectional Gmail sync: inbox mirror plus archive, delete and move actions reflected in Gmail.',
        'Drive & Calendar proxy, internal ticketing and a global portal search.',
        'Per-company and per-user permission matrix with a consolidated view shared by admin and diagnostics.',
        'External-user onboarding with admin approval, limited roles and controlled seats.',
      ],
      pt: [
        'Fluxo OAuth verificado no servidor com páginas de erro personalizadas e auditoria de cada login.',
        'Sincronização bidirecional com Gmail: espelho da caixa de entrada, arquivar, excluir e mover refletidos no Gmail.',
        'Proxy de Drive e Calendar, tickets internos e busca global do portal.',
        'Matriz de permissões por empresa e usuário com visão consolidada compartilhada entre admin e diagnósticos.',
        'Onboarding de usuários externos com aprovação do admin, papéis limitados e assentos controlados.',
      ],
    },
    highlights: {
      es: ['+30 rutas REST propias', 'Auditoría completa de accesos', 'CSP y hardening por capas'],
      en: ['30+ custom REST routes', 'Full access audit trail', 'Layered CSP & hardening'],
      pt: ['+30 rotas REST próprias', 'Auditoria completa de acessos', 'CSP e hardening por camadas'],
    },
  },
  'arc-time-clock': {
    slug: 'arc-time-clock',
    role: { es: 'Full-stack · API design', en: 'Full-stack · API design', pt: 'Full-stack · API design' },
    problem: {
      es: 'El equipo necesitaba fichar desde el portal con reportes EOD obligatorios, tolerancia a errores de red y cero duplicados cuando un usuario reintenta una acción.',
      en: 'The team needed to clock in from the portal with mandatory end-of-day reports, tolerance to network errors and zero duplicates when a user retries an action.',
      pt: 'A equipe precisava registrar ponto pelo portal com relatórios EOD obrigatórios, tolerância a erros de rede e zero duplicados quando um usuário repete uma ação.',
    },
    solution: {
      es: [
        'Entradas de tiempo con pausa, reanudación y cambio de tarea sin cerrar el bloque abierto.',
        'Reportes EOD con autoguardado local y borrador en servidor, chips de campos faltantes y accesibilidad.',
        'API REST idempotente: cada mutación lleva un request_id que deduplica reintentos.',
        'Rate limiting por usuario (40 escrituras/min) y colas offline reintentadas con la misma clave.',
        'Vacaciones, turnos, festivos, revisión de timesheets y paneles de equipo.',
      ],
      en: [
        'Time entries with pause, resume and task switching without closing the open block.',
        'EOD reports with local autosave and server draft, missing-field chips and accessibility.',
        'Idempotent REST API: every mutation carries a request_id that deduplicates retries.',
        'Per-user rate limiting (40 writes/min) and offline queues retried with the same key.',
        'Leave requests, shifts, holidays, timesheet review and team dashboards.',
      ],
      pt: [
        'Registros de tempo com pausa, retomada e troca de tarefa sem fechar o bloco aberto.',
        'Relatórios EOD com salvamento automático local e rascunho no servidor, chips de campos faltantes e acessibilidade.',
        'API REST idempotente: cada mutação carrega um request_id que deduplica retentativas.',
        'Rate limiting por usuário (40 escritas/min) e filas offline repetidas com a mesma chave.',
        'Férias, turnos, feriados, revisão de timesheets e painéis de equipe.',
      ],
    },
    highlights: {
      es: ['Suite de tests E2E 15/15', 'Idempotencia end-to-end', 'Drafts por día con autoguardado'],
      en: ['15/15 E2E test suite', 'End-to-end idempotency', 'Per-day drafts with autosave'],
      pt: ['Suite de testes E2E 15/15', 'Idempotência end-to-end', 'Rascunhos por dia com salvamento automático'],
    },
  },
  'ix-projects': {
    slug: 'ix-projects',
    role: { es: 'Full-stack', en: 'Full-stack', pt: 'Full-stack' },
    problem: {
      es: 'Gestión de proyectos multi-empresa dentro del portal: cada compañía solo ve sus tableros, con notificaciones y recordatorios que no fallen en silencio.',
      en: 'Multi-company project management inside the portal: each company only sees its own boards, with notifications and reminders that cannot fail silently.',
      pt: 'Gestão de projetos multi-empresa dentro do portal: cada empresa só vê seus quadros, com notificações e lembretes que não podem falhar em silêncio.',
    },
    solution: {
      es: [
        'Tableros y tareas con control de acceso por compañía a nivel de consulta.',
        'Notificaciones y crons de recordatorios con health tracking — cada ejecución registra duración y errores.',
        'Enlaces de aprobación firmados para acciones externas sin login.',
        'Exportaciones de tablero y purga programada de tareas eliminadas.',
      ],
      en: [
        'Boards and tasks with company-scoped access control at query level.',
        'Notifications and reminder crons with health tracking — every run records duration and errors.',
        'Signed approval links for external actions without login.',
        'Board exports and scheduled purge of deleted tasks.',
      ],
      pt: [
        'Quadros e tarefas com controle de acesso por empresa no nível da consulta.',
        'Notificações e crons de lembretes com health tracking — cada execução registra duração e erros.',
        'Links de aprovação assinados para ações externas sem login.',
        'Exportações de quadro e purga agendada de tarefas excluídas.',
      ],
    },
    highlights: {
      es: ['Health tracking de crons', 'Acceso multi-tenant por empresa', 'Aprobaciones sin login'],
      en: ['Cron health tracking', 'Multi-tenant company access', 'Login-free approvals'],
      pt: ['Health tracking de crons', 'Acesso multi-tenant por empresa', 'Aprovações sem login'],
    },
  },

  'arc-time-clock-extension': {
    slug: 'arc-time-clock-extension',
    role: { es: 'Extensión MV3 completa', en: 'Full MV3 extension', pt: 'Extensão MV3 completa' },
    problem: {
      es: 'Los empleados olvidaban fichar o cerrar el día. Se necesitaba visibilidad permanente del temporizador sin abrir el portal — y que funcionara aunque se cayera la red.',
      en: 'Employees forgot to clock in or close the day. A persistent timer view was needed without opening the portal — working even when the network drops.',
      pt: 'Os funcionários esqueciam de registrar o ponto ou fechar o dia. Era necessária visibilidade permanente do cronômetro sem abrir o portal — e que funcionasse mesmo se a rede caísse.',
    },
    solution: {
      es: [
        'Badge con temporizador en vivo (H:MM, pausa, EoD pendiente, error) sobre polling de 1 minuto.',
        'Popup stale-while-revalidate: pinta el último estado al instante y refresca después.',
        'Reutiliza la sesión del portal — el service worker extrae el nonce REST, sin login separado.',
        'Cola offline que reintenta mutaciones con el mismo request_id para dedup en servidor.',
        'Notificaciones clicables, atajo Ctrl+Shift+Y y detección de cambio de usuario.',
      ],
      en: [
        'Live timer badge (H:MM, paused, EoD pending, error) on a 1-minute poll.',
        'Stale-while-revalidate popup: paints last known state instantly, then refreshes.',
        'Rides the portal session — the service worker scrapes the REST nonce, no separate login.',
        'Offline queue retrying mutations with the same request_id for server-side dedup.',
        'Clickable notifications, Ctrl+Shift+Y quick toggle and user-change detection.',
      ],
      pt: [
        'Badge com cronômetro ao vivo (H:MM, pausa, EoD pendente, erro) sobre polling de 1 minuto.',
        'Popup stale-while-revalidate: mostra o último estado instantaneamente e atualiza depois.',
        'Reutiliza a sessão do portal — o service worker extrai o nonce REST, sem login separado.',
        'Fila offline que repete mutações com o mesmo request_id para dedup no servidor.',
        'Notificações clicáveis, atalho Ctrl+Shift+Y e detecção de troca de usuário.',
      ],
    },
    highlights: {
      es: ['MV3 Chrome/Edge', 'Offline-first con idempotencia', '14 mejoras de piloto en v0.3'],
      en: ['Chrome/Edge MV3', 'Offline-first with idempotency', '14 pilot improvements in v0.3'],
      pt: ['MV3 Chrome/Edge', 'Offline-first com idempotência', '14 melhorias de piloto na v0.3'],
    },
  },
  'arc-starter-templates': {
    slug: 'arc-starter-templates',
    role: { es: 'Plugin + infra de demos', en: 'Plugin + demo infra', pt: 'Plugin + infra de demos' },
    problem: {
      es: 'Crear sitios de WordPress completos para clientes tomaba horas de montaje manual. Se necesitaba un importador que dejara un sitio listo en un clic, sin inflar el plugin con assets.',
      en: 'Building complete WordPress sites for clients took hours of manual setup. An importer was needed to deliver a ready site in one click, without bloating the plugin with assets.',
      pt: 'Criar sites completos de WordPress para clientes levava horas de montagem manual. Era necessário um importador que deixasse um site pronto em um clique, sem inchar o plugin com assets.',
    },
    solution: {
      es: [
        'Wizard paso a paso (Media → Páginas → Setup) con progreso en vivo, dry-run y reset opcional.',
        'Importa como contenedores de Elementor o bloques nativos de Gutenberg según el builder activo.',
        'Imágenes a la Media Library, menús asignados y portada configurada automáticamente.',
        'Payload remoto en GitHub: manifest, documentos e imágenes se descargan bajo demanda — el plugin pesa poco y siempre trae la última versión.',
        'Sitio de demos data-driven: páginas renderizadas desde JSON con un layout engine propio.',
      ],
      en: [
        'Step-by-step wizard (Media → Pages → Setup) with live progress, dry-run and optional reset.',
        'Imports as Elementor containers or native Gutenberg blocks depending on the active builder.',
        'Images into the Media Library, menus assigned and front page set automatically.',
        'Remote payload on GitHub: manifest, documents and images download on demand — the plugin stays light and always ships the latest version.',
        'Data-driven demo site: pages rendered from JSON through a custom layout engine.',
      ],
      pt: [
        'Wizard passo a passo (Media → Páginas → Setup) com progresso ao vivo, dry-run e reset opcional.',
        'Importa como containers de Elementor ou blocos nativos do Gutenberg conforme o builder ativo.',
        'Imagens na Media Library, menus atribuídos e página inicial configurada automaticamente.',
        'Payload remoto no GitHub: manifest, documentos e imagens são baixados sob demanda — o plugin fica leve e sempre traz a última versão.',
        'Site de demos data-driven: páginas renderizadas de JSON com um layout engine próprio.',
      ],
    },
    highlights: {
      es: ['16 demos · 106 páginas', '< 1 min por importación', 'GPL-2.0'],
      en: ['16 demos · 106 pages', '< 1 min per import', 'GPL-2.0'],
      pt: ['16 demos · 106 páginas', '< 1 min por importação', 'GPL-2.0'],
    },
  },
  'karibase': {
    slug: 'karibase',
    role: { es: 'Framework completo', en: 'Full framework', pt: 'Framework completo' },
    problem: {
      es: 'Los proyectos repetían utilidades y componentes CSS una y otra vez. Se necesitaba un sistema de diseño propio, ligero y documentado, reutilizable en cualquier stack.',
      en: 'Projects kept repeating the same CSS utilities and components. A lightweight, documented, in-house design system reusable across stacks was needed.',
      pt: 'Os projetos repetiam utilitários e componentes CSS uma e outra vez. Era necessário um design system próprio, leve e documentado, reutilizável em qualquer stack.',
    },
    solution: {
      es: [
        'Framework CSS con utilidades, componentes base y extendidos, container queries y variantes para admin.',
        'Kit para paneles de control y bots flotantes: cards, tablas, stats, charts, paneles de chat y launchers.',
        'Modo oscuro nativo por atributo y 12 presets de tema como hojas de estilo intercambiables, sobre capas de cascada.',
        'Plugins JS vanilla opcionales: modales, detección de inactividad, auto-SEO en runtime y bundle ESM/minificado.',
        'Sitio de documentación construido con Astro — migrado desde Vue con un convertidor de templates propio.',
      ],
      en: [
        'CSS framework with utilities, base and extended components, container queries and admin variants.',
        'Kit for control panels and floating bots: cards, tables, stats, charts, chat panels and launchers.',
        'Attribute-driven native dark mode and 12 swappable theme stylesheets on top of cascade layers.',
        'Optional vanilla JS plugins: modals, inactivity detection, runtime auto-SEO and an ESM/minified bundle.',
        'Documentation site built with Astro — migrated from Vue with a custom template converter.',
      ],
      pt: [
        'Framework CSS com utilitários, componentes base e estendidos, container queries e variantes para admin.',
        'Kit para painéis de controle e bots flutuantes: cards, tabelas, stats, charts, painéis de chat e launchers.',
        'Modo escuro nativo por atributo e 12 presets de tema como folhas de estilo intercambiáveis, sobre cascade layers.',
        'Plugins JS vanilla opcionais: modais, detecção de inatividade, auto-SEO em runtime e bundle ESM/minificado.',
        'Site de documentação construído com Astro — migrado de Vue com um conversor de templates próprio.',
      ],
    },
    highlights: {
      es: ['12 presets de tema', 'Dashboards + bots flotantes', 'MIT License'],
      en: ['12 theme presets', 'Dashboards + floating bots', 'MIT License'],
      pt: ['12 presets de tema', 'Dashboards + bots flutuantes', 'MIT License'],
    },
  },
  'lienzo-astra': {
    slug: 'lienzo-astra',
    role: { es: 'Tema completo', en: 'Full theme', pt: 'Tema completo' },
    problem: {
      es: 'Los starter sites importados necesitaban un tema base ligero, accesible y personalizable sin tocar código — algo que Hello Elementor no ofrece de fábrica.',
      en: 'The imported starter sites needed a lightweight, accessible base theme customizable without touching code — something that Hello Elementor does not offer out of the box.',
      pt: 'Os starter sites importados precisavam de um tema base leve, acessível e personalizável sem tocar em código — algo que o Hello Elementor não oferece de fábrica.',
    },
    solution: {
      es: [
        'Derivado de Hello Elementor con un panel Customizer estilo Astra: paletas globales, tipografía, contenedor, header y footer.',
        '3 widgets de Elementor propios (breadcrumbs, dark mode, tiempo de lectura) y 8 block patterns.',
        'Soporte completo de Elementor Theme Builder, WooCommerce, dark mode y RTL.',
        'SEO meta, JSON-LD y hardening de rendimiento y seguridad integrados.',
      ],
      en: [
        'Derived from Hello Elementor with an Astra-style Customizer panel: global palettes, typography, container, header and footer.',
        '3 custom Elementor widgets (breadcrumbs, dark mode, reading time) and 8 block patterns.',
        'Full Elementor Theme Builder support, WooCommerce, dark mode and RTL.',
        'Built-in SEO meta, JSON-LD and performance/security hardening.',
      ],
      pt: [
        'Derivado do Hello Elementor com painel Customizer estilo Astra: paletas globais, tipografia, container, header e footer.',
        '3 widgets próprios de Elementor (breadcrumbs, modo escuro, tempo de leitura) e 8 block patterns.',
        'Suporte completo ao Elementor Theme Builder, WooCommerce, modo escuro e RTL.',
        'SEO meta, JSON-LD e hardening de performance e segurança integrados.',
      ],
    },
    highlights: {
      es: ['~150 KB sin comprimir', 'Integración con ARC Starter Templates', 'GPL-3.0'],
      en: ['~150 KB uncompressed', 'ARC Starter Templates integration', 'GPL-3.0'],
      pt: ['~150 KB sem compressão', 'Integração com ARC Starter Templates', 'GPL-3.0'],
    },
  },
  'minuflow': {
    slug: 'minuflow',
    role: { es: 'Full-stack · arquitectura SaaS', en: 'Full-stack · SaaS architecture', pt: 'Full-stack · arquitetura SaaS' },
    problem: {
      es: 'Los restaurantes pagaban comisiones por pedido a las plataformas de delivery y necesitaban un canal propio: menú QR, pedidos directos y operación de sala sin fricción — con un backend multi-tenant que pudiera escalar a un SaaS real.',
      en: 'Restaurants were paying per-order commissions to delivery platforms and needed their own channel: QR menu, direct ordering and smooth front-of-house operations — on a multi-tenant backend that could grow into a real SaaS.',
      pt: 'Os restaurantes pagavam comissões por pedido às plataformas de delivery e precisavam de um canal próprio: cardápio QR, pedidos diretos e operação de salão sem fricção — com um backend multi-tenant que pudesse escalar para um SaaS real.',
    },
    solution: {
      es: [
        'Cuatro productos desde un mismo dominio: app React (menú /r/:slug, panel, admin, driver), web Astro, server NestJS y app Flutter.',
        'Backend propio con dominios (auth, tenancy, catalog, orders, pos, saas, customers, realtime), API versionada en /api/v1 y Prisma + PostgreSQL.',
        'Sesiones JWT access/refresh rotativas con revocación instantánea por tokenVersion y linking guest→customer automático.',
        'Realtime por socket.io con rooms separadas (board, driver, customer, menu, saas) — drivers solo ven sus pedidos.',
        'Billing por restaurante, métricas live (online, DAU/WAU/MAU por día America/Caracas) y panel superadmin vanilla en /admin.',
      ],
      en: [
        'Four products from one domain model: React app (public /r/:slug menu, dashboard, admin, driver), Astro site, NestJS server and a Flutter app.',
        'Custom backend with domains (auth, tenancy, catalog, orders, pos, saas, customers, realtime), versioned API at /api/v1 and Prisma + PostgreSQL.',
        'Rotating access/refresh JWT sessions with instant tokenVersion revocation and automatic guest→customer linking.',
        'socket.io realtime with separate rooms (board, driver, customer, menu, saas) — drivers only see their own orders.',
        'Per-restaurant billing, live metrics (online now, DAU/WAU/MAU by America/Caracas day) and a vanilla superadmin panel at /admin.',
      ],
      pt: [
        'Quatro produtos a partir do mesmo modelo de domínio: app React (cardápio /r/:slug, painel, admin, entregador), site Astro, servidor NestJS e app Flutter.',
        'Backend próprio com domínios (auth, tenancy, catalog, orders, pos, saas, customers, realtime), API versionada em /api/v1 e Prisma + PostgreSQL.',
        'Sessões JWT access/refresh rotativas com revogação instantânea por tokenVersion e linking guest→customer automático.',
        'Realtime via socket.io com rooms separadas (board, driver, customer, menu, saas) — entregadores só veem seus pedidos.',
        'Billing por restaurante, métricas ao vivo (online agora, DAU/WAU/MAU por dia America/Caracas) e painel superadmin vanilla em /admin.',
      ],
    },
    highlights: {
      es: ['4 productos, 1 dominio', 'JWT + realtime + billing', 'Migración Firestore → Postgres'],
      en: ['4 products, 1 domain model', 'JWT + realtime + billing', 'Firestore → Postgres migration'],
      pt: ['4 produtos, 1 modelo de domínio', 'JWT + realtime + billing', 'Migração Firestore → Postgres'],
    },
  },
  'teradev-web-kit': {
    slug: 'teradev-web-kit',
    role: { es: 'Automatización · tooling', en: 'Automation · tooling', pt: 'Automação · tooling' },
    problem: {
      es: 'La prospección comercial manual no escala: buscar negocios, auditar su web, diseñar una propuesta y redactar el contacto lleva horas por lead — y sin proceso repetible la calidad varía.',
      en: 'Manual sales prospecting does not scale: finding businesses, auditing their site, designing a pitch and drafting outreach takes hours per lead — and without a repeatable process, quality varies.',
      pt: 'A prospecção comercial manual não escala: encontrar negócios, auditar o site, desenhar a proposta e redigir o contato leva horas por lead — e sem processo repetível a qualidade varia.',
    },
    solution: {
      es: [
        'Pipeline en comandos encadenables: search (Playwright sobre Maps) → audit → preview (Stitch + presets Karibase) → publish → qualify → outreach.',
        'Previews de redesign generados y publicados en Firebase Hosting con índice público que también ejecuta el panel local.',
        'CSV compartido como contrato entre pasos: mismo formato de datos que el kit social.',
        'Corridas reanudables con --start/--limit, anti-SSRF, sanitización CSV/HTML y borradores — nunca envíos automáticos.',
        'Panel local con SSE (salida en vivo, whitelist de comandos, spawn sin shell) más panel remoto publicado.',
      ],
      en: [
        'Chainable command pipeline: search (Playwright on Maps) → audit → preview (Stitch + Karibase presets) → publish → qualify → outreach.',
        'Generated redesign previews published to Firebase Hosting with a public index that can also drive the local panel.',
        'Shared CSV as the contract between steps: same data format as the social kit.',
        'Resumable runs with --start/--limit, anti-SSRF, CSV/HTML sanitization and drafts — never automatic sends.',
        'Local SSE panel (live output, command whitelist, shell-free spawn) plus a published remote panel.',
      ],
      pt: [
        'Pipeline de comandos encadeáveis: search (Playwright no Maps) → audit → preview (Stitch + presets Karibase) → publish → qualify → outreach.',
        'Previews de redesign gerados e publicados no Firebase Hosting com índice público que também aciona o painel local.',
        'CSV compartilhado como contrato entre etapas: mesmo formato de dados do kit social.',
        'Execuções retomáveis com --start/--limit, anti-SSRF, sanitização CSV/HTML e rascunhos — nunca envios automáticos.',
        'Painel local com SSE (saída ao vivo, whitelist de comandos, spawn sem shell) mais painel remoto publicado.',
      ],
    },
    highlights: {
      es: ['Pipeline completo de lead a outreach', 'Previews auto-generados', 'Panel local + remoto'],
      en: ['Full lead-to-outreach pipeline', 'Auto-generated previews', 'Local + remote panel'],
      pt: ['Pipeline completo de lead a outreach', 'Previews auto-gerados', 'Painel local + remoto'],
    },
  },
  'teradev-social-kit': {
    slug: 'teradev-social-kit',
    role: { es: 'Automatización · contenido', en: 'Automation · content', pt: 'Automação · conteúdo' },
    problem: {
      es: 'Vender gestión de redes exige enseñar, no contar: el lead necesita ver posts de muestra y un calendario con su propio negocio antes de firmar.',
      en: 'Selling social media management requires showing, not telling: the lead needs to see sample posts and a calendar built around their own business before signing.',
      pt: 'Vender gestão de redes exige mostrar, não contar: o lead precisa ver posts de exemplo e um calendário com o próprio negócio antes de assinar.',
    },
    solution: {
      es: [
        'Mismo pipeline que el web-kit: search → social-audit → sample-posts / content-calendar → publish → qualify → outreach.',
        'Piezas de venta ya construidas: posts de muestra y calendarios generados por negocio, publicados como previews.',
        'Contrato CSV idéntico al web-kit — una mejora en el formato o las reglas aplica a los dos kits a la vez.',
        'Auditoría combinada web + señales sociales (pedidos por DM) para el pipeline MinuFlow.',
        'Borradores de outreach por Gmail/WhatsApp con revisión humana antes de cualquier contacto.',
      ],
      en: [
        'Same pipeline as the web kit: search → social-audit → sample-posts / content-calendar → publish → qualify → outreach.',
        'Sales assets already built: per-business sample posts and generated calendars published as previews.',
        'Identical CSV contract to the web kit — a format or rule change lands in both kits at once.',
        'Combined web + social signals audit (DM orders) feeding the MinuFlow pipeline.',
        'Gmail/WhatsApp outreach drafts with human review before any contact.',
      ],
      pt: [
        'Mesmo pipeline do web kit: search → social-audit → sample-posts / content-calendar → publish → qualify → outreach.',
        'Peças de venda já construídas: posts de exemplo e calendários gerados por negócio, publicados como previews.',
        'Contrato CSV idêntico ao web kit — mudança de formato ou regra cai nos dois kits ao mesmo tempo.',
        'Auditoria combinada web + sinais sociais (pedidos por DM) alimentando o pipeline MinuFlow.',
        'Rascunhos de outreach por Gmail/WhatsApp com revisão humana antes de qualquer contato.',
      ],
    },
    highlights: {
      es: ['Piezas de venta pre-construidas', 'CSV compartido con web-kit', 'Calendarios de contenido'],
      en: ['Pre-built sales assets', 'Shared CSV with web kit', 'Content calendars'],
      pt: ['Peças de venda pré-construídas', 'CSV compartilhado com web kit', 'Calendários de conteúdo'],
    },
  },
  'flow-apps': {
    slug: 'flow-apps',
    role: { es: 'Mobile · arquitectura', en: 'Mobile · architecture', pt: 'Mobile · arquitetura' },
    problem: {
      es: 'Cada app móvil nueva empezaba de cero: distinta estructura, distinto manejo de estado y diseño improvisado — sin forma de sacar un producto nuevo en días.',
      en: 'Every new mobile app started from scratch: different structure, different state management and improvised design — no way to ship a new product in days.',
      pt: 'Cada app móvel nova começava do zero: estrutura diferente, gerenciamento de estado diferente e design improvisado — sem forma de lançar um produto novo em dias.',
    },
    solution: {
      es: [
        'Cinco moldes de producto con anatomía canónica: domains/<d>/ con contract.dart como única superficie pública + shared/ui + app/ de wiring.',
        'Stack fijo: Flutter/Dart + Cubit (flutter_bloc), Firebase, RevenueCat/razorpay, flutter_dotenv para secretos.',
        'Design system por app en src/shared/ui/theme/ con google_fonts.',
        'IDs nativos com.teradevs.* y keystore de upload único con firma release por key.properties.',
        'Estado legacy acotado: GetX/Provider/Riverpod solo dentro de sus dominios; código nuevo siempre Cubit.',
      ],
      en: [
        'Five product molds with canonical anatomy: domains/<d>/ with contract.dart as the only public surface + shared/ui + app/ wiring.',
        'Fixed stack: Flutter/Dart + Cubit (flutter_bloc), Firebase, RevenueCat/razorpay, flutter_dotenv for secrets.',
        'Per-app design system in src/shared/ui/theme/ with google_fonts.',
        'com.teradevs.* native IDs and a single upload keystore with release signing via key.properties.',
        'Contained legacy state: GetX/Provider/Riverpod only inside their domains; new code is always Cubit.',
      ],
      pt: [
        'Cinco moldes de produto com anatomia canônica: domains/<d>/ com contract.dart como única superfície pública + shared/ui + app/ de wiring.',
        'Stack fixo: Flutter/Dart + Cubit (flutter_bloc), Firebase, RevenueCat/razorpay, flutter_dotenv para segredos.',
        'Design system por app em src/shared/ui/theme/ com google_fonts.',
        'IDs nativos com.teradevs.* e keystore de upload único com assinatura release via key.properties.',
        'Estado legacy contido: GetX/Provider/Riverpod só dentro de seus domínios; código novo sempre Cubit.',
      ],
    },
    highlights: {
      es: ['5 moldes de producto', 'Una anatomía, un stack', 'Firma release unificada'],
      en: ['5 product molds', 'One anatomy, one stack', 'Unified release signing'],
      pt: ['5 moldes de produto', 'Uma anatomia, um stack', 'Assinatura release unificada'],
    },
  },
};
