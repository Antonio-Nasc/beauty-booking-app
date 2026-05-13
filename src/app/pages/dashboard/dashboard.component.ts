import { Component, inject } from '@angular/core';
import { BookingService } from '../../features/booking/services/booking.service';
import { SERVICE_CATALOG, ServiceCode } from '../../features/booking/models/service.model';

/**
 * Dashboard executivo com métricas da operação de agendamentos.
 */
@Component({
  standalone: false,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private readonly bookingService = inject(BookingService);
  private readonly serviceNameMap = new Map(
    SERVICE_CATALOG.map((service) => [service.code, service.name])
  );

  readonly stats$ = this.bookingService.getDashboardStats$();

  serviceName(serviceCode: ServiceCode): string {
    return this.serviceNameMap.get(serviceCode) ?? serviceCode;
  }
}
