import { Component, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';
import { BookingService } from '../../features/booking/services/booking.service';
import { SERVICE_CATALOG, ServiceCode } from '../../features/booking/models/service.model';
import { ProfessionalService } from '../../features/services/professional.service';

/**
 * Página de profissionais com horários disponíveis por data.
 */
@Component({
  standalone: false,
  selector: 'app-professionals',
  templateUrl: './professionals.component.html',
  styleUrl: './professionals.component.scss'
})
export class ProfessionalsComponent {
  private readonly professionalService = inject(ProfessionalService);
  private readonly bookingService = inject(BookingService);

  readonly selectedDateControl = new FormControl(this.todayDate(), {
    nonNullable: true
  });

  private readonly serviceNameMap = new Map(
    SERVICE_CATALOG.map((service) => [service.code, service.name])
  );

  readonly professionals$ = this.professionalService.getProfessionals();

  readonly viewModel$ = combineLatest([
    this.professionals$,
    this.bookingService.bookings$,
    this.selectedDateControl.valueChanges.pipe(startWith(this.selectedDateControl.value))
  ]).pipe(
    map(([professionals, bookings, date]) =>
      professionals.map((professional) => ({
        ...professional,
        availableSlots: this.professionalService.getAvailableSlots(professional.id, date, bookings)
      }))
    )
  );

  serviceName(code: ServiceCode): string {
    return this.serviceNameMap.get(code) ?? code;
  }

  private todayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
