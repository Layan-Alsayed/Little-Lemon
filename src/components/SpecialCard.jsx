import { Link } from 'react-router-dom';

/** One dish card in the Weekly Specials section. */
export default function SpecialCard({ name, price, description, image, alt }) {
  return (
    <article className="card special-card">
      <img className="special-card__image" src={image} alt={alt} width="600" height="400" loading="lazy" />
      <div className="special-card__body">
        <div className="special-card__header">
          <h3 className="card-title">{name}</h3>
          <p className="special-card__price">
            <span className="visually-hidden">Price: </span>${price.toFixed(2)}
          </p>
        </div>
        <p className="special-card__description">{description}</p>
        <Link to="/order" className="special-card__link">
          Order a delivery <span aria-hidden="true">→</span>
          <span className="visually-hidden"> of {name}</span>
        </Link>
      </div>
    </article>
  );
}
