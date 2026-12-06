import '../styles/About.css';

/** Restaurant story. id="about" is the target of the "About" nav link. */
export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container about__inner">
        <div className="about__text">
          <h2 id="about-title" className="display-title">Little Lemon</h2>
          <p className="subtitle">Chicago</p>
          <p>
            Little Lemon opened in 1995 when two brothers, Mario and Adrian, moved to Chicago to share the recipes
            they grew up with. What started as a small family kitchen is now a neighbourhood favourite, known for
            fresh, seasonal ingredients and warm hospitality.
          </p>
          <p>
            Mario runs the kitchen, giving traditional Mediterranean dishes a modern twist, while Adrian looks after
            the dining room and makes sure every guest feels at home.
          </p>
        </div>
        <div className="about__images">
          <img
            className="about__image about__image--back"
            src="/images/owners-a.svg"
            alt="Mario and Adrian standing in the restaurant kitchen"
            width="400"
            height="500"
            loading="lazy"
          />
          <img
            className="about__image about__image--front"
            src="/images/owners-b.svg"
            alt="Mario and Adrian preparing a dish together"
            width="400"
            height="500"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
