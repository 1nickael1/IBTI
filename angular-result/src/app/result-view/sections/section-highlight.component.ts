import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { TuiAppearance } from '@taiga-ui/core/directives/appearance';
import { TuiTitle } from '@taiga-ui/core/components/title';
import { StripScriptPipe } from '../pipes/strip-script.pipe';

export interface HighlightCard {
  label?: string;
  value?: string;
  icon?: string;
  accent?: boolean;
}

function isHighlightCard(c: unknown): c is HighlightCard {
  return c !== null && typeof c === 'object' && !Array.isArray(c);
}

@Component({
  selector: 'app-section-highlight',
  standalone: true,
  imports: [TuiAppearance, TuiTitle, StripScriptPipe],
  template: `
    @if (cards().length > 0) {
      <div class="highlight-cards" role="group" [attr.aria-label]="'Métricas'">
        @for (card of cards(); track idx; let idx = $index) {
          <article
            class="highlight-card"
            tuiAppearance="floating"
            [tuiAppearanceMode]="card.accent === true ? 'primary' : 'neutral'"
          >
            <span class="highlight-card__icon" aria-hidden="true">{{
              card.icon || '•'
            }}</span>
            <div class="highlight-card__meta">
              <span tuiTitle="s" class="highlight-card__label">{{
                card.label | stripScript
              }}</span>
              <span tuiTitle="l" class="highlight-card__value">{{
                card.value | stripScript
              }}</span>
            </div>
          </article>
        }
      </div>
    } @else {
      <div
        tuiAppearance="floating"
        tuiAppearanceMode="info"
        tuiTitle="m"
        class="highlight-line"
      >
        <strong>{{ content | stripScript }}</strong>
      </div>
    }
  `,
  styles: `
    .highlight-cards {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }
    @media (min-width: 640px) {
      .highlight-cards {
        grid-template-columns: repeat(3, 1fr);
      }
    }
    .highlight-card {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      padding: 0.85rem 1rem;
      border-radius: var(--tui-radius-l, 10px);
    }
    .highlight-card__icon {
      font-size: 1.25rem;
      line-height: 1;
      flex-shrink: 0;
    }
    .highlight-card__meta {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      min-width: 0;
    }
    .highlight-card__label {
      text-transform: uppercase;
      letter-spacing: 0.04em;
      opacity: 0.9;
    }
    .highlight-card__value {
      font-weight: 700;
    }
    .highlight-line {
      padding: 0.65rem 0.85rem;
      border-radius: var(--tui-radius-m, 8px);
    }
  `,
})
export class SectionHighlightComponent {
  @Input({ required: true }) section!: SectionPayload;

  get content(): string {
    const c = this.section['content'];
    return typeof c === 'string' ? c : '';
  }

  cards(): HighlightCard[] {
    const raw = this.section['cards'];
    if (!Array.isArray(raw)) return [];
    return raw.filter((c): c is HighlightCard => isHighlightCard(c));
  }
}
