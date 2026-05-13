/**
 * Catálogo central de serviços oferecidos pelo salão.
 */
export type ServiceCode = 'manicure' | 'pedicure' | 'sobrancelha';

export interface BeautyService {
  code: ServiceCode;
  name: string;
  durationMinutes: number;
  price: number;
  color: string;
}

export const SERVICE_CATALOG: ReadonlyArray<BeautyService> = [
  {
    code: 'manicure',
    name: 'Manicure',
    durationMinutes: 50,
    price: 55,
    color: '#f43f5e'
  },
  {
    code: 'pedicure',
    name: 'Pedicure',
    durationMinutes: 70,
    price: 70,
    color: '#f97316'
  },
  {
    code: 'sobrancelha',
    name: 'Sobrancelha',
    durationMinutes: 35,
    price: 45,
    color: '#0ea5e9'
  }
] as const;
