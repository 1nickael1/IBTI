import { TuiRoot } from '@taiga-ui/core';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResultViewComponent } from './result-view/result-view.component';
import type { ResultViewPayload } from './result-view/section-payload.types';
import { data, fixtures } from './mock-data';

type FixtureChoice = 'default' | keyof typeof fixtures;

@Component({
  selector: 'app-root',
  imports: [FormsModule, ResultViewComponent, TuiRoot],
  template: `
    <tui-root>
      <div class="fixture-toolbar">
        <label class="fixture-toolbar__label" for="fixture-select">Fixture</label>
        <select
          id="fixture-select"
          class="fixture-toolbar__select"
          name="fixture"
          [(ngModel)]="selectedKey"
        >
          <option value="default">Default (data)</option>
          <option value="emptyTitle">emptyTitle</option>
          <option value="missingSections">missingSections</option>
          <option value="minimalLegacy">minimalLegacy</option>
        </select>
      </div>
      <app-result-view [data]="currentPayload" />
    </tui-root>
  `,
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly data = data;
  readonly fixtures = fixtures;

  selectedKey: FixtureChoice = 'default';

  get currentPayload(): ResultViewPayload {
    if (this.selectedKey === 'default') {
      return this.data;
    }
    return this.fixtures[this.selectedKey];
  }
}
