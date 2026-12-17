import { SiteLanguage } from '../../shared/i18n/site-language';
import { inject, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section id="inicio" aria-labelledby="hero-title" class="min-h-screen flex items-center justify-center bg-brand-dark text-white px-6 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24">
      <div class="max-w-5xl text-center">
        <p class="text-xs sm:text-sm font-semibold tracking-wide text-slate-400 mb-4 sm:mb-6">
          {{ language.text('Automatización · CRM · Integraciones · Dashboards') }}
        </p>
        <h1 id="hero-title" class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight leading-tight">
          {{ language.text('Menos tareas manuales.') }}
          <span class="block text-brand-signal">{{ language.text('Más tiempo para tu negocio.') }}</span>
        </h1>
        <p class="text-base sm:text-xl text-slate-300 mb-6 sm:mb-10 max-w-3xl mx-auto leading-relaxed">
          {{ language.text('Conecto tus herramientas, organizo tu seguimiento comercial y transformo tus datos en información útil para decidir. Soluciones pensadas para la forma en que trabaja tu equipo.') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a [attr.href]="language.link('/') + '#contacto'" class="inline-flex items-center justify-center gap-3 bg-brand-signal text-brand-signal-ink px-7 py-3.5 rounded-full font-semibold hover:bg-brand-signal-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-signal">
            {{ language.text('Conversemos sobre tu proceso') }}
            <span aria-hidden="true">→</span>
          </a>
          <a [routerLink]="language.link('/')" fragment="demos" class="border border-slate-600 px-7 py-3.5 rounded-full font-medium hover:border-slate-400 hover:bg-slate-800/50 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
            {{ language.text('Explorar demos') }}
          </a>
        </div>
        <p class="mt-6 text-sm text-slate-400">{{ language.text('Empecemos por el proceso que hoy te quita más tiempo.') }}</p>
      </div>
    </section>
  `
})
export class HeroComponent {
  readonly language = inject(SiteLanguage);}
