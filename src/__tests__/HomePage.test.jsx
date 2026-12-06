import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

const renderHome = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

describe('HomePage', () => {
  it('renders the hero with a link to the booking page', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 1, name: 'Little Lemon' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Reserve a Table' })).toHaveAttribute('href', '/booking');
  });

  it('renders the weekly specials, testimonials and about sections', () => {
    renderHome();
    expect(screen.getByRole('heading', { name: /this week's specials/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Greek Salad' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Testimonials' })).toBeInTheDocument();
    expect(screen.getByLabelText('Rated 4 out of 5')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Little Lemon' })).toBeInTheDocument();
  });

  it('gives every image alt text', () => {
    renderHome();
    screen.getAllByRole('img').forEach((img) => expect(img).toHaveAttribute('alt'));
  });

  it('uses semantic landmarks', () => {
    renderHome();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  });
});

describe('Header navigation', () => {
  it('toggles the mobile menu and updates aria-expanded', async () => {
    const user = userEvent.setup();
    renderHome();
    const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('navigates to the booking page without a full reload', async () => {
    const user = userEvent.setup();
    renderHome();
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    await user.click(within(nav).getByRole('link', { name: 'Reservations' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Reserve a Table' })).toBeInTheDocument();
  });

  it('shows a not-found page for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
