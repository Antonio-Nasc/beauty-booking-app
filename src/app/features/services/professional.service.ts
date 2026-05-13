import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { Booking } from '../booking/models/booking.model';
import { Professional } from './professional.model';

/**
 * Serviço responsável por profissionais e cálculo de horários livres.
 */
@Injectable({ providedIn: 'root' })
export class ProfessionalService {
  private readonly professionals: Professional[] = [
    {
      id: 'prof-ana',
      name: 'Ana Souza',
      specialties: ['manicure', 'pedicure'],
      bio: 'Especialista em cuidados clássicos e técnicas em gel.',
      experienceYears: 7,
      weeklySchedule: {
        0: [],
        1: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        2: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
        3: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        4: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        5: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
        6: ['09:00', '10:00', '11:00']
      }
    },
    {
      id: 'prof-luiza',
      name: 'Luiza Costa',
      specialties: ['sobrancelha', 'manicure'],
      bio: 'Referência em design de sobrancelhas e atendimento premium.',
      experienceYears: 5,
      weeklySchedule: {
        0: [],
        1: ['10:00', '11:00', '12:00', '15:00', '16:00'],
        2: ['10:00', '11:00', '12:00', '14:00', '15:00'],
        3: ['10:00', '11:00', '12:00', '15:00', '16:00'],
        4: ['10:00', '11:00', '12:00', '14:00', '15:00'],
        5: ['10:00', '11:00', '12:00', '13:00', '14:00'],
        6: ['10:00', '11:00', '12:00']
      }
    },
    {
      id: 'prof-carla',
      name: 'Carla Menezes',
      specialties: ['pedicure', 'sobrancelha'],
      bio: 'Atendimento focado em bem-estar e acabamento artístico.',
      experienceYears: 8,
      weeklySchedule: {
        0: [],
        1: ['08:30', '09:30', '10:30', '13:30', '14:30', '15:30'],
        2: ['08:30', '09:30', '10:30', '13:30', '14:30', '15:30'],
        3: ['08:30', '09:30', '10:30', '13:30', '14:30', '15:30'],
        4: ['08:30', '09:30', '10:30', '13:30', '14:30', '15:30'],
        5: ['08:30', '09:30', '10:30', '13:30', '14:30'],
        6: ['08:30', '09:30', '10:30']
      }
    }
  ];

  getProfessionals(): Observable<Professional[]> {
    return of(this.professionals);
  }

  getProfessionalById(id: string): Observable<Professional | undefined> {
    return this.getProfessionals().pipe(
      map((professionals) => professionals.find((professional) => professional.id === id))
    );
  }

  getAvailableSlots(professionalId: string, date: string, bookings: Booking[]): string[] {
    const professional = this.professionals.find((entry) => entry.id === professionalId);
    if (!professional || !date) {
      return [];
    }

    const weekday = new Date(`${date}T00:00:00`).getDay() as keyof Professional['weeklySchedule'];
    const baseSchedule = professional.weeklySchedule[weekday] ?? [];

    const occupiedSlots = new Set(
      bookings
        .filter(
          (booking) =>
            booking.professionalId === professionalId &&
            booking.date === date &&
            booking.status !== 'cancelled'
        )
        .map((booking) => booking.time)
    );

    return baseSchedule.filter((slot) => !occupiedSlots.has(slot));
  }

  getWeeklyCapacityForDate(date: string): Observable<number> {
    const weekday = new Date(`${date}T00:00:00`).getDay() as keyof Professional['weeklySchedule'];
    return this.getProfessionals().pipe(
      map((professionals) =>
        professionals.reduce((capacity, professional) => {
          return capacity + (professional.weeklySchedule[weekday]?.length ?? 0);
        }, 0)
      )
    );
  }
}
