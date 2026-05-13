import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, defer, map } from 'rxjs';
import { NotificationService } from '../../../core/services/notification.service';
import { IndexedDbService } from '../../../core/services/indexed-db.service';
import { ProfessionalService } from '../../services/professional.service';
import { Professional } from '../../services/professional.model';
import {
  Booking,
  BookingFilters,
  BookingUpdatePayload,
  DashboardStats,
  NewBookingPayload,
  WeeklyOccupancyPoint
} from '../models/booking.model';
import { SERVICE_CATALOG } from '../models/service.model';

const BOOKING_STORE = 'bookings';
const WEEKDAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

/**
 * BookingService concentra regras de CRUD, filtros, persistência local e métricas.
 */
@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly bookingsSubject = new BehaviorSubject<Booking[]>([]);

  readonly bookings$ = this.bookingsSubject.asObservable();
  readonly isReady$ = new BehaviorSubject<boolean>(false);

  constructor(
    private readonly db: IndexedDbService,
    private readonly notification: NotificationService,
    private readonly professionalService: ProfessionalService
  ) {
    void this.bootstrap();
  }

  getBookingById$(bookingId: string): Observable<Booking | undefined> {
    return this.bookings$.pipe(map((bookings) => bookings.find((booking) => booking.id === bookingId)));
  }

  getBookingsByFilters(filters$: Observable<BookingFilters>): Observable<Booking[]> {
    return combineLatest([this.bookings$, filters$]).pipe(
      map(([bookings, filters]) => this.applyFilters(bookings, filters))
    );
  }

  createBooking(payload: NewBookingPayload): Observable<Booking> {
    return defer(async () => {
      const now = new Date().toISOString();
      const booking: Booking = {
        ...payload,
        id: crypto.randomUUID(),
        status: payload.status ?? 'scheduled',
        createdAt: now,
        updatedAt: now
      };

      await this.db.put(BOOKING_STORE, booking);
      this.commitState([...this.bookingsSubject.value, booking]);
      this.notification.toast('Agendamento criado com sucesso.', 'success');

      return booking;
    });
  }

  updateBooking(
    bookingId: string,
    changes: BookingUpdatePayload,
    options: { notify?: boolean } = {}
  ): Observable<Booking | undefined> {
    return defer(async () => {
      const current = this.bookingsSubject.value.find((booking) => booking.id === bookingId);
      if (!current) {
        return undefined;
      }

      const updated: Booking = {
        ...current,
        ...changes,
        updatedAt: new Date().toISOString()
      };

      await this.db.put(BOOKING_STORE, updated);
      this.commitState(
        this.bookingsSubject.value.map((booking) =>
          booking.id === bookingId ? updated : booking
        )
      );

      if (options.notify !== false) {
        this.notification.toast('Agendamento atualizado.', 'success');
      }
      return updated;
    });
  }

  cancelBooking(bookingId: string): Observable<Booking | undefined> {
    return this.updateBooking(bookingId, { status: 'cancelled' }, { notify: false }).pipe(
      map((updated) => {
        if (updated) {
          this.notification.toast('Agendamento cancelado.', 'warning');
        }
        return updated;
      })
    );
  }

  deleteBooking(bookingId: string): Observable<boolean> {
    return defer(async () => {
      const exists = this.bookingsSubject.value.some((booking) => booking.id === bookingId);
      if (!exists) {
        return false;
      }

      await this.db.delete(BOOKING_STORE, bookingId);
      this.commitState(this.bookingsSubject.value.filter((booking) => booking.id !== bookingId));
      this.notification.toast('Agendamento removido da agenda.', 'info');

      return true;
    });
  }

  getDashboardStats$(): Observable<DashboardStats> {
    return combineLatest([this.bookings$, this.professionalService.getProfessionals()]).pipe(
      map(([bookings, professionals]) => {
        const totalBookings = bookings.length;
        const activeBookings = bookings.filter((booking) =>
          ['scheduled', 'confirmed'].includes(booking.status)
        ).length;
        const cancelledBookings = bookings.filter((booking) => booking.status === 'cancelled').length;
        const completedBookings = bookings.filter((booking) => booking.status === 'completed').length;

        const serviceDemand = SERVICE_CATALOG.map((service) => ({
          serviceCode: service.code,
          total: bookings.filter((booking) => booking.serviceCode === service.code).length
        }));

        const weeklyOccupancy = this.buildWeeklyOccupancy(bookings, professionals);

        return {
          totalBookings,
          activeBookings,
          cancelledBookings,
          completedBookings,
          serviceDemand,
          weeklyOccupancy
        };
      })
    );
  }

  private async bootstrap(): Promise<void> {
    try {
      const existingBookings = await this.db.getAll<Booking>(BOOKING_STORE);

      if (existingBookings.length > 0) {
        this.commitState(existingBookings);
      } else {
        const seededBookings = this.buildSeedData();
        await Promise.all(seededBookings.map((booking) => this.db.put(BOOKING_STORE, booking)));
        this.commitState(seededBookings);
      }
    } finally {
      this.isReady$.next(true);
    }
  }

  private commitState(bookings: Booking[]): void {
    const sorted = [...bookings].sort((left, right) => {
      const leftStamp = `${left.date}T${left.time}`;
      const rightStamp = `${right.date}T${right.time}`;
      return leftStamp.localeCompare(rightStamp);
    });

    this.bookingsSubject.next(sorted);
  }

  private applyFilters(bookings: Booking[], filters: BookingFilters): Booking[] {
    return bookings.filter((booking) => {
      const byProfessional = !filters.professionalId || booking.professionalId === filters.professionalId;
      const byService = !filters.serviceCode || booking.serviceCode === filters.serviceCode;
      const byDate = !filters.date || booking.date === filters.date;
      const byStatus = !filters.status || booking.status === filters.status;
      return byProfessional && byService && byDate && byStatus;
    });
  }

  private buildSeedData(): Booking[] {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const afterTomorrow = new Date(today);
    afterTomorrow.setDate(afterTomorrow.getDate() + 2);

    const toISODate = (date: Date): string => date.toISOString().split('T')[0];

    return [
      {
        id: crypto.randomUUID(),
        clientName: 'Mariana Alves',
        clientPhone: '(85) 99999-1234',
        professionalId: 'prof-ana',
        professionalName: 'Ana Souza',
        serviceCode: 'manicure',
        date: toISODate(today),
        time: '10:00',
        status: 'confirmed',
        notes: 'Cliente prefere esmalte nude.',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        clientName: 'Juliana Barros',
        clientPhone: '(85) 98888-7777',
        professionalId: 'prof-luiza',
        professionalName: 'Luiza Costa',
        serviceCode: 'sobrancelha',
        date: toISODate(tomorrow),
        time: '11:00',
        status: 'scheduled',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        clientName: 'Larissa Gomes',
        clientPhone: '(85) 97777-5555',
        professionalId: 'prof-carla',
        professionalName: 'Carla Menezes',
        serviceCode: 'pedicure',
        date: toISODate(afterTomorrow),
        time: '09:30',
        status: 'scheduled',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }

  private buildWeeklyOccupancy(bookings: Booking[], professionals: Professional[]): WeeklyOccupancyPoint[] {
    const now = new Date();
    const firstDayOfWeek = new Date(now);
    firstDayOfWeek.setDate(now.getDate() - now.getDay());

    return Array.from({ length: 7 }).map((_, index) => {
      const dayDate = new Date(firstDayOfWeek);
      dayDate.setDate(firstDayOfWeek.getDate() + index);
      const date = dayDate.toISOString().split('T')[0];
      const weekday = dayDate.getDay() as keyof Professional['weeklySchedule'];

      const capacity = professionals.reduce(
        (total, professional) => total + (professional.weeklySchedule[weekday]?.length ?? 0),
        0
      );

      const booked = bookings.filter(
        (booking) => booking.date === date && booking.status !== 'cancelled'
      ).length;

      return {
        date,
        dayLabel: WEEKDAY_LABELS[weekday],
        booked,
        capacity,
        occupancy: capacity === 0 ? 0 : Math.round((booked / capacity) * 100)
      };
    });
  }
}
