import { describe, it, expect, vi } from 'vitest';
import { getBookings, saveBooking, getLastBooking, getBookedTimes, STORAGE_KEY } from '../utils/storage';

const booking = { date: '2026-12-10', time: '18:00', guests: 2, occasion: 'Birthday' };

describe('booking storage', () => {
  it('returns an empty list when nothing is stored', () => {
    expect(getBookings()).toEqual([]);
    expect(getLastBooking()).toBeNull();
  });

  it('saves and reads bookings', () => {
    expect(saveBooking(booking)).toBe(true);
    saveBooking({ ...booking, time: '20:00' });
    expect(getBookings()).toHaveLength(2);
    expect(getLastBooking().time).toBe('20:00');
    expect(getBookedTimes('2026-12-10')).toEqual(['18:00', '20:00']);
    expect(getBookedTimes('2026-12-11')).toEqual([]);
  });

  it('ignores corrupted data', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not json');
    expect(getBookings()).toEqual([]);
  });

  it('reports failure when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(saveBooking(booking)).toBe(false);
  });
});
