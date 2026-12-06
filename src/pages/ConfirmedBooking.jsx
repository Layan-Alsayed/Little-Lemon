import { Link, useLocation } from 'react-router-dom';
import { getLastBooking } from '../utils/storage';
import { formatDateLong } from '../utils/date';
import useDocumentTitle from '../hooks/useDocumentTitle';
import '../styles/ConfirmedBooking.css';

/**
 * "/confirmed" — shows the reservation just made.
 * Details come from router state; on a page refresh that state is gone,
 * so we fall back to the last booking saved in localStorage.
 */
export default function ConfirmedBooking() {
  useDocumentTitle('Booking Confirmed');
  const location = useLocation();
  const booking = location.state?.booking ?? getLastBooking();

  if (!booking) {
    return (
      <section className="confirmed container" aria-labelledby="confirmed-title">
        <h1 id="confirmed-title" className="display-title">No reservation found</h1>
        <p>We couldn&apos;t find a recent reservation. Would you like to make one?</p>
        <div className="confirmed__actions">
          <Link to="/booking" className="button button--primary">Reserve a Table</Link>
          <Link to="/" className="button button--secondary">Back to Home</Link>
        </div>
      </section>
    );
  }

  const guests = Number(booking.guests);

  return (
    <section className="confirmed container" aria-labelledby="confirmed-title">
      <p className="confirmed__icon" aria-hidden="true">✓</p>
      <h1 id="confirmed-title" className="display-title">Booking Confirmed!</h1>
      <p role="status">Thank you! Your table at Little Lemon is reserved. We look forward to seeing you.</p>

      <dl className="confirmed__details">
        <div>
          <dt>Date</dt>
          <dd>{formatDateLong(booking.date)}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{booking.time}</dd>
        </div>
        <div>
          <dt>Guests</dt>
          <dd>
            {guests} {guests === 1 ? 'guest' : 'guests'}
          </dd>
        </div>
        <div>
          <dt>Occasion</dt>
          <dd>{booking.occasion}</dd>
        </div>
      </dl>

      <div className="confirmed__actions">
        <Link to="/" className="button button--primary">Back to Home</Link>
      </div>
    </section>
  );
}
