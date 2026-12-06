/** One customer review. The rating is exposed as text for screen readers. */
export default function TestimonialCard({ name, rating, image, review }) {
  return (
    <figure className="card testimonial-card">
      <p className="testimonial-card__rating" aria-label={`Rated ${rating} out of 5`}>
        <span aria-hidden="true">
          {'★'.repeat(rating)}
          {'☆'.repeat(5 - rating)}
        </span>
      </p>
      <div className="testimonial-card__person">
        <img src={image} alt={`Photo of ${name}`} width="60" height="60" loading="lazy" />
        <figcaption className="testimonial-card__name">{name}</figcaption>
      </div>
      <blockquote className="testimonial-card__review">
        <p>&ldquo;{review}&rdquo;</p>
      </blockquote>
    </figure>
  );
}
