import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'countTransform',
  standalone: false
})
export class CountTransformPipe implements PipeTransform {

  transform(value: number | string, totalLength: number = 4): string {
    if (value == null) return '';
    return value.toString().padStart(totalLength, '0');
  }

}
