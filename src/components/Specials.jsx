import { Link } from 'react-router-dom';
import SpecialCard from './SpecialCard';
import specials from '../data/specials';
import '../styles/Specials.css';

/** "This week's specials" section on the homepage. */
export default function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-title">
      <div className="container">
        <div className="specials__header">
          <h2 id="specials-title" className="section-title">This week&apos;s specials!</h2>
          <Link to="/menu" className="button button--primary">
            Online Menu
          </Link>
        </div>
        <ul className="specials__grid" role="list">
          {specials.map((dish) => (
            <li key={dish.id}>
              <SpecialCard {...dish} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
