import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Booking } from '../../models/booking.model';

/**
 * Lista visual de agendamentos com ações de edição/cancelamento.
 */
@Component({
  standalone: false,
  selector: 'app-booking-list',
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.scss'
})
export class BookingListComponent {
  @Input() bookings: Booking[] | null = [];
  @Input() loading = false;

  @Output() editRequested = new EventEmitter<Booking>();
  @Output() cancelRequested = new EventEmitter<Booking>();
  @Output() deleteRequested = new EventEmitter<Booking>();

  trackById(_: number, booking: Booking): string {
    return booking.id;
  }
}

