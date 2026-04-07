import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { TuiNotificationDirective } from '@taiga-ui/core/components/notification';
import { StripScriptPipe } from '../pipes/strip-script.pipe';

@Component({
  selector: 'app-section-callout',
  standalone: true,
  imports: [TuiNotificationDirective, StripScriptPipe],
  template: `
    <div
      tuiNotification
      [appearance]="appearance()"
      [size]="'m'"
      role="note"
      class="callout"
    >
      <span class="callout__body">
        @if (prefixText()) {
          <strong class="callout__prefix">{{ prefixText() | stripScript }}</strong>
        }
        <span>{{ bodyText | stripScript }}</span>
      </span>
    </div>
  `,
  styles: `
    .callout {
      width: 100%;
      box-sizing: border-box;
    }
    .callout__body {
      font-size: 0.9375rem;
      line-height: 1.5;
    }
    .callout__prefix {
      margin-right: 0.35rem;
    }
  `,
})
export class SectionCalloutComponent {
  @Input({ required: true }) section!: SectionPayload;

  get bodyText(): string {
    const m = this.section['message'];
    if (typeof m === 'string') return m;
    const c = this.section['content'];
    return typeof c === 'string' ? c : '';
  }

  appearance(): string {
    const i = this.section['intent'];
    if (i === 'warning' || i === 'negative') return i;
    const s = this.section['severity'];
    if (s === 'warning') return 'warning';
    return 'warning';
  }

  prefixText(): string {
    const p = this.section['prefix'];
    if (typeof p === 'string') return p;
    return 'Important:';
  }
}
