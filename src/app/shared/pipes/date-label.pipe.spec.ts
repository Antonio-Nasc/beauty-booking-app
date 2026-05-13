import { DateLabelPipe } from './date-label.pipe';

describe('DateLabelPipe', () => {
  it('should format dates in pt-BR', () => {
    const pipe = new DateLabelPipe();
    expect(pipe.transform('2026-05-12')).toBe('12/05/2026');
  });
});
