import { useMemo, useState } from 'react';
import { validateBooking, MIN_GUESTS, MAX_GUESTS, OCCASIONS } from '../utils/validation';
import { formatDateInput, addDays, MAX_DAYS_AHEAD } from '../utils/date';
import '../styles/BookingForm.css';

/**
 * Table reservation form.
 *
 * Presentational + validation only: the parent (BookingPage) owns the API
 * calls and passes in the available times and their loading status.
 *
 * Validation runs on every change. Errors appear once a field has been
 * touched (blurred or changed), and the submit button stays disabled until
 * every field is valid.
 *
 * Props:
 *  - availableTimes: string[]          times for the selected date
 *  - timesStatus: 'idle'|'loading'|'success'|'error'
 *  - timesError: string                message when times failed to load
 *  - initialDate: "YYYY-MM-DD"
 *  - onDateChange(date: string)        called when a valid-looking date is picked
 *  - onSubmit(values)                  called with the validated form values
 *  - isSubmitting: boolean
 *  - submitError: string               message when the API refused the booking
 */
export default function BookingForm({
  availableTimes = [],
  timesStatus = 'success',
  timesError = '',
  initialDate,
  onDateChange,
  onSubmit,
  isSubmitting = false,
  submitError = '',
}) {
  const today = new Date();
  const [values, setValues] = useState({
    date: initialDate ?? formatDateInput(today),
    time: '',
    guests: '1',
    occasion: '',
  });
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validateBooking(values, availableTimes), [values, availableTimes]);
  const isValid = Object.keys(errors).length === 0;
  const isLoadingTimes = timesStatus === 'loading';
  const noTimesAvailable = timesStatus === 'success' && availableTimes.length === 0 && !errors.date;

  const showError = (field) => Boolean(touched[field] && errors[field]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));

    if (name === 'date') {
      // A new date means a new list of times, so the old choice is cleared.
      setValues((v) => ({ ...v, date: value, time: '' }));
      setTouched((t) => ({ ...t, time: false }));
      onDateChange?.(value);
      return;
    }
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Show every error if somehow submitted while invalid (e.g. pressing Enter).
    setTouched({ date: true, time: true, guests: true, occasion: true });
    if (!isValid || isSubmitting) return;
    onSubmit?.({ ...values, guests: Number(values.guests) });
  };

  /** Props shared by every input for accessible error reporting. */
  const a11yProps = (field) => ({
    'aria-invalid': showError(field),
    'aria-describedby': showError(field) ? `${field}-error` : undefined,
    'aria-required': true,
  });

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="booking-form-title">
      <h2 id="booking-form-title" className="visually-hidden">
        Reservation details
      </h2>

      {/* Date */}
      <div className="form-field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={values.date}
          min={formatDateInput(today)}
          max={formatDateInput(addDays(today, MAX_DAYS_AHEAD))}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          {...a11yProps('date')}
        />
        {showError('date') && (
          <p id="date-error" className="form-error" role="alert">
            {errors.date}
          </p>
        )}
      </div>

      {/* Time */}
      <div className="form-field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={values.time}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={isLoadingTimes || Boolean(errors.date) || availableTimes.length === 0}
          required
          {...a11yProps('time')}
        >
          <option value="">{isLoadingTimes ? 'Loading times…' : 'Select a time'}</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {/* Live region so screen readers hear loading / empty / error states. */}
        <div aria-live="polite">
          {isLoadingTimes && <p className="form-hint">Loading available times…</p>}
          {timesStatus === 'error' && (
            <p className="form-error" role="alert">
              {timesError}
            </p>
          )}
          {noTimesAvailable && (
            <p className="form-error">No tables are available on this date. Please choose another date.</p>
          )}
        </div>
        {showError('time') && !noTimesAvailable && timesStatus !== 'error' && (
          <p id="time-error" className="form-error" role="alert">
            {errors.time}
          </p>
        )}
      </div>

      {/* Guests */}
      <div className="form-field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          inputMode="numeric"
          min={MIN_GUESTS}
          max={MAX_GUESTS}
          step="1"
          value={values.guests}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          {...a11yProps('guests')}
        />
        {showError('guests') ? (
          <p id="guests-error" className="form-error" role="alert">
            {errors.guests}
          </p>
        ) : (
          <p className="form-hint">
            Between {MIN_GUESTS} and {MAX_GUESTS} guests.
          </p>
        )}
      </div>

      {/* Occasion */}
      <div className="form-field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={values.occasion}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          {...a11yProps('occasion')}
        >
          <option value="">Select an occasion</option>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {showError('occasion') && (
          <p id="occasion-error" className="form-error" role="alert">
            {errors.occasion}
          </p>
        )}
      </div>

      {submitError && (
        <p className="form-error form-error--banner" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className="button button--primary booking-form__submit"
        disabled={!isValid || isSubmitting}
        aria-disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? 'Submitting…' : 'Make Your Reservation'}
      </button>
    </form>
  );
}
