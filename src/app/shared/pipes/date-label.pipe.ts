import { Pipe, PipeTransform } from '@angular/core';

/**
 * Formata datas para o padrão pt-BR usado na interface do salão.
 */
@Pipe({
  standalone: false,
  name: 'dateLabel'
})
export class DateLabelPipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    if (!value) {
      return '-';
    }

    const date = value instanceof Date ? value : new Date(value.includes('T') ? value : `${value}T00:00:00`);
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  }
}
