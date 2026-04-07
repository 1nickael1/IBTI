import { Component, Input } from '@angular/core';
import type { SectionPayload } from '../section-payload.types';
import { FormsModule } from '@angular/forms';
import { TuiAppearance } from '@taiga-ui/core/directives/appearance';
import { TuiButton } from '@taiga-ui/core/components/button';
import { TuiTextfieldComponent } from '@taiga-ui/core/components/textfield';
import { TuiTextareaComponent } from '@taiga-ui/kit/components/textarea';
import { StripScriptPipe } from '../pipes/strip-script.pipe';

@Component({
  selector: 'app-section-freetext',
  standalone: true,
  imports: [
    FormsModule,
    TuiAppearance,
    TuiButton,
    TuiTextfieldComponent,
    TuiTextareaComponent,
    StripScriptPipe,
  ],
  template: `
    <div tuiAppearance="floating" tuiAppearanceMode="neutral" class="freetext-editor">
      <tui-textfield>
        <textarea
          tuiTextarea
          rows="5"
          [ngModel]="payload | stripScript"
          [readOnly]="true"
        ></textarea>
      </tui-textfield>
      <div class="freetext-editor__toolbar" role="toolbar" aria-label="Formatação">
        <button type="button" tuiButton appearance="flat" size="s">B</button>
        <button type="button" tuiButton appearance="flat" size="s">I</button>
        <button type="button" tuiButton appearance="flat" size="s">U</button>
        <span class="freetext-editor__sep" aria-hidden="true"></span>
        <button type="button" tuiButton appearance="flat" size="s">🔗</button>
        <button type="button" tuiButton appearance="flat" size="s">≡</button>
        <button type="button" tuiButton appearance="flat" size="s">&lt;/&gt;</button>
      </div>
    </div>
  `,
  styles: `
    .freetext-editor {
      border-radius: var(--tui-radius-l, 10px);
      overflow: hidden;
    }
    .freetext-editor__toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
      padding: 0.5rem 0.65rem;
      border-top: 1px solid var(--tui-border-normal, rgba(0, 0, 0, 0.1));
    }
    .freetext-editor__sep {
      width: 1px;
      height: 1.1rem;
      background: var(--tui-border-normal, rgba(0, 0, 0, 0.15));
      margin: 0 0.15rem;
    }
  `,
})
export class SectionFreetextComponent {
  @Input({ required: true }) section!: SectionPayload;

  get payload(): string {
    const p = this.section['payload'];
    return typeof p === 'string' ? p : '';
  }
}
