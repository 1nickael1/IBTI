import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { TuiAppearance } from '@taiga-ui/core/directives/appearance';
import { TuiTitle } from '@taiga-ui/core/components/title';
import { StripScriptPipe } from '../pipes/strip-script.pipe';

@Component({
  selector: 'app-section-text',
  standalone: true,
  imports: [TuiAppearance, TuiTitle, StripScriptPipe],
  template: `
    @if (variant() === 'emphasis') {
      <p
        tuiAppearance="floating"
        tuiAppearanceMode="info"
        tuiTitle="m"
        class="section-text section-text--pad"
      >
        {{ text | stripScript }}
      </p>
    } @else if (variant() === 'subtitle') {
      <p tuiTitle="s" class="section-text">{{ text | stripScript }}</p>
    } @else {
      <p tuiTitle="m" class="section-text">{{ text | stripScript }}</p>
    }
  `,
  styles: `
    .section-text {
      margin: 0;
    }
    .section-text--pad {
      padding: 0.65rem 0.85rem;
      border-radius: var(--tui-radius-m, 8px);
    }
  `,
})
export class SectionTextComponent {
  @Input({ required: true }) section!: SectionPayload;

  get text(): string {
    const s = this.section;
    const c = s['content'];
    if (typeof c === 'string') return c;
    const b = s['body'];
    if (typeof b === 'string') return b;
    return '';
  }

  variant(): string {
    const v = this.section['variant'];
    return typeof v === 'string' ? v : 'body';
  }
}
