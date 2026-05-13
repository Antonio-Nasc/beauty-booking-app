import { BookingStatusLabelPipe } from './booking-status-label.pipe';

describe('BookingStatusLabelPipe', () => {
  it('should format booked status in Portuguese', () => {
    const pipe = new BookingStatusLabelPipe();
    expect(pipe.transform('scheduled')).toBe('Agendado');
  });
});
