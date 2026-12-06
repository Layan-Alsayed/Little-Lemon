import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import ConfirmedBooking from './pages/ConfirmedBooking';
import ComingSoon from './pages/ComingSoon';
import NotFound from './pages/NotFound';

/**
 * Route table. Every page shares the Layout (header, footer, skip link).
 * Menu, Order Online and Login are outside the capstone scope, so they
 * render a friendly "coming soon" page instead of a broken link.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="confirmed" element={<ConfirmedBooking />} />
        <Route path="menu" element={<ComingSoon title="Menu" />} />
        <Route path="order" element={<ComingSoon title="Order Online" />} />
        <Route path="login" element={<ComingSoon title="Login" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
