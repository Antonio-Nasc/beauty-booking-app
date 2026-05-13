import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { IndexedDbService } from '../../../core/services/indexed-db.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ProfessionalService } from '../../services/professional.service';
import { BookingService } from './booking.service';

describe('BookingService', () => {
  let service: BookingService;

  const dbSpy = {
    getAll: jasmine.createSpy('getAll').and.resolveTo([]),
    put: jasmine.createSpy('put').and.resolveTo({}),
    delete: jasmine.createSpy('delete').and.resolveTo(undefined)
  } as unknown as IndexedDbService;

  const notificationSpy = {
    toast: jasmine.createSpy('toast')
  } as unknown as NotificationService;

  const professionalSpy = {
    getProfessionals: jasmine.createSpy('getProfessionals').and.returnValue(of([]))
  } as unknown as ProfessionalService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        BookingService,
        { provide: IndexedDbService, useValue: dbSpy },
        { provide: NotificationService, useValue: notificationSpy },
        { provide: ProfessionalService, useValue: professionalSpy }
      ]
    });

    service = TestBed.inject(BookingService);
  });

  it('should create booking and notify success', (done) => {
    service.createBooking({
      clientName: 'Nova Cliente',
      clientPhone: '9999-0000',
      professionalId: 'prof-ana',
      professionalName: 'Ana Souza',
      serviceCode: 'manicure',
      date: '2026-05-13',
      time: '09:00',
      notes: ''
    }).subscribe((booking) => {
      expect(booking.id).toBeTruthy();
      expect(notificationSpy.toast).toHaveBeenCalled();
      done();
    });
  });
});
