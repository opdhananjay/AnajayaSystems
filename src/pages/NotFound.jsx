import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../seo/Seo';

/** Shown for unknown routes and unknown product slugs. Not indexed. */
const NotFound = () => (
  <>
    <Seo
      title="Page not found"
      description="The page you were looking for does not exist."
      pathname="/404"
      noIndex
    />
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <p className="font-mono text-sm text-marigold-700">404</p>
        <h1 className="h-section mt-4">We couldn’t find that page.</h1>
        <p className="lead mt-4">
          The link may be out of date, or the page may have moved. These are good places to start:
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary">Go to the homepage</Link>
          <Link to="/products" className="btn btn-secondary">
            View products <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default NotFound;
