import TestimonialCard from './TestimonialCard';
import testimonials from '../data/testimonials';
import '../styles/Testimonials.css';

/** Customer testimonials section on the homepage. */
export default function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title" className="section-title">Testimonials</h2>
        <ul className="testimonials__grid" role="list">
          {testimonials.map((t) => (
            <li key={t.id}>
              <TestimonialCard {...t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
