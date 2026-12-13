import type { Lang } from '../i18n/ui';

export interface Project {
  name: string;
  kind: Record<Lang, string>;
  status: 'prod' | 'dev';
  description: Record<Lang, string>;
  tags: string[];
  links?: { label: Record<Lang, string>; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'arc-intranet',
    kind: { es: 'Plugin de WordPress', en: 'WordPress plugin', pt: 'Plugin de WordPress' },
    status: 'prod',
    description: {
      es: 'Intranet y portal de cliente sobre WordPress: inicio de sesión con Google OAuth con páginas de error brandeadas, sincronización bidireccional con Gmail (espejo de bandeja, archivar, borrar, mover), proxy de Drive y Calendar, tickets, matriz de permisos por empresa, onboarding de usuarios externos y auditoría de accesos.',
      en: 'Intranet and client portal on WordPress: Google OAuth sign-in with branded error pages, bidirectional Gmail sync (inbox mirror, archive, delete, move), Drive & Calendar proxy, ticketing, per-company permission matrix, external-user onboarding and access auditing.',
      pt: 'Intranet e portal de cliente sobre WordPress: login com Google OAuth com páginas de erro personalizadas, sincronização bidirecional com Gmail (espelho da caixa de entrada, arquivar, excluir, mover), proxy de Drive e Calendar, tickets, matriz de permissões por empresa, onboarding de usuários externos e auditoria de acessos.',
    },
    tags: ['PHP', 'WordPress', 'REST API', 'OAuth 2.0', 'Gmail API', 'Security'],
  },
  {
    name: 'arc-time-clock',
    kind: { es: 'Plugin de WordPress', en: 'WordPress plugin', pt: 'Plugin de WordPress' },
    status: 'prod',
    description: {
      es: 'Control horario de empleados de punta a punta: entrada/salida con pausa y cambio de tarea, reportes EOD con autoguardado de borradores, vacaciones, turnos y festivos, revisión de timesheets y una API REST idempotente con rate limiting por usuario.',
      en: 'End-to-end employee time tracking: clock in/out with pause and task switching, EOD reports with draft autosave, leave requests, shifts and holidays, timesheet review, and an idempotent REST API with per-user rate limiting.',
      pt: 'Controle de ponto de funcionários de ponta a ponta: entrada/saída com pausa e troca de tarefa, relatórios EOD com salvamento automático de rascunhos, férias, turnos e feriados, revisão de timesheets e uma API REST idempotente com rate limiting por usuário.',
    },
    tags: ['PHP', 'REST API', 'MySQL / SQLite', 'WP Cron', 'Idempotency'],
  },
  {
    name: 'ix-projects',
    kind: { es: 'Plugin de WordPress', en: 'WordPress plugin', pt: 'Plugin de WordPress' },
    status: 'prod',
    description: {
      es: 'Gestión de proyectos y tareas multi-empresa: tableros, control de acceso por compañía, notificaciones, crons de recordatorios con health tracking, enlaces de aprobación y exportaciones.',
      en: 'Multi-company project & task management: boards, per-company access control, notifications, reminder crons with health tracking, approval links and exports.',
      pt: 'Gestão de projetos e tarefas multi-empresa: quadros, controle de acesso por empresa, notificações, crons de lembretes com health tracking, links de aprovação e exportações.',
    },
    tags: ['PHP', 'WordPress', 'REST API', 'Cron health'],
  },
  {
    name: 'arc-time-clock-extension',
    kind: { es: 'Extensión de navegador', en: 'Browser extension', pt: 'Extensão de navegador' },
    status: 'dev',
    description: {
      es: 'Extensión Chrome/Edge (MV3) del time clock: badge con temporizador en vivo, popup stale-while-revalidate, cola offline con dedup por request-id, notificaciones clicables y atajo Ctrl+Shift+Y — reutiliza la sesión del portal, sin login extra.',
      en: 'Chrome/Edge (MV3) extension for the time clock: live timer badge, stale-while-revalidate popup, offline queue with request-id dedup, clickable notifications and a Ctrl+Shift+Y quick toggle — rides the portal session, no extra login.',
      pt: 'Extensão Chrome/Edge (MV3) do controle de ponto: badge com cronômetro ao vivo, popup stale-while-revalidate, fila offline com dedup por request-id, notificações clicáveis e atalho Ctrl+Shift+Y — reutiliza a sessão do portal, sem login extra.',
    },
    tags: ['JavaScript', 'Chrome MV3', 'Service Worker', 'Offline-first'],
  },
  {
    name: 'arc-starter-templates',
    kind: { es: 'Plugin de WordPress + repo de demos', en: 'WordPress plugin + demo repo', pt: 'Plugin de WordPress + repo de demos' },
    status: 'prod',
    description: {
      es: 'Importador de un clic: convierte cualquier demo del repo en páginas reales de WordPress — contenedores de Elementor o bloques nativos de Gutenberg — con imágenes en la Media Library, menús y portada configurados. Wizard paso a paso con progreso en vivo, dry-run y reset. El payload (manifest, documentos, imágenes) vive en el repo y se descarga bajo demanda: 16 demos, 106 páginas listas.',
      en: 'One-click importer: turns any demo in the repo into real WordPress pages — Elementor containers or native Gutenberg blocks — with images in the Media Library, menus assigned and the front page set. Step-by-step wizard with live progress, dry-run and reset. The payload (manifest, documents, images) lives in the repo and downloads on demand: 16 demos, 106 ready-made pages.',
      pt: 'Importador de um clique: transforma qualquer demo do repo em páginas reais de WordPress — containers de Elementor ou blocos nativos do Gutenberg — com imagens na Media Library, menus e página inicial configurados. Wizard passo a passo com progresso ao vivo, dry-run e reset. O payload (manifest, documentos, imagens) vive no repo e é baixado sob demanda: 16 demos, 106 páginas prontas.',
    },
    tags: ['PHP', 'WordPress', 'Elementor', 'Gutenberg', 'Tailwind', 'GitHub Pages'],
    links: [
      {
        label: { es: 'Sitio demo ↗', en: 'Demo site ↗', pt: 'Site demo ↗' },
        href: 'https://ops147.github.io/tema/',
      },
      {
        label: { es: 'Repositorio ↗', en: 'Repository ↗', pt: 'Repositório ↗' },
        href: 'https://github.com/ops147/tema',
      },
    ],
  },
  {
    name: 'karibase',
    kind: { es: 'Framework CSS + docs', en: 'CSS framework + docs', pt: 'Framework CSS + docs' },
    status: 'prod',
    description: {
      es: 'Framework CSS propio para paneles de administración y bots flotantes: componentes, utilidades, modo oscuro nativo y 12 presets de tema en una sola hoja de estilos con capas de cascada — JS opcional, más su sitio de documentación en Astro.',
      en: 'In-house CSS framework for admin dashboards and floating bots: components, utilities, native dark mode and 12 theme presets in a single cascade-layered stylesheet — optional JS, plus its Astro-built documentation site.',
      pt: 'Framework CSS próprio para painéis administrativos e bots flutuantes: componentes, utilitários, modo escuro nativo e 12 presets de tema em uma única folha de estilos com cascade layers — JS opcional, mais seu site de documentação em Astro.',
    },
    tags: ['CSS', 'JavaScript', 'Astro', 'Design system'],
    links: [
      {
        label: { es: 'Sitio web ↗', en: 'Live site ↗', pt: 'Site ↗' },
        href: 'https://jesusdev-cup.github.io/karibase/',
      },
      {
        label: { es: 'Repositorio ↗', en: 'Repository ↗', pt: 'Repositório ↗' },
        href: 'https://github.com/Jesusdev-cup/karibase',
      },
    ],
  },
  {
    name: 'lienzo-astra',
    kind: { es: 'Tema de WordPress', en: 'WordPress theme', pt: 'Tema de WordPress' },
    status: 'prod',
    description: {
      es: 'Tema ligero derivado de Hello Elementor con Customizer estilo Astra: paletas globales, tipografía y layouts, 3 widgets de Elementor propios, 8 block patterns, dark mode, controles de WooCommerce, hardening de SEO y rendimiento e integración nativa con ARC Starter Templates.',
      en: 'Lightweight theme derived from Hello Elementor with an Astra-style Customizer: global palettes, typography and layouts, 3 custom Elementor widgets, 8 block patterns, dark mode, WooCommerce controls, SEO/performance hardening, and native integration with ARC Starter Templates.',
      pt: 'Tema leve derivado do Hello Elementor com Customizer estilo Astra: paletas globais, tipografia e layouts, 3 widgets próprios de Elementor, 8 block patterns, modo escuro, controles de WooCommerce, hardening de SEO e performance e integração nativa com ARC Starter Templates.',
    },
    tags: ['PHP', 'WordPress', 'Elementor', 'theme.json', 'WooCommerce'],
    links: [
      {
        label: { es: 'Ficha del tema ↗', en: 'Theme page ↗', pt: 'Página do tema ↗' },
        href: 'https://ops147.github.io/tema/theme.html',
      },
    ],
  },
  {
    name: 'minuflow',
    kind: { es: 'SaaS multi-tenant', en: 'Multi-tenant SaaS', pt: 'SaaS multi-tenant' },
    status: 'prod',
    description: {
      es: 'Menú QR + pedidos sin comisiones para restaurantes: app React (menú público, panel, admin SaaS y vista driver), web de marketing en Astro, backend NestJS + Prisma + PostgreSQL con JWT access/refresh y realtime por socket.io, y app Flutter en migración a REST. Roles de staff, comandas POS, billing por restaurante y métricas DAU/WAU/MAU.',
      en: 'QR menu + commission-free ordering for restaurants: React app (public menu, dashboard, SaaS admin and driver view), Astro marketing site, NestJS + Prisma + PostgreSQL backend with access/refresh JWT and socket.io realtime, plus a Flutter app migrating to REST. Staff roles, POS tickets, per-restaurant billing and DAU/WAU/MAU metrics.',
      pt: 'Cardápio QR + pedidos sem comissão para restaurantes: app React (cardápio público, painel, admin SaaS e visão do entregador), site de marketing em Astro, backend NestJS + Prisma + PostgreSQL com JWT access/refresh e realtime via socket.io, mais app Flutter migrando para REST. Papéis de staff, comandas POS, billing por restaurante e métricas DAU/WAU/MAU.',
    },
    tags: ['React', 'NestJS', 'Prisma', 'PostgreSQL', 'socket.io', 'Flutter', 'Astro'],
    links: [
      {
        label: { es: 'Sitio web ↗', en: 'Live site ↗', pt: 'Site ↗' },
        href: 'https://minuflow.web.app',
      },
      {
        label: { es: 'App ↗', en: 'App ↗', pt: 'App ↗' },
        href: 'https://minuflow-app.web.app',
      },
    ],
  },
  {
    name: 'teradev-web-kit',
    kind: { es: 'Kit de prospección comercial', en: 'Sales prospecting kit', pt: 'Kit de prospecção comercial' },
    status: 'prod',
    description: {
      es: 'Pipeline de prospección local de punta a punta: búsqueda en Google Maps con Playwright, auditoría técnica de cada web, preview de redesign generado con Stitch y presets Karibase, publicación en Firebase Hosting, scoring de leads y borradores de outreach (Gmail/WhatsApp) — reanudable, idempotente y operable desde un panel web local o remoto.',
      en: 'End-to-end local prospecting pipeline: Google Maps search with Playwright, technical audit of each site, redesign preview generated with Stitch and Karibase presets, Firebase Hosting publishing, lead scoring and outreach drafts (Gmail/WhatsApp) — resumable, idempotent and operable from a local or remote web panel.',
      pt: 'Pipeline de prospecção local de ponta a ponta: busca no Google Maps com Playwright, auditoria técnica de cada site, preview de redesign gerado com Stitch e presets Karibase, publicação no Firebase Hosting, scoring de leads e rascunhos de outreach (Gmail/WhatsApp) — retomável, idempotente e operável por painel web local ou remoto.',
    },
    tags: ['Node.js', 'Playwright', 'cheerio', 'Stitch SDK', 'Firebase Hosting', 'CSV pipelines'],
    links: [
      {
        label: { es: 'Panel publicado ↗', en: 'Published panel ↗', pt: 'Painel publicado ↗' },
        href: 'https://teradevs-web.web.app',
      },
    ],
  },
  {
    name: 'teradev-social-kit',
    kind: { es: 'Kit de prospección para redes', en: 'Social prospecting kit', pt: 'Kit de prospecção para redes' },
    status: 'prod',
    description: {
      es: 'Gemelo del web-kit orientado a gestión de redes: auditoría de presencia social por negocio, sample posts y calendarios de contenido generados, scoring y pipeline CSV compartido, borradores de outreach y previews publicados en Firebase — mismo formato de datos y mismas reglas de negocio que el kit web.',
      en: 'Twin of the web kit focused on social media management: per-business social presence audits, generated sample posts and content calendars, shared CSV scoring and pipeline, outreach drafts and Firebase-published previews — same data format and business rules as the web kit.',
      pt: 'Gêmeo do web kit focado em gestão de redes sociais: auditoria de presença social por negócio, sample posts e calendários de conteúdo gerados, scoring e pipeline CSV compartilhado, rascunhos de outreach e previews publicados no Firebase — mesmo formato de dados e regras de negócio do kit web.',
    },
    tags: ['Node.js', 'Playwright', 'Content calendars', 'Firebase Hosting', 'CSV pipelines'],
    links: [
      {
        label: { es: 'Panel publicado ↗', en: 'Published panel ↗', pt: 'Painel publicado ↗' },
        href: 'https://teradevs-social.web.app',
      },
    ],
  },
  {
    name: 'flow-apps',
    kind: { es: 'Moldes de apps Flutter', en: 'Flutter app molds', pt: 'Moldes de apps Flutter' },
    status: 'dev',
    description: {
      es: 'Cinco moldes de producto móvil con la misma anatomía por dominios (contract.dart + shared/ui): ConnectFlow (social + suscripciones), DocuFlow (visor PDF), MarketFlow (ecommerce), FreshFlow (supermercado) y Food Delivery — stack fijo Flutter/Dart + Cubit + Firebase, IDs nativos com.teradevs.* y firma release unificada para Play Store y Amazon.',
      en: 'Five mobile product molds sharing the same domain anatomy (contract.dart + shared/ui): ConnectFlow (social + subscriptions), DocuFlow (PDF viewer), MarketFlow (ecommerce), FreshFlow (grocery) and Food Delivery — fixed Flutter/Dart + Cubit + Firebase stack, com.teradevs.* native IDs and unified release signing for Play Store and Amazon.',
      pt: 'Cinco moldes de produto móvel com a mesma anatomia por domínios (contract.dart + shared/ui): ConnectFlow (social + assinaturas), DocuFlow (visualizador PDF), MarketFlow (ecommerce), FreshFlow (supermercado) e Food Delivery — stack fixo Flutter/Dart + Cubit + Firebase, IDs nativos com.teradevs.* e assinatura release unificada para Play Store e Amazon.',
    },
    tags: ['Flutter', 'Dart', 'Cubit', 'Firebase', 'RevenueCat', 'Razorpay'],
  },
];

export const skillGroups: { key: string; items: string[] }[] = [
  {
    key: 'skills.backend',
    items: [
      'PHP 8.x',
      'WordPress (plugins/temas)',
      'Node.js · NestJS',
      'REST APIs',
      'PostgreSQL · Prisma',
      'MySQL · SQLite',
      'Supabase · PocketBase',
      'Golang (básico)',
    ],
  },
  {
    key: 'skills.frontend',
    items: ['JavaScript ES2022+', 'React', 'Flutter · Dart', 'HTML5 · CSS3', 'Tailwind', 'Chrome MV3'],
  },
  {
    key: 'skills.platforms',
    items: ['n8n · Make', 'Google Apps Script', 'Playwright', 'Firebase', 'Git', 'Figma', 'Laragon', 'Google APIs'],
  },
  {
    key: 'skills.practices',
    items: [
      'Security hardening',
      'Nonces & capabilities',
      'Rate limiting',
      'Idempotent APIs',
      'E2E QA suites',
      'i18n ES/EN',
    ],
  },
];
