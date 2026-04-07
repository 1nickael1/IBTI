import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { TuiNotificationDirective } from '@taiga-ui/core/components/notification';

@Component({
  selector: 'app-section-unknown',
  standalone: true,
  imports: [TuiNotificationDirective],
  template: `
    <div tuiNotification [appearance]="'negative'" [size]="'m'">Unknown section</div>
  `,
})
export class SectionUnknownComponent {
  /** Presente para o outlet; não usado na UI de fallback. */
  @Input() section?: SectionPayload;
}
