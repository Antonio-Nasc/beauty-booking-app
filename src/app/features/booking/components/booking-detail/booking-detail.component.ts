import { Component, Input } from '@angular/core';
import { Booking } from '../../models/booking.model';
import { SERVICE_CATALOG } from '../../models/service.model';

/**
 * Visualização detalhada de um agendamento específico.
 */
@Component({
  standalone: false,
  selector: 'app-booking-detail',
  templateUrl: './booking-detail.component.html',
  styleUrl: './booking-detail.component.scss'
})
export class BookingDetailComponent {
  @Input() booking: Booking | null | undefined = null;

  get serviceName(): string {
    if (!this.booking) {
      return '';
    }

    return (
      SERVICE_CATALOG.find((service) => service.code === this.booking?.serviceCode)?.name ??
      this.booking.serviceCode
    );
  }
}

