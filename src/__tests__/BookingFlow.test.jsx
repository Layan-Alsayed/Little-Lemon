import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import * as api from '../api/bookingApi';
import { getBookings } from '../utils/storage';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

/** Fills the form on the booking page with valid values. */
const fillForm = async (user) => {
  const time = screen.getByLabelText('Choose time');
  await vi.waitFor(() => expect(time).toBeEnabled());
  await user.selectOptions(time, '19:00');
  await user.clear(screen.getByLabelText('Number of guests'));
  await user.type(screen.getByLabelText('Number of guests'), '3');
  await user.selectOptions(screen.getByLabelText('Occasion'), 'Birthday');
};

describe('booking flow (BookingPage + ConfirmedBooking)', () => {
  beforeEach(() => {
    // Fixed times so the test does not depend on the time of day it runs.
    vi.spyOn(api, 'getAvailableTimes').mockResolvedValue(['18:00', '19:00']);
  });

  it('loads the available times for the selected date', async () => {
    renderAt('/booking');
    expect(await screen.findByRole('option', { name: '19:00' })).toBeInTheDocument();
    expect(api.getAvailableTimes).toHaveBeenCalledTimes(1);
  });

  it('submits, saves the booking and shows the confirmation page', async () => {
    const user = userEvent.setup();
    renderAt('/booking');
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(await screen.findByRole('heading', { name: 'Booking Confirmed!' })).toBeInTheDocument();
    expect(screen.getByText('19:00')).toBeInTheDocument();
    expect(screen.getByText('3 guests')).toBeInTheDocument();
    expect(screen.getByText('Birthday')).toBeInTheDocument();
    expect(getBookings()).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'Back to Home' })).toHaveAttribute('href', '/');
  });

  it('shows an error message and stays on the form when submission fails', async () => {
    vi.spyOn(api, 'submitBooking').mockRejectedValue(new Error('Server unavailable'));
    const user = userEvent.setup();
    renderAt('/booking');
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(await screen.findByText('Server unavailable')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Reserve a Table' })).toBeInTheDocument();
    expect(getBookings()).toHaveLength(0);
  });

  it('shows an error message when times cannot be loaded', async () => {
    api.getAvailableTimes.mockRejectedValue(new Error('network'));
    renderAt('/booking');
    expect(await screen.findByText(/could not load available times/i)).toBeInTheDocument();
  });
});

describe('ConfirmedBooking without a booking', () => {
  it('explains that no booking was found and links to the booking page', () => {
    renderAt('/confirmed');
    expect(screen.getByRole('heading', { name: 'No reservation found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Reserve a Table' })).toHaveAttribute('href', '/booking');
  });
});
