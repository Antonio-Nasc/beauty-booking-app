import { Pipe, PipeTransform } from '@angular/core';
import { BookingStatus } from '../../features/booking/models/booking.model';

/**
 * Pipe utilitário para padronizar exibição do status de agendamento na UI.
 */
@Pipe({
  standalone: false,
  name: 'bookingStatusLabel'
})
export class BookingStatusLabelPipe implements PipeTransform {
  transform(status: BookingStatus): string {
    switch (status) {
      case 'scheduled':
        return 'Agendado';
      case 'confirmed':
        return 'Confirmado';
      case 'cancelled':
        return 'Cancelado';
      case 'completed':
        return 'Concluído';
      default:
        return status;
    }
  }
}

