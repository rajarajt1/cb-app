import { Link } from 'react-router-dom';

import { APP_ROUTES } from '../../../utils/constants';

export default function ForgotPasswordPage() {
  return (
    <section className="panel">
      <h1>Forgot Password</h1>
      <p>This flow is planned for phase 2. For now, use your test credentials to continue MVP testing.</p>
      <Link to={APP_ROUTES.LOGIN} className="btn-link">Back to Login</Link>
    </section>
  );
}
