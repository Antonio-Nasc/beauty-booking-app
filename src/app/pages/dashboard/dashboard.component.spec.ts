import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardModule } from './dashboard.module';
import { BookingService } from '../../features/booking/services/booking.service';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardModule],
      providers: [
        {
          provide: BookingService,
          useValue: {
            getDashboardStats$: () =>
              of({
                totalBookings: 1,
                activeBookings: 1,
                cancelledBookings: 0,
                completedBookings: 0,
                serviceDemand: [],
                weeklyOccupancy: []
              })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create dashboard page', () => {
    expect(component).toBeTruthy();
  });
});
