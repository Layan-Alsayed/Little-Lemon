import { describe, it, expect } from 'vitest';
import { fetchAPI, submitAPI, filterBookableTimes, submitBooking } from '../api/bookingApi';

describe('fetchAPI', () => {
  it('returns a non-empty list of HH:MM times between 17:00 and 23:30', () => {
    const times = fetchAPI(new Date(2026, 11, 10));
    expect(times.length).toBeGreaterThan(0);
    times.forEach((t) => expect(t).toMatch(/^(1[7-9]|2[0-3]):(00|30)$/));
  });

  it('is deterministic for the same date', () => {
    expect(fetchAPI(new Date(2026, 11, 10))).toEqual(fetchAPI(new Date(2026, 11, 10)));
  });

  it('throws for an invalid date', () => {
    expect(() => fetchAPI(new Date('nope'))).toThrow(/valid date/);
  });
});

describe('filterBookableTimes', () => {
  const times = ['17:00', '18:00', '19:00', '20:00'];

  it('removes times already booked', () => {
    const date = new Date(2026, 11, 10);
    const now = new Date(2026, 11, 6, 9, 0);
    expect(filterBookableTimes(times, date, ['18:00'], now)).toEqual(['17:00', '19:00', '20:00']);
  });

  it('removes times that have already passed today', () => {
    const today = new Date(2026, 11, 6);
    const now = new Date(2026, 11, 6, 18, 15);
    expect(filterBookableTimes(times, today, [], now)).toEqual(['19:00', '20:00']);
  });
});

describe('submitAPI / submitBooking', () => {
  it('accepts form data', async () => {
    expect(submitAPI({ date: '2026-12-10' })).toBe(true);
    await expect(submitBooking({ date: '2026-12-10' })).resolves.toBe(true);
  });

  it('rejects with a meaningful message when the API refuses', async () => {
    await expect(submitBooking(null)).rejects.toThrow(/could not confirm your reservation/);
  });
});
