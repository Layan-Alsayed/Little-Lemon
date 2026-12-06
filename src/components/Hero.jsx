import { Link } from 'react-router-dom';
import '../styles/Hero.css';

/** Homepage banner with the restaurant intro and the main call to action. */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 id="hero-title" className="display-title">Little Lemon</h1>
          <p className="subtitle">Chicago</p>
          <p className="hero__lead">
            We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern
            twist.
          </p>
          <Link to="/booking" className="button button--primary">
            Reserve a Table
          </Link>
        </div>
        <img
          className="hero__image"
          src="/images/hero.svg"
          alt="A colourful plate of Mediterranean food prepared by our chef"
          width="600"
          height="400"
        />
      </div>
    </section>
  );
}
