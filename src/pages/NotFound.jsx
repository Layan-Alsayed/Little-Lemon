import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

/** Shown for any unknown URL. */
export default function NotFound() {
  useDocumentTitle('Page Not Found');
  return (
    <section className="container simple-page" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="display-title">Page not found</h1>
      <p>Sorry, we couldn&apos;t find the page you were looking for.</p>
      <Link to="/" className="button button--primary">Back to Home</Link>
    </section>
  );
}
