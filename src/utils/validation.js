/**
 * Booking form validation.
 * Pure functions so they can be unit tested and reused by the form.
 * Each validator returns an error message, or an empty string when valid.
 */
import { parseDateInput, startOfDay, addDays, MAX_DAYS_AHEAD } from './date';

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const OCCASIONS = ['Birthday', 'Anniversary'];

export const validateDate = (value, today = new Date()) => {
  if (!value) return 'Please choose a date.';
  const date = parseDateInput(value);
  if (!date) return 'Please enter a valid date.';
  if (date < startOfDay(today)) return 'The date cannot be in the past.';
  if (date > addDays(today, MAX_DAYS_AHEAD)) {
    return `Reservations can only be made up to ${MAX_DAYS_AHEAD} days in advance.`;
  }
  return '';
};

export const validateTime = (value, availableTimes = []) => {
  if (!value) return 'Please choose a time.';
  if (!availableTimes.includes(value)) return 'That time is no longer available. Please pick another.';
  return '';
};

export const validateGuests = (value) => {
  if (value === '' || value === null || value === undefined) return 'Please enter the number of guests.';
  const n = Number(value);
  if (!Number.isInteger(n)) return 'Number of guests must be a whole number.';
  if (n < MIN_GUESTS) return `Minimum ${MIN_GUESTS} guest.`;
  if (n > MAX_GUESTS) {
    return `Maximum ${MAX_GUESTS} guests. For larger groups, please call us.`;
  }
  return '';
};

export const validateOccasion = (value) => {
  if (!value) return 'Please select an occasion.';
  if (!OCCASIONS.includes(value)) return 'Please select a valid occasion.';
  return '';
};

/** Validates the whole form. Returns { field: message } for invalid fields only. */
export const validateBooking = (values, availableTimes, today = new Date()) => {
  const errors = {
    date: validateDate(values.date, today),
    time: validateTime(values.time, availableTimes),
    guests: validateGuests(values.guests),
    occasion: validateOccasion(values.occasion),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
};

export const isBookingValid = (values, availableTimes, today) =>
  Object.keys(validateBooking(values, availableTimes, today)).length === 0;
