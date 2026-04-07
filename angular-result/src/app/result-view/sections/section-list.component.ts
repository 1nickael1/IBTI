import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { FormsModule } from '@angular/forms';
import { TuiAppearance } from '@taiga-ui/core/directives/appearance';
import { TuiCheckbox } from '@taiga-ui/core/components/checkbox';
import { TuiBlock } from '@taiga-ui/kit/components/block';
import { StripScriptPipe } from '../pipes/strip-script.pipe';

interface ListRow {
  text: string;
  checked: boolean;
  status: 'done' | 'pending' | 'blocked' | 'other';
}

@Component({
  selector: 'app-section-list',
  standalone: true,
  imports: [FormsModule, TuiAppearance, TuiCheckbox, TuiBlock, StripScriptPipe],
  template: `
    <div tuiAppearance="floating" tuiAppearanceMode="neutral" class="list-shell">
      @if (plainLines(); as lines) {
        <ul class="bullet-list" role="list">
          @for (line of lines; track idx; let idx = $index) {
            <li class="bullet-list__row">{{ line | stripScript }}</li>
          }
        </ul>
      } @else {
        <ul class="checklist" role="list">
          @for (row of rows(); track idx; let idx = $index) {
            <li class="checklist__row">
              <label tuiBlock class="checklist__label">
                <input
                  type="checkbox"
                  tuiCheckbox
                  [ngModel]="row.checked"
                  [disabled]="true"
                />
                <span class="checklist__text">{{ row.text | stripScript }}</span>
              </label>
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    .list-shell {
      border-radius: var(--tui-radius-l, 10px);
      overflow: hidden;
    }
    .bullet-list {
      list-style: disc;
      margin: 0;
      padding: 0.5rem 1.25rem 0.5rem 1.75rem;
    }
    .bullet-list__row {
      padding: 0.35rem 0;
      line-height: 1.45;
    }
    .checklist {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .checklist__row {
      display: flex;
      align-items: center;
      padding: 0.5rem 0.75rem;
      border-bottom: 1px solid var(--tui-border-normal, rgba(0, 0, 0, 0.1));
    }
    .checklist__row:last-child {
      border-bottom: none;
    }
    .checklist__label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex: 1;
      min-width: 0;
      cursor: default;
      font: inherit;
    }
    .checklist__text {
      line-height: 1.4;
    }
  `,
})
export class SectionListComponent {
  @Input({ required: true }) section!: SectionPayload;

  /** Lista só com strings: marcadores nativos, sem checkbox (evita duplo “controle”). */
  plainLines(): string[] | null {
    const raw = this.section['items'];
    if (!Array.isArray(raw) || raw.length === 0) return null;
    if (raw.every((x) => typeof x === 'string')) {
      return raw as string[];
    }
    return null;
  }

  rows(): ListRow[] {
    const raw = this.section['items'];
    if (!Array.isArray(raw)) return [];
    return raw.map((item) => this.normalizeRow(item));
  }

  private normalizeRow(item: unknown): ListRow {
    if (typeof item === 'string') {
      return { text: item, checked: false, status: 'other' };
    }
    if (item && typeof item === 'object') {
      const o = item as SectionPayload;
      const text =
        typeof o['text'] === 'string'
          ? o['text']
          : typeof o['label'] === 'string'
            ? o['label']
            : '';
      const checked = o['checked'] === true;
      const status = this.parseStatus(o['status']);
      return { text, checked, status };
    }
    return { text: '', checked: false, status: 'other' };
  }

  private parseStatus(v: unknown): ListRow['status'] {
    if (v === 'done' || v === 'pending' || v === 'blocked') return v;
    return 'other';
  }
}
