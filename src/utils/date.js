/**
 * Date helpers.
 * <input type="date"> works with "YYYY-MM-DD" strings. `new Date("YYYY-MM-DD")`
 * parses that as UTC midnight, which shows up as the *previous* day in timezones
 * west of UTC, so we always parse/format in local time instead.
 */

/** Max number of days ahead a table can be reserved. */
export const MAX_DAYS_AHEAD = 90;

/** "2026-12-06" -> Date (local midnight). Returns null for invalid input. */
export const parseDateInput = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  // Reject impossible dates such as 2026-02-31 (JS would roll them over).
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return date;
};

/** Date -> "YYYY-MM-DD" in local time. */
export const formatDateInput = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

/** Local midnight of the given day. */
export const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date, days) => {
  const copy = startOfDay(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};

export const isToday = (date, now = new Date()) =>
  startOfDay(date).getTime() === startOfDay(now).getTime();

/** "2026-12-06" -> "Sunday, December 6, 2026" (falls back to the raw value). */
export const formatDateLong = (value) => {
  const date = parseDateInput(value);
  if (!date) return value;
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
