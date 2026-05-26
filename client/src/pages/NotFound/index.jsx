import { Link } from 'react-router-dom';

import { APP_ROUTES } from '../../utils/constants';

export default function NotFoundPage() {
  return (
    <section className="panel">
      <h1>404</h1>
      <p>The page you requested does not exist.</p>
      <Link to={APP_ROUTES.HOME} className="btn-link">Back to Home</Link>
    </section>
  );
}
