import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { getAvailableTimes, submitBooking } from '../api/bookingApi';
import { initializeTimes, updateTimes } from '../reducers/timesReducer';
import { formatDateInput, parseDateInput } from '../utils/date';
import { getBookedTimes, saveBooking } from '../utils/storage';
import useDocumentTitle from '../hooks/useDocumentTitle';
import '../styles/BookingPage.css';

/**
 * "/booking" — owns the booking data flow:
 *  1. load available times for the chosen date (via the reducer)
 *  2. submit the reservation to the API
 *  3. persist it to localStorage and go to the confirmation page
 */
export default function BookingPage() {
  useDocumentTitle('Reserve a Table');
  const navigate = useNavigate();
  const [timesState, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const initialDate = useRef(formatDateInput(new Date())).current;

  // Each lookup gets an id so a slow, outdated response can't overwrite a newer one.
  const latestRequest = useRef(0);

  const loadTimes = useCallback(async (dateValue) => {
    const requestId = ++latestRequest.current;
    const date = parseDateInput(dateValue);
    if (!date) {
      dispatch({ type: 'RESET' });
      return;
    }
    dispatch({ type: 'FETCH_START' });
    try {
      const times = await getAvailableTimes(date, getBookedTimes(dateValue));
      if (requestId === latestRequest.current) dispatch({ type: 'FETCH_SUCCESS', times });
    } catch {
      if (requestId === latestRequest.current) {
        dispatch({
          type: 'FETCH_ERROR',
          error: 'Sorry, we could not load available times. Please try again or call us.',
        });
      }
    }
  }, []);

  // Load times for the default date (today) on first render.
  useEffect(() => {
    loadTimes(initialDate);
  }, [loadTimes, initialDate]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await submitBooking(formData);
      const booking = { ...formData, id: `${Date.now()}`, createdAt: new Date().toISOString() };
      saveBooking(booking); // optional persistence; the booking still succeeds if storage is unavailable
      navigate('/confirmed', { state: { booking } });
    } catch (err) {
      setSubmitError(err?.message || 'Something went wrong while submitting your reservation. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <section className="booking-page" aria-labelledby="booking-title">
      <div className="booking-page__banner">
        <div className="container">
          <h1 id="booking-title" className="display-title">Reserve a Table</h1>
          <p className="subtitle">Little Lemon, Chicago</p>
        </div>
      </div>
      <div className="container booking-page__content">
        <p className="booking-page__intro">
          Pick a date to see which times are free, tell us how many guests are coming and what you&apos;re
          celebrating. All fields are required.
        </p>
        <BookingForm
          availableTimes={timesState.times}
          timesStatus={timesState.status}
          timesError={timesState.error}
          initialDate={initialDate}
          onDateChange={loadTimes}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitError={submitError}
        />
      </div>
    </section>
  );
}
