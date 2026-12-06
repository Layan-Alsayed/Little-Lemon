/**
 * Booking persistence in localStorage.
 * Every function is wrapped in try/catch: storage can be unavailable
 * (private browsing, quota exceeded, disabled cookies) and the app must
 * keep working without it.
 */
export const STORAGE_KEY = 'littleLemon.bookings';

export const getBookings = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/** Saves a booking. Returns false if it could not be stored. */
export const saveBooking = (booking) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...getBookings(), booking]));
    return true;
  } catch {
    return false;
  }
};

export const getLastBooking = () => {
  const bookings = getBookings();
  return bookings.length ? bookings[bookings.length - 1] : null;
};

/** Times already booked on this device for a "YYYY-MM-DD" date. */
export const getBookedTimes = (date) =>
  getBookings()
    .filter((b) => b.date === date)
    .map((b) => b.time);
