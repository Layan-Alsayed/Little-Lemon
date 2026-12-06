import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

/** Placeholder for pages that are outside the scope of this project. */
export default function ComingSoon({ title }) {
  useDocumentTitle(title);
  return (
    <section className="container simple-page" aria-labelledby="coming-soon-title">
      <h1 id="coming-soon-title" className="display-title">{title}</h1>
      <p>This page is coming soon. In the meantime, you can reserve a table online.</p>
      <Link to="/booking" className="button button--primary">Reserve a Table</Link>
    </section>
  );
}
