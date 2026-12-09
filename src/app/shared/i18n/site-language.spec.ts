import { TestBed } from '@angular/core/testing';
import { DefaultUrlSerializer, Router } from '@angular/router';
import { SiteLanguage } from './site-language';

describe('SiteLanguage', () => {
  const parser = new DefaultUrlSerializer();
  let url: string;
  let router: Pick<Router, 'url' | 'parseUrl' | 'createUrlTree'>;
  let service: SiteLanguage;

  beforeEach(() => {
    router = {
      get url() { return url; },
      parseUrl: value => parser.parse(value),
      createUrlTree: (commands, extras) => {
        const tree = parser.parse(String(commands[0]));
        tree.fragment = extras?.fragment ?? null;
        tree.queryParams = extras?.queryParams ?? {};
        return tree;
      }
    };
    TestBed.configureTestingModule({ providers: [{ provide: Router, useValue: router }] });
    service = TestBed.inject(SiteLanguage);
  });

  it('switches from the Spanish demo to its matching English route and retains the fragment', () => {
    url = '/demos/formulario-crm-hoja/?mode=test#integration-submit';
    expect(service.isEnglish).toBeFalse();
    expect(parser.serialize(service.alternateLink())).toBe('/en/demos/form-crm-spreadsheet?mode=test#integration-submit');
  });

  it('switches back from the English demo without returning to the homepage', () => {
    url = '/en/demos/sales-dashboard/#dashboard-opportunity-detail';
    expect(service.isEnglish).toBeTrue();
    expect(parser.serialize(service.alternateLink())).toBe('/demos/dashboard-comercial#dashboard-opportunity-detail');
    expect(service.link('/')).toBe('/en');
  });

  it('translates UI copy and retains names, identifiers and values', () => {
    url = '/en';
    expect(service.text('Soluciones')).toBe('Solutions');
    expect(service.text('Valentina Ríos')).toBe('Valentina Ríos');
    expect(service.text('Fila de CRM-3 creada con los mismos datos que el CRM.')).toBe('Row created for CRM-3 using the CRM data.');
    expect(service.text(5)).toBe(5);
  });
});
