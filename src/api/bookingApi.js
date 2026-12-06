/**
 * Booking API
 * -----------
 * Local copy of the Meta capstone mock API (fetchAPI / submitAPI), wrapped in
 * Promises so the rest of the app treats it like a real network service.
 *
 * Keeping it local (instead of loading a remote <script>) means the app works
 * offline, the API can be mocked in unit tests, and there is no third-party
 * script injected into the page.
 */
import { isToday } from '../utils/date';

/** Deterministic pseudo-random generator so a given date always returns the same times. */
const seededRandom = (seed) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
};

/**
 * Returns the raw list of times ("17:00" … "23:30") the restaurant offers on `date`.
 * @param {Date} date
 * @returns {string[]}
 */
export const fetchAPI = (date) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new Error('A valid date is required to look up available times.');
  }
  const result = [];
  const random = seededRandom(date.getDate());
  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.5) result.push(`${hour}:00`);
    if (random() < 0.5) result.push(`${hour}:30`);
  }
  return result;
};

/**
 * Accepts a reservation. The mock always succeeds when it receives data.
 * @param {object} formData
 * @returns {boolean}
 */
export const submitAPI = (formData) => Boolean(formData);

/**
 * Removes times that are no longer bookable:
 *  - times already reserved on this device (see utils/storage.js)
 *  - times earlier than "now" when the chosen date is today
 */
export const filterBookableTimes = (times, date, bookedTimes = [], now = new Date()) =>
  times.filter((time) => {
    if (bookedTimes.includes(time)) return false;
    if (isToday(date, now)) {
      const [h, m] = time.split(':').map(Number);
      const slot = new Date(date);
      slot.setHours(h, m, 0, 0);
      return slot > now;
    }
    return true;
  });

/** Async wrapper used by the UI. Rejects if the lookup fails. */
export const getAvailableTimes = async (date, bookedTimes = []) =>
  filterBookableTimes(fetchAPI(date), date, bookedTimes);

/** Async wrapper used by the UI. Rejects if the API refuses the booking. */
export const submitBooking = async (formData) => {
  const ok = submitAPI(formData);
  if (!ok) {
    throw new Error('We could not confirm your reservation. Please try again.');
  }
  return true;
};
