import { RenderMode, ServerRoute } from '@angular/ssr';

import { EN_PATHS } from './shared/i18n/routes';

// Netlify serves these files directly; no server runtime or paid rendering is required.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'demos/seguimiento-comercial', renderMode: RenderMode.Prerender },
  { path: 'demos/dashboard-comercial', renderMode: RenderMode.Prerender },
  { path: 'demos/formulario-crm-hoja', renderMode: RenderMode.Prerender },
  ...Object.values(EN_PATHS).map(path => ({ path: path.slice(1), renderMode: RenderMode.Prerender as const })),
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client }
];
