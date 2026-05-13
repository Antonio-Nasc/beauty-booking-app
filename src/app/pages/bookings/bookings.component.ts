import { Component, inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { map, startWith, take } from 'rxjs';
import { NotificationService } from '../../core/services/notification.service';
import { Booking, BookingFilters } from '../../features/booking/models/booking.model';
import { SERVICE_CATALOG } from '../../features/booking/models/service.model';
import { BookingFormSubmission } from '../../features/booking/components/booking-form/booking-form.component';
import { BookingService } from '../../features/booking/services/booking.service';
import { ProfessionalService } from '../../features/services/professional.service';

/**
 * Página principal de gestão de agendamentos com filtros + CRUD.
 */
@Component({
  standalone: false,
  selector: 'app-bookings',
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.scss'
})
export class BookingsComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly bookingService = inject(BookingService);
  private readonly professionalService = inject(ProfessionalService);
  private readonly notification = inject(NotificationService);

  readonly serviceCatalog = SERVICE_CATALOG;

  readonly filterForm = this.formBuilder.nonNullable.group({
    professionalId: '',
    serviceCode: '',
    date: '',
    status: ''
  });

  readonly professionals$ = this.professionalService.getProfessionals();

  readonly filters$ = this.filterForm.valueChanges.pipe(
    startWith(this.filterForm.getRawValue()),
    map((value): BookingFilters => ({
      professionalId: value.professionalId || undefined,
      serviceCode: (value.serviceCode || undefined) as BookingFilters['serviceCode'],
      date: value.date || undefined,
      status: (value.status || undefined) as BookingFilters['status']
    }))
  );

  readonly bookings$ = this.bookingService.getBookingsByFilters(this.filters$);
  readonly loading$ = this.bookingService.isReady$.pipe(map((ready) => !ready));

  editingBooking: Booking | null = null;

  onBookingSubmitted(event: BookingFormSubmission): void {
    if (event.mode === 'create') {
      this.bookingService.createBooking(event.payload).pipe(take(1)).subscribe();
      return;
    }

    this.bookingService
      .updateBooking(event.id, event.changes)
      .pipe(take(1))
      .subscribe(() => {
        this.editingBooking = null;
      });
  }

  editBooking(booking: Booking): void {
    this.editingBooking = booking;
  }

  cancelEditMode(): void {
    this.editingBooking = null;
  }

  cancelBooking(booking: Booking): void {
    this.notification
      .confirm({
        title: 'Cancelar agendamento',
        message: `Deseja realmente cancelar o agendamento de ${booking.clientName}?`,
        confirmText: 'Sim, cancelar',
        cancelText: 'Voltar'
      })
      .pipe(take(1))
      .subscribe((confirmed) => {
        if (confirmed) {
          this.bookingService.cancelBooking(booking.id).pipe(take(1)).subscribe();
        }
      });
  }

  deleteBooking(booking: Booking): void {
    this.notification
      .confirm({
        title: 'Excluir agendamento',
        message: `Esta ação remove ${booking.clientName} da agenda. Deseja continuar?`,
        confirmText: 'Excluir',
        cancelText: 'Cancelar'
      })
      .pipe(take(1))
      .subscribe((confirmed) => {
        if (confirmed) {
          this.bookingService.deleteBooking(booking.id).pipe(take(1)).subscribe();
        }
      });
  }

  clearFilters(): void {
    this.filterForm.reset({
      professionalId: '',
      serviceCode: '',
      date: '',
      status: ''
    });
  }
}
