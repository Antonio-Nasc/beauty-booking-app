import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { BookingService } from '../../features/booking/services/booking.service';

/**
 * Página de detalhe individual do agendamento (`/bookings/:id`).
 */
@Component({
  standalone: false,
  selector: 'app-booking-id',
  templateUrl: './booking-id.component.html',
  styleUrl: './booking-id.component.scss'
})
export class BookingIdComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly bookingService = inject(BookingService);

  readonly booking$ = this.route.paramMap.pipe(
    map((params) => params.get('id') ?? ''),
    switchMap((id) => this.bookingService.getBookingById$(id))
  );
}
