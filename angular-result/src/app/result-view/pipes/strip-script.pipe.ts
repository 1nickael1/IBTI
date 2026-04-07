import { Pipe, PipeTransform } from '@angular/core';
import { stripScriptTags } from '../utils/strip-script-tags';

@Pipe({
  name: 'stripScript',
  standalone: true,
})
export class StripScriptPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (value == null) return '';
    return stripScriptTags(typeof value === 'string' ? value : String(value));
  }
}
