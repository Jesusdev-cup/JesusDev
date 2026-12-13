import type { Lang } from '../i18n/ui';

export interface Job {
  company: string;
  period: Record<Lang, string>;
  role: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const jobs: Job[] = [
  {
    company: 'TeraDEvs',
    period: { es: '2025 — Presente', en: '2025 — Present', pt: '2025 — Presente' },
    role: {
      es: 'Desarrollador Full-stack & Producto',
      en: 'Full-stack & Product Developer',
      pt: 'Desenvolvedor Full-stack & Produto',
    },
    description: {
      es: 'Línea de productos propios: kits de prospección comercial (teradev-web / teradev-social) con scraping, auditorías y previews generados; MinuFlow, SaaS multi-tenant de menús QR y pedidos sin comisiones (React + Astro + NestJS + PostgreSQL + Flutter); y moldes de apps Flutter listos para publicar. Todo con el método yohacase.',
      en: 'In-house product line: sales prospecting kits (teradev-web / teradev-social) with scraping, audits and generated previews; MinuFlow, a multi-tenant QR menu & commission-free ordering SaaS (React + Astro + NestJS + PostgreSQL + Flutter); and publish-ready Flutter app molds. All built with the yohacase method.',
      pt: 'Linha de produtos próprios: kits de prospecção comercial (teradev-web / teradev-social) com scraping, auditorias e previews gerados; MinuFlow, SaaS multi-tenant de cardápio QR e pedidos sem comissão (React + Astro + NestJS + PostgreSQL + Flutter); e moldes de apps Flutter prontos para publicar. Tudo com o método yohacase.',
    },
  },
  {
    company: 'Ash River Collective',
    period: { es: '2023 — Presente', en: '2023 — Present', pt: '2023 — Presente' },
    role: {
      es: 'Desarrollador de Software & Analista',
      en: 'Software Developer & Analyst',
      pt: 'Desenvolvedor de Software & Analista',
    },
    description: {
      es: 'Desarrollo integral de la intranet corporativa y el panel interno con plugins de WordPress a medida (clientportal.ashrivercollective.com). Arquitectura e implementación del sistema web para Braintree. Soluciones modulares de gestión documental, control de usuarios y automatización operativa.',
      en: 'End-to-end development of the corporate intranet and internal panel with custom WordPress plugins (clientportal.ashrivercollective.com). Architecture and implementation of the Braintree web system. Modular solutions for document management, user control and operational automation.',
      pt: 'Desenvolvimento completo da intranet corporativa e do painel interno com plugins de WordPress sob medida (clientportal.ashrivercollective.com). Arquitetura e implementação do sistema web para Braintree. Soluções modulares de gestão documental, controle de usuários e automação operacional.',
    },
  },
  {
    company: 'Automate Your Life · RippedCFO',
    period: { es: '2023 — Presente', en: '2023 — Present', pt: '2023 — Presente' },
    role: {
      es: 'Desarrollador Web Frontend & React',
      en: 'Frontend & React Developer',
      pt: 'Desenvolvedor Frontend & React',
    },
    description: {
      es: 'Desarrollo y maquetación interactiva en React para la plataforma principal de AYL (ayltoday.com). Construcción del sitio corporativo de servicios financieros RippedCFO (rippedcfo.us). Integración de interfaces modernas con APIs REST y servicios de automatización de flujos.',
      en: 'Interactive React development and markup for the main AYL platform (ayltoday.com). Built the RippedCFO financial-services corporate site (rippedcfo.us). Integrated modern interfaces with REST APIs and workflow automation services.',
      pt: 'Desenvolvimento e marcação interativa em React para a plataforma principal da AYL (ayltoday.com). Construção do site corporativo de serviços financeiros RippedCFO (rippedcfo.us). Integração de interfaces modernas com APIs REST e serviços de automação de fluxos.',
    },
  },
  {
    company: 'CCO — Conocimiento Corporativo',
    period: { es: 'Proyectos institucionales', en: 'Institutional projects', pt: 'Projetos institucionais' },
    role: {
      es: 'Desarrollador Web & Administrador',
      en: 'Web Developer & Administrator',
      pt: 'Desenvolvedor Web & Administrador',
    },
    description: {
      es: 'Desarrollo y mantenimiento de plataformas web institucionales y educativas en WordPress para CESDE (cesde.edu.co) y la Universidad EAFIT (eafit.edu.co). Optimización de rendimiento, bases de datos MySQL y seguridad del sitio.',
      en: 'Built and maintained institutional and educational WordPress platforms for CESDE (cesde.edu.co) and Universidad EAFIT (eafit.edu.co). Performance optimization, MySQL databases and site security.',
      pt: 'Desenvolvimento e manutenção de plataformas web institucionais e educacionais em WordPress para CESDE (cesde.edu.co) e a Universidad EAFIT (eafit.edu.co). Otimização de desempenho, bancos de dados MySQL e segurança do site.',
    },
  },
  {
    company: 'Freelance',
    period: { es: 'Continuo', en: 'Ongoing', pt: 'Contínuo' },
    role: {
      es: 'Analista de Sistemas & Proyectos Personales',
      en: 'Systems Analyst & Personal Projects',
      pt: 'Analista de Sistemas & Projetos Pessoais',
    },
    description: {
      es: 'Diseño e implementación de demos interactivos y plantillas web. Configuración de bases de datos locales e integraciones con n8n/Make para automatización comercial.',
      en: 'Design and implementation of interactive demos and web templates. Local database setup and n8n/Make integrations for business automation.',
      pt: 'Design e implementação de demos interativos e templates web. Configuração de bancos de dados locais e integrações com n8n/Make para automação comercial.',
    },
  },
];
