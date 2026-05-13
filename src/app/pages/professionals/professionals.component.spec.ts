import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BookingService } from '../../features/booking/services/booking.service';
import { ProfessionalsModule } from './professionals.module';
import { ProfessionalService } from '../../features/services/professional.service';
import { ProfessionalsComponent } from './professionals.component';

describe('ProfessionalsComponent', () => {
  let component: ProfessionalsComponent;
  let fixture: ComponentFixture<ProfessionalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalsModule],
      providers: [
        {
          provide: ProfessionalService,
          useValue: {
            getProfessionals: () => of([]),
            getAvailableSlots: () => []
          }
        },
        {
          provide: BookingService,
          useValue: {
            bookings$: of([])
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfessionalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create professionals page', () => {
    expect(component).toBeTruthy();
  });
});
