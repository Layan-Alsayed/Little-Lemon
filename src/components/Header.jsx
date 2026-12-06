import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import navLinks from '../data/navLinks';
import '../styles/Header.css';

/**
 * Site header with logo and primary navigation.
 * Below 768px the links collapse behind an accessible hamburger button
 * (aria-expanded / aria-controls, closes on Escape and on navigation).
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="Little Lemon home">
          <img src="/images/logo.svg" alt="Little Lemon logo" width="160" height="45" />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="nav-toggle__bar" aria-hidden="true" />
          <span className="nav-toggle__bar" aria-hidden="true" />
          <span className="nav-toggle__bar" aria-hidden="true" />
        </button>

        <nav aria-label="Primary">
          <ul id="primary-navigation" className={`nav-list${menuOpen ? ' nav-list--open' : ''}`}>
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                {/* Hash links (e.g. About) point into the homepage, so they never show as "active". */}
                {to.includes('#') ? (
                  <Link to={to} className="nav-link">
                    {label}
                  </Link>
                ) : (
                  <NavLink to={to} end className="nav-link">
                    {label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
