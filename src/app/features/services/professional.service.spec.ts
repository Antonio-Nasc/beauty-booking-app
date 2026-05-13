import { TestBed } from '@angular/core/testing';
import { ProfessionalService } from './professional.service';

describe('ProfessionalService', () => {
  let service: ProfessionalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfessionalService);
  });

  it('should return seeded professionals', (done) => {
    service.getProfessionals().subscribe((professionals) => {
      expect(professionals.length).toBeGreaterThan(0);
      done();
    });
  });

  it('should exclude occupied slots from availability', () => {
    const slots = service.getAvailableSlots('prof-ana', '2026-05-12', [
      {
        id: '1',
        clientName: 'Cliente',
        clientPhone: '000',
        professionalId: 'prof-ana',
        professionalName: 'Ana Souza',
        serviceCode: 'manicure',
        date: '2026-05-12',
        time: '10:00',
        status: 'scheduled',
        createdAt: '2026-05-10T08:00:00.000Z',
        updatedAt: '2026-05-10T08:00:00.000Z'
      }
    ]);

    expect(slots).not.toContain('10:00');
  });
});
