import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm';
import { formatDateInput, addDays } from '../utils/date';

const TIMES = ['17:00', '18:00', '19:30'];
const tomorrow = formatDateInput(addDays(new Date(), 1));

const renderForm = (props = {}) => {
  const handlers = { onSubmit: vi.fn(), onDateChange: vi.fn() };
  render(<BookingForm availableTimes={TIMES} timesStatus="success" initialDate={tomorrow} {...handlers} {...props} />);
  return handlers;
};

/** Fills every field with valid values. */
const fillValidForm = async (user) => {
  await user.selectOptions(screen.getByLabelText('Choose time'), '18:00');
  await user.clear(screen.getByLabelText('Number of guests'));
  await user.type(screen.getByLabelText('Number of guests'), '4');
  await user.selectOptions(screen.getByLabelText('Occasion'), 'Anniversary');
};

describe('BookingForm', () => {
  it('renders every labelled field and the submit button', () => {
    renderForm();
    expect(screen.getByLabelText('Choose date')).toHaveAttribute('type', 'date');
    expect(screen.getByLabelText('Choose time')).toBeInTheDocument();
    expect(screen.getByLabelText('Number of guests')).toHaveAttribute('min', '1');
    expect(screen.getByLabelText('Number of guests')).toHaveAttribute('max', '10');
    expect(screen.getByLabelText('Occasion')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeInTheDocument();
  });

  it('lists the available times passed in as props', () => {
    renderForm();
    TIMES.forEach((t) => expect(screen.getByRole('option', { name: t })).toBeInTheDocument());
  });

  it('keeps the submit button disabled until the form is valid', async () => {
    const user = userEvent.setup();
    renderForm();
    const submit = screen.getByRole('button', { name: /make your reservation/i });
    expect(submit).toBeDisabled();

    await fillValidForm(user);
    expect(submit).toBeEnabled();
  });

  it('submits the form values', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(onSubmit).toHaveBeenCalledWith({ date: tomorrow, time: '18:00', guests: 4, occasion: 'Anniversary' });
  });

  it('shows an inline error and marks the field invalid when guests is out of range', async () => {
    const user = userEvent.setup();
    renderForm();
    const guests = screen.getByLabelText('Number of guests');
    await user.clear(guests);
    await user.type(guests, '12');

    expect(screen.getByText(/maximum 10 guests/i)).toBeInTheDocument();
    expect(guests).toHaveAttribute('aria-invalid', 'true');
    expect(guests).toHaveAttribute('aria-describedby', 'guests-error');
  });

  it('shows an error for a past date', () => {
    renderForm();
    fireEvent.change(screen.getByLabelText('Choose date'), { target: { value: '2000-01-01' } });
    expect(screen.getByText('The date cannot be in the past.')).toBeInTheDocument();
  });

  it('asks the parent for new times and clears the chosen time when the date changes', async () => {
    const user = userEvent.setup();
    const { onDateChange } = renderForm();
    await user.selectOptions(screen.getByLabelText('Choose time'), '18:00');

    const nextWeek = formatDateInput(addDays(new Date(), 7));
    fireEvent.change(screen.getByLabelText('Choose date'), { target: { value: nextWeek } });

    expect(onDateChange).toHaveBeenCalledWith(nextWeek);
    expect(screen.getByLabelText('Choose time')).toHaveValue('');
  });

  it('shows required-field errors after a field is left empty', async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByLabelText('Occasion'));
    await user.tab();
    expect(screen.getByText('Please select an occasion.')).toBeInTheDocument();
  });

  it('tells the user when no times are available', () => {
    renderForm({ availableTimes: [] });
    expect(screen.getByText(/no tables are available on this date/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Choose time')).toBeDisabled();
  });

  it('shows a loading state while times are being fetched', () => {
    renderForm({ availableTimes: [], timesStatus: 'loading' });
    expect(screen.getByText('Loading available times…')).toBeInTheDocument();
  });

  it('shows the times error and submission error messages', () => {
    renderForm({ availableTimes: [], timesStatus: 'error', timesError: 'Could not load times', submitError: 'Submit failed' });
    expect(screen.getByText('Could not load times')).toBeInTheDocument();
    expect(screen.getByText('Submit failed')).toBeInTheDocument();
  });
});
