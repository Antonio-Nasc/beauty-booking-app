import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingModule } from '../../../../features/booking/booking.module';
import { BookingFormComponent } from './booking-form.component';

describe('BookingFormComponent', () => {
  let component: BookingFormComponent;
  let fixture: ComponentFixture<BookingFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(BookingFormComponent);
    component = fixture.componentInstance;
    component.professionals = [
      {
        id: 'prof-ana',
        name: 'Ana Souza',
        specialties: ['manicure'],
        bio: '',
        experienceYears: 4,
        weeklySchedule: { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] }
      }
    ];
  });

  it('should emit booking when form is valid', () => {
    spyOn(component.bookingSubmitted, 'emit');
    component.form.setValue({
      clientName: 'Cliente Teste',
      clientPhone: '(85) 99999-0000',
      professionalId: 'prof-ana',
      serviceCode: 'manicure',
      date: '2026-05-13',
      time: '10:00',
      notes: ''
    });

    component.submit();

    expect(component.bookingSubmitted.emit).toHaveBeenCalled();
  });
});
