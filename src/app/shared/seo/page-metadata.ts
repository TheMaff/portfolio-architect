export const SITE_URL = 'https://themaff.netlify.app';
export const SOCIAL_IMAGE_URL = `${SITE_URL}/assets/the-maff-social.png`;

/** Match Netlify's directory URLs while keeping Angular route paths unchanged. */
export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '') + '/'}`;
}

export interface PageMetadata {
  title: string;
  description: string;
  /** A fixed public path keeps query strings and demo state out of canonical URLs. */
  path: string;
  noindex?: boolean;
}

export const PAGE_METADATA = {
  home: {
    title: 'The Maff | Automatización, CRM e integraciones para empresas',
    description: 'Automatización de procesos, CRM, integraciones y dashboards para equipos comerciales y operativos. Conecta tus herramientas y reduce el trabajo manual con The Maff.',
    path: '/'
  },
  capture: {
    title: 'Demo de captación y seguimiento comercial | The Maff',
    description: 'Prueba un flujo de captación y seguimiento comercial: registra consultas, organiza oportunidades y define próximas acciones con datos ficticios en esta demo de The Maff.',
    path: '/demos/seguimiento-comercial'
  },
  dashboard: {
    title: 'Demo de dashboard comercial | The Maff',
    description: 'Explora un dashboard comercial con datos ficticios. Filtra ventas, oportunidades, responsables y canales para entender los indicadores de tu equipo con The Maff.',
    path: '/demos/dashboard-comercial'
  },
  integration: {
    title: 'Demo de integración: formulario, CRM y hoja de cálculo | The Maff',
    description: 'Prueba cómo una consulta actualiza un CRM y una hoja de cálculo. Simula validaciones, errores y reintentos con datos ficticios en esta demo de integración de The Maff.',
    path: '/demos/formulario-crm-hoja'
  },
  notFound: {
    title: 'Página no encontrada | The Maff',
    description: 'La página que buscas no está disponible. Vuelve a The Maff para explorar los servicios de automatización, CRM, integraciones y dashboards.',
    path: '/404',
    noindex: true
  }
} satisfies Record<string, PageMetadata>;

export const EN_PAGE_METADATA = {
  home: {
    title: 'The Maff | Workflow Automation, CRM & Business Integrations',
    description: 'Reduce manual work with workflow automation, CRM integrations and dashboards built for sales and operations teams.',
    path: '/en'
  },
  capture: {
    title: 'Sales Pipeline & Lead Tracking Demo | The Maff',
    description: 'Try a sales workflow that captures inquiries, organizes opportunities and plans follow-ups using sample data.',
    path: '/en/demos/sales-pipeline'
  },
  dashboard: {
    title: 'Sales Dashboard Demo | The Maff',
    description: 'Explore a sales dashboard with sample data. Filter opportunities by date, owner and channel to see how your metrics change.',
    path: '/en/demos/sales-dashboard'
  },
  integration: {
    title: 'Form, CRM & Spreadsheet Integration Demo | The Maff',
    description: 'See how one inquiry updates a CRM and spreadsheet. Try validation, simulated errors and retries with sample data.',
    path: '/en/demos/form-crm-spreadsheet'
  }
} satisfies Record<string, PageMetadata>;
