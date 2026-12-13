import type { Lang } from '../i18n/ui';

export interface Service {
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export const services: Service[] = [
  {
    title: { es: 'Plugins de WordPress a medida', en: 'Custom WordPress plugins', pt: 'Plugins de WordPress sob medida' },
    desc: {
      es: 'Sistemas internos con módulos por dominio, REST API segura y diagnósticos integrados — no plugins desechables.',
      en: 'Internal systems with domain modules, secure REST API and built-in diagnostics — not throwaway plugins.',
      pt: 'Sistemas internos com módulos por domínio, REST API segura e diagnósticos integrados — não plugins descartáveis.',
    },
  },
  {
    title: { es: 'Intranets y portales de cliente', en: 'Intranets & client portals', pt: 'Intranets e portais de cliente' },
    desc: {
      es: 'Acceso por empresa, documentos, tickets, onboarding y auditoría — sobre WordPress.',
      en: 'Per-company access, documents, tickets, onboarding and auditing — on WordPress.',
      pt: 'Acesso por empresa, documentos, tickets, onboarding e auditoria — sobre WordPress.',
    },
  },
  {
    title: { es: 'Frontends en React', en: 'React frontends', pt: 'Frontends em React' },
    desc: {
      es: 'Interfaces modernas conectadas a tus APIs y servicios existentes, con i18n incluido.',
      en: 'Modern interfaces wired to your existing APIs and services, i18n included.',
      pt: 'Interfaces modernas conectadas às suas APIs e serviços existentes, com i18n incluído.',
    },
  },
  {
    title: { es: 'Integraciones y APIs', en: 'Integrations & APIs', pt: 'Integrações e APIs' },
    desc: {
      es: 'Gmail, Drive, Calendar, OAuth 2.0, pasarelas de pago y sincronización de datos entre sistemas.',
      en: 'Gmail, Drive, Calendar, OAuth 2.0, payment gateways and data sync across systems.',
      pt: 'Gmail, Drive, Calendar, OAuth 2.0, gateways de pagamento e sincronização de dados entre sistemas.',
    },
  },
  {
    title: { es: 'Automatización de procesos', en: 'Process automation', pt: 'Automação de processos' },
    desc: {
      es: 'n8n, Make y Apps Script: flujos observables con logs, health checks y alertas — nada de magia.',
      en: 'n8n, Make and Apps Script: observable flows with logs, health checks and alerts — no magic.',
      pt: 'n8n, Make e Apps Script: fluxos observáveis com logs, health checks e alertas — nada de mágica.',
    },
  },
  {
    title: { es: 'Extensiones de navegador', en: 'Browser extensions', pt: 'Extensões de navegador' },
    desc: {
      es: 'Chrome/Edge MV3 con permisos mínimos que llevan tu producto directo al navegador del usuario.',
      en: 'Chrome/Edge MV3 with minimal permissions bringing your product into the user\u2019s browser.',
      pt: 'Chrome/Edge MV3 com permissões mínimas que levam seu produto direto ao navegador do usuário.',
    },
  },
  {
    title: { es: 'SaaS a medida', en: 'Custom SaaS', pt: 'SaaS sob medida' },
    desc: {
      es: 'De la landing al backend multi-tenant: auth con roles, realtime por WebSockets, billing y métricas de uso.',
      en: 'From landing page to multi-tenant backend: role-based auth, WebSocket realtime, billing and usage metrics.',
      pt: 'Da landing ao backend multi-tenant: auth com papéis, realtime por WebSockets, billing e métricas de uso.',
    },
  },
  {
    title: { es: 'Apps móviles (Flutter)', en: 'Mobile apps (Flutter)', pt: 'Apps móveis (Flutter)' },
    desc: {
      es: 'Bases de producto iOS/Android con dominios modulares — listas para firmar y publicar en Play Store y Amazon.',
      en: 'iOS/Android product bases with modular domains — ready to sign and publish on Play Store and Amazon.',
      pt: 'Bases de produto iOS/Android com domínios modulares — prontas para assinar e publicar na Play Store e Amazon.',
    },
  },
];

export const companies: string[] = [
  'Ash River Collective',
  'Automate Your Life',
  'RippedCFO',
  'CESDE',
  'Universidad EAFIT',
  'TeraDEvs',
];
