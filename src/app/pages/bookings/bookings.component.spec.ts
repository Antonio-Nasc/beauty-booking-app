import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BookingService } from '../../features/booking/services/booking.service';
import { BookingFilters } from '../../features/booking/models/booking.model';
import { BookingsModule } from './bookings.module';
import { NotificationService } from '../../core/services/notification.service';
import { ProfessionalService } from '../../features/services/professional.service';
import { BookingsComponent } from './bookings.component';

describe('BookingsComponent', () => {
  let component: BookingsComponent;
  let fixture: ComponentFixture<BookingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingsModule],
      providers: [
        {
          provide: BookingService,
          useValue: {
            isReady$: of(true),
            getBookingsByFilters: (_filters$: unknown) => of([]),
            createBooking: () => of({}),
            updateBooking: () => of(undefined),
            cancelBooking: () => of(undefined),
            deleteBooking: () => of(true)
          }
        },
        {
          provide: ProfessionalService,
          useValue: {
            getProfessionals: () => of([])
          }
        },
        {
          provide: NotificationService,
          useValue: {
            confirm: () => of(true)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BookingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create bookings page', () => {
    expect(component).toBeTruthy();
  });
});
