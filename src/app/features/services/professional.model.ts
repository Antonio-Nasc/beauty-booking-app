import { ServiceCode } from '../booking/models/service.model';

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface Professional {
  id: string;
  name: string;
  specialties: ServiceCode[];
  bio: string;
  experienceYears: number;
  weeklySchedule: Record<Weekday, string[]>;
}
