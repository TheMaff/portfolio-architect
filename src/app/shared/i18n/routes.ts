/** Existing Spanish URLs remain stable. English URLs are independently shareable. */
export const EN_PATHS: Readonly<Record<string, string>> = {
  '/': '/en',
  '/demos/seguimiento-comercial': '/en/demos/sales-pipeline',
  '/demos/dashboard-comercial': '/en/demos/sales-dashboard',
  '/demos/formulario-crm-hoja': '/en/demos/form-crm-spreadsheet'
};
export const ES_PATHS = Object.fromEntries(Object.entries(EN_PATHS).map(([es, en]) => [en, es]));
export const isEnglishPath = (path: string) => /^\/en(?:\/|$)/.test(path);
