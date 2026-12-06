import { describe, it, expect } from 'vitest';
import {
  validateDate,
  validateTime,
  validateGuests,
  validateOccasion,
  validateBooking,
  isBookingValid,
} from '../utils/validation';

// Fixed "today" so the tests don't depend on when they run.
const TODAY = new Date(2026, 11, 6, 12, 0); // 6 Dec 2026, noon
const TIMES = ['17:00', '18:30', '20:00'];

describe('validateDate', () => {
  it('requires a date', () => {
    expect(validateDate('', TODAY)).toBe('Please choose a date.');
  });
  it('rejects malformed and impossible dates', () => {
    expect(validateDate('06/12/2026', TODAY)).toBe('Please enter a valid date.');
    expect(validateDate('2027-02-31', TODAY)).toBe('Please enter a valid date.');
  });
  it('rejects dates in the past', () => {
    expect(validateDate('2026-12-05', TODAY)).toBe('The date cannot be in the past.');
  });
  it('accepts today and future dates', () => {
    expect(validateDate('2026-12-06', TODAY)).toBe('');
    expect(validateDate('2026-12-24', TODAY)).toBe('');
  });
  it('rejects dates more than 90 days ahead', () => {
    expect(validateDate('2027-06-01', TODAY)).toMatch(/up to 90 days/);
  });
});

describe('validateTime', () => {
  it('requires a time', () => {
    expect(validateTime('', TIMES)).toBe('Please choose a time.');
  });
  it('rejects a time that is not available', () => {
    expect(validateTime('19:00', TIMES)).toMatch(/no longer available/);
  });
  it('accepts an available time', () => {
    expect(validateTime('18:30', TIMES)).toBe('');
  });
});

describe('validateGuests', () => {
  it.each([
    ['', 'Please enter the number of guests.'],
    ['0', 'Minimum 1 guest.'],
    ['-3', 'Minimum 1 guest.'],
    ['11', 'Maximum 10 guests. For larger groups, please call us.'],
    ['2.5', 'Number of guests must be a whole number.'],
    ['abc', 'Number of guests must be a whole number.'],
  ])('rejects %j', (input, message) => {
    expect(validateGuests(input)).toBe(message);
  });
  it.each(['1', '5', '10', 4])('accepts %j', (input) => {
    expect(validateGuests(input)).toBe('');
  });
});

describe('validateOccasion', () => {
  it('requires one of the listed occasions', () => {
    expect(validateOccasion('')).toBe('Please select an occasion.');
    expect(validateOccasion('Wedding')).toBe('Please select a valid occasion.');
    expect(validateOccasion('Birthday')).toBe('');
    expect(validateOccasion('Anniversary')).toBe('');
  });
});

describe('validateBooking', () => {
  const valid = { date: '2026-12-10', time: '18:30', guests: '4', occasion: 'Birthday' };

  it('returns no errors for a valid booking', () => {
    expect(validateBooking(valid, TIMES, TODAY)).toEqual({});
    expect(isBookingValid(valid, TIMES, TODAY)).toBe(true);
  });

  it('returns one message per invalid field', () => {
    const errors = validateBooking({ date: '', time: '', guests: '20', occasion: '' }, TIMES, TODAY);
    expect(Object.keys(errors).sort()).toEqual(['date', 'guests', 'occasion', 'time']);
    expect(isBookingValid({ ...valid, guests: '0' }, TIMES, TODAY)).toBe(false);
  });
});
