import { ServiceCode } from './service.model';

export type BookingStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled';

/**
 * Entidade principal de agendamento utilizada pelo domínio de booking.
 */
export interface Booking {
  id: string;
  clientName: string;
  clientPhone: string;
  professionalId: string;
  professionalName: string;
  serviceCode: ServiceCode;
  date: string;
  time: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingFilters {
  professionalId?: string;
  serviceCode?: ServiceCode | '';
  date?: string;
  status?: BookingStatus | '';
}

export type NewBookingPayload = Omit<
  Booking,
  'id' | 'status' | 'createdAt' | 'updatedAt'
> & {
  status?: BookingStatus;
};

export type BookingUpdatePayload = Partial<
  Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>
>;

export interface ServiceDemandPoint {
  serviceCode: ServiceCode;
  total: number;
}

export interface WeeklyOccupancyPoint {
  dayLabel: string;
  date: string;
  booked: number;
  capacity: number;
  occupancy: number;
}

export interface DashboardStats {
  totalBookings: number;
  activeBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  serviceDemand: ServiceDemandPoint[];
  weeklyOccupancy: WeeklyOccupancyPoint[];
}
