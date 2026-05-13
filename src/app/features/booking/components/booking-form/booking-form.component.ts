import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Booking, BookingUpdatePayload, NewBookingPayload } from '../../models/booking.model';
import { SERVICE_CATALOG } from '../../models/service.model';
import { Professional } from '../../../services/professional.model';

export type BookingFormSubmission =
  | { mode: 'create'; payload: NewBookingPayload }
  | { mode: 'update'; id: string; changes: BookingUpdatePayload };

/**
 * Formulário de criação/edição de agendamentos com validações reativas.
 */
@Component({
  standalone: false,
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.scss'
})
export class BookingFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  @Input() professionals: Professional[] | null = [];

  @Output() bookingSubmitted = new EventEmitter<BookingFormSubmission>();
  @Output() editingCancelled = new EventEmitter<void>();

  readonly serviceCatalog = SERVICE_CATALOG;

  readonly form = this.formBuilder.nonNullable.group({
    clientName: ['', [Validators.required, Validators.minLength(3)]],
    clientPhone: ['', [Validators.required, Validators.minLength(8)]],
    professionalId: ['', Validators.required],
    serviceCode: ['', Validators.required],
    date: [this.todayDate(), Validators.required],
    time: ['', Validators.required],
    notes: ['']
  });

  private currentBooking: Booking | null = null;

  @Input() set bookingToEdit(booking: Booking | null) {
    this.currentBooking = booking;

    if (!booking) {
      this.form.reset({
        clientName: '',
        clientPhone: '',
        professionalId: '',
        serviceCode: '',
        date: this.todayDate(),
        time: '',
        notes: ''
      });
      return;
    }

    this.form.patchValue({
      clientName: booking.clientName,
      clientPhone: booking.clientPhone,
      professionalId: booking.professionalId,
      serviceCode: booking.serviceCode,
      date: booking.date,
      time: booking.time,
      notes: booking.notes ?? ''
    });
  }

  get isEditing(): boolean {
    return Boolean(this.currentBooking);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const professionalName =
      this.professionals?.find((professional) => professional.id === value.professionalId)?.name ??
      'Profissional não identificado';

    if (this.currentBooking) {
      const changes: BookingUpdatePayload = {
        clientName: value.clientName,
        clientPhone: value.clientPhone,
        professionalId: value.professionalId,
        professionalName,
        serviceCode: value.serviceCode as Booking['serviceCode'],
        date: value.date,
        time: value.time,
        notes: value.notes
      };

      this.bookingSubmitted.emit({
        mode: 'update',
        id: this.currentBooking.id,
        changes
      });
      return;
    }

    const payload: NewBookingPayload = {
      clientName: value.clientName,
      clientPhone: value.clientPhone,
      professionalId: value.professionalId,
      professionalName,
      serviceCode: value.serviceCode as Booking['serviceCode'],
      date: value.date,
      time: value.time,
      notes: value.notes
    };

    this.bookingSubmitted.emit({ mode: 'create', payload });

    this.form.patchValue({
      clientName: '',
      clientPhone: '',
      serviceCode: '',
      time: '',
      notes: ''
    });
  }

  cancelEdition(): void {
    this.editingCancelled.emit();
  }

  private todayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
