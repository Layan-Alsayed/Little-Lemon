import { Link } from 'react-router-dom';
import navLinks from '../data/navLinks';
import '../styles/Footer.css';

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com' },
  { label: 'Instagram', href: 'https://www.instagram.com' },
  { label: 'X (Twitter)', href: 'https://x.com' },
];

/** Site footer: logo, doormat navigation, contact details and social links. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <img src="/images/logo-light.svg" alt="Little Lemon logo" width="160" height="45" />
        </div>

        <nav aria-labelledby="footer-nav-heading">
          <h2 id="footer-nav-heading" className="site-footer__heading">Navigation</h2>
          <ul>
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-contact-heading">
          <h2 id="footer-contact-heading" className="site-footer__heading">Contact</h2>
          <address>
            <p>123 Lemon Street, Chicago, IL 60601</p>
            <p>
              <a href="tel:+13125550123">(312) 555-0123</a>
            </p>
            <p>
              <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
            </p>
          </address>
        </section>

        <section aria-labelledby="footer-social-heading">
          <h2 id="footer-social-heading" className="site-footer__heading">Social Media</h2>
          <ul>
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="site-footer__copy">© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
    </footer>
  );
}
