import { Component, Input, inject } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { TuiAppearance } from '@taiga-ui/core/directives/appearance';
import { TuiTitle } from '@taiga-ui/core/components/title';
import {
  SectionRendererRegistry,
  SECTION_COMPONENT_IMPORTS,
} from './section-renderer.registry';
import type { ResultViewPayload, SectionPayload } from './section-payload.types';
import { StripScriptPipe } from './pipes/strip-script.pipe';

@Component({
  selector: 'app-result-view',
  standalone: true,
  imports: [
    NgComponentOutlet,
    ...SECTION_COMPONENT_IMPORTS,
    TuiAppearance,
    TuiTitle,
    StripScriptPipe,
  ],
  template: `
    <div class="result-view" tuiAppearance="floating" tuiAppearanceMode="neutral">
      <header class="result-view__header">
        <h1 tuiTitle="l" class="result-view__title">{{ data.title | stripScript }}</h1>
        @if (subtitle()) {
          <p tuiTitle="s" class="result-view__subtitle">{{ subtitle() | stripScript }}</p>
        }
      </header>
      <div class="result-view__stack">
        @for (s of sections(); track i; let i = $index) {
          <ng-container
            *ngComponentOutlet="
              registry.resolve(s);
              inputs: { section: s }
            "
          />
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .result-view {
      max-width: 720px;
      margin: 0 auto;
      padding: 1.5rem 1.25rem 2.5rem;
      border-radius: 12px;
    }
    .result-view__header {
      margin-bottom: 1.25rem;
    }
    .result-view__title {
      margin: 0 0 0.5rem;
    }
    .result-view__subtitle {
      margin: 0;
      opacity: 0.85;
    }
    .result-view__stack {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
  `,
})
export class ResultViewComponent {
  protected readonly registry = inject(SectionRendererRegistry);

  @Input({ required: true }) data!: ResultViewPayload;

  subtitle(): string {
    const s = this.data.subtitle;
    return typeof s === 'string' ? s : '';
  }

  sections(): readonly SectionPayload[] {
    const s = this.data.sections;
    return Array.isArray(s) ? s : [];
  }
}
