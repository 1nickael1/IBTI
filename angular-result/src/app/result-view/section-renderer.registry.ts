import { Injectable, Type } from '@angular/core';
import { SectionTextComponent } from './sections/section-text.component';
import { SectionListComponent } from './sections/section-list.component';
import { SectionHighlightComponent } from './sections/section-highlight.component';
import { SectionCalloutComponent } from './sections/section-callout.component';
import { SectionFreetextComponent } from './sections/section-freetext.component';
import { SectionMetricComponent } from './sections/section-metric.component';
import { SectionUnknownComponent } from './sections/section-unknown.component';

/**
 * Fonte única para mapear tipo de seção → componente.
 * Novo tipo: adicione uma entrada aqui e crie o componente correspondente.
 */
const SECTION_ENTRIES: ReadonlyArray<{ type: string; component: Type<unknown> }> = [
  { type: 'text', component: SectionTextComponent },
  { type: 'list', component: SectionListComponent },
  { type: 'highlight', component: SectionHighlightComponent },
  { type: 'callout', component: SectionCalloutComponent },
  { type: 'freetext', component: SectionFreetextComponent },
  { type: 'metric', component: SectionMetricComponent },
];

/**
 * Lista explícita (sem `.map`) para o compilador Angular analisar `imports` estaticamente.
 * Ao adicionar tipo: inclua o componente aqui e uma entrada em `SECTION_ENTRIES`.
 */
export const SECTION_COMPONENT_IMPORTS = [
  SectionTextComponent,
  SectionListComponent,
  SectionHighlightComponent,
  SectionCalloutComponent,
  SectionFreetextComponent,
  SectionMetricComponent,
  SectionUnknownComponent,
] as const;

/**
 * Registro extensível (Strategy / registry): resolve qual componente renderizar por `section.type`.
 */
@Injectable({ providedIn: 'root' })
export class SectionRendererRegistry {
  private readonly byType = new Map<string, Type<unknown>>();

  constructor() {
    for (const { type, component } of SECTION_ENTRIES) {
      this.byType.set(type, component);
    }
  }

  /** Permite registrar tipos em runtime (ex.: plugins, testes). */
  register(type: string, component: Type<unknown>): void {
    this.byType.set(type, component);
  }

  unregister(type: string): void {
    this.byType.delete(type);
  }

  /**
   * Aceita `unknown` porque itens de `sections` podem ser primitivos ou objetos malformados
   * antes de qualquer validação no pipeline de dados.
   */
  resolve(section: unknown): Type<unknown> {
    if (!section || typeof section !== 'object') {
      return SectionUnknownComponent;
    }
    const t = (section as Readonly<Record<string, unknown>>)['type'];
    if (typeof t !== 'string') {
      return SectionUnknownComponent;
    }
    return this.byType.get(t) ?? SectionUnknownComponent;
  }
}
