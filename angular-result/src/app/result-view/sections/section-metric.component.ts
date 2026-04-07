import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { TuiAppearance } from '@taiga-ui/core/directives/appearance';
import { TuiTitle } from '@taiga-ui/core/components/title';
import { StripScriptPipe } from '../pipes/strip-script.pipe';

@Component({
  selector: 'app-section-metric',
  standalone: true,
  imports: [TuiAppearance, TuiTitle, StripScriptPipe],
  template: `
    <div
      tuiAppearance="floating"
      tuiAppearanceMode="neutral"
      class="metric"
      role="group"
      [attr.aria-label]="ariaLabel | stripScript"
    >
      <span tuiTitle="s" class="metric__label">{{ label | stripScript }}</span>
      <span tuiTitle="l" class="metric__value">{{ value | stripScript }}</span>
    </div>
  `,
  styles: `
    .metric {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      padding: 0.85rem 1rem;
      border-radius: var(--tui-radius-l, 10px);
    }
    .metric__label {
      text-transform: uppercase;
      letter-spacing: 0.04em;
      opacity: 0.85;
    }
    .metric__value {
      font-weight: 700;
    }
  `,
})
export class SectionMetricComponent {
  @Input({ required: true }) section!: SectionPayload;

  get label(): string {
    const v = this.section['label'];
    return typeof v === 'string' ? v : '';
  }

  get value(): string {
    const v = this.section['value'];
    if (typeof v === 'string') return v;
    if (typeof v === 'number' && Number.isFinite(v)) return String(v);
    return '';
  }

  get ariaLabel(): string {
    const l = this.label;
    const v = this.value;
    if (l && v) return `${l}: ${v}`;
    return l || v || 'Métrica';
  }
}
