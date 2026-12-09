import { Injectable, inject } from '@angular/core';
import { ENGLISH_COPY } from './english-copy';
import { Router, UrlTree } from '@angular/router';
import { EN_PATHS, ES_PATHS, isEnglishPath } from './routes';

@Injectable({ providedIn: 'root' })
export class SiteLanguage {
  private readonly router = inject(Router);

  private get url() { return this.router.parseUrl(this.router.url); }
  private get path(): string {
    return '/' + (this.url.root.children['primary']?.segments.map(segment => segment.path).join('/') ?? '');
  }

  get isEnglish(): boolean { return isEnglishPath(this.path); }
  get home(): string { return this.isEnglish ? '/en' : '/'; }
  alternateLink(): UrlTree {
    const path = this.isEnglish ? ES_PATHS[this.path] ?? '/' : EN_PATHS[this.path] ?? '/en';
    return this.router.createUrlTree([path], {
      queryParams: this.url.queryParams,
      fragment: this.url.fragment ?? undefined
    });
  }

  link(spanishPath: string): string {
    return this.isEnglish ? EN_PATHS[spanishPath] ?? spanishPath : spanishPath;
  }

  choose(spanish: string, english: string): string {
    return this.isEnglish ? english : spanish;
  }

  text<T>(value: T): T | string {
    if (!this.isEnglish || typeof value !== 'string') return value;
    const key = value.trim().replace(/\s+/g, ' ');
    if (Object.hasOwn(ENGLISH_COPY, key)) return ENGLISH_COPY[key];
    for (const [pattern, english] of DYNAMIC_COPY) {
      if (pattern.test(key)) {
        const translatedPart = (part: string) => Object.keys(ENGLISH_COPY)
          .find(source => source.toLocaleLowerCase('es-CL') === part.toLocaleLowerCase('es-CL'));
        const match = key.match(pattern)!;
        const parts = pattern.source.includes('Etapa actualizada') || pattern.source.includes('Nueva consulta por') || pattern.source.includes('Consulta recibida desde')
          ? [1, 2, 3]
          : pattern.source.includes('Ver oportunidad') ? [2] : pattern.source.includes('actualizado por correo') ? [3] : [];
        return english.replace(/\$(\d)/g, (_, index: string) => {
          const value = match[+index];
          const source = parts.includes(+index) && value ? translatedPart(value) : undefined;
          return source ? ENGLISH_COPY[source].toLowerCase() : value ?? '';
        });
      }
    }
    return value;
  }
}

// Translate demo status templates without changing names, identifiers, or demo state.
const DYNAMIC_COPY: ReadonlyArray<readonly [RegExp, string]> = [
  [/^Ver oportunidad de (.+?), etapa (.+)$/, 'View opportunity for $1, stage $2'],
  [/^Ver oportunidad de (.+)$/, 'View opportunity for $1'],
  [/^Consulta recibida desde (.+)\.$/, 'Inquiry received via $1.'],
  [/^Responsable asignado: (.+), según el servicio solicitado\.$/, 'Assigned to $1 based on the requested service.'],
  [/^Nueva consulta por (.+) desde (.+)\. Correo duplicado: se conserva la oportunidad, su responsable y su etapa\.$/, 'New $1 inquiry via $2. Duplicate email: opportunity, owner and stage kept.'],
  [/^Este correo ya tiene una oportunidad\. Se agregó la consulta al historial de (.+), sin crear un duplicado ni cambiar su etapa\.$/, 'An opportunity already uses this email. The inquiry was added to the activity for $1 without creating a duplicate or changing its stage.'],
  [/^Oportunidad creada y asignada a (.+)\. Próxima acción: enviar primer contacto hoy\.$/, 'Opportunity created and assigned to $1. Next action: make initial contact today.'],
  [/^Etapa actualizada a (.+?)\. Próxima acción: (.+) \((.+)\)\.$/, 'Stage updated to $1. Next action: $2 ($3).'],
  [/^Contacto (.+?) actualizado por correo\. Se conservan responsable \((.+?)\) y etapa \((.+?)\)\.$/, 'Contact $1 updated by email. Owner ($2) and stage ($3) kept.'],
  [/^Contacto (.+?) creado y asignado a (.+)\.$/, 'Contact $1 created and assigned to $2.'],
  [/^Fila de (.+?) actualizada por ID del CRM, sin duplicarla\.$/, 'Row for $1 updated by CRM ID without creating a duplicate.'],
  [/^Fila de (.+?) creada con los mismos datos que el CRM\.$/, 'Row created for $1 using the CRM data.']
];
