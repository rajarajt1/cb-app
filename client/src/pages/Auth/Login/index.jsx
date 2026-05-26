import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { authService } from '../../../services/authService';
import { APP_ROUTES } from '../../../utils/constants';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const data = await authService.login(form);
      localStorage.setItem('cb_token', data.token);
      localStorage.setItem('cb_user', JSON.stringify(data.user));
      navigate(data.user.role === 'business' ? APP_ROUTES.BUSINESS_DASHBOARD : APP_ROUTES.CREATOR_DASHBOARD);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="panel auth-panel">
      <h1>Log In</h1>
      <p className="helper">Demo accounts: business@demo.com / demo123, creator@demo.com / demo123</p>
      <form onSubmit={onSubmit} className="form-grid">
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={onChange} required />
        </label>
        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={onChange} required />
        </label>
        {error ? <p className="error-text">{error}</p> : null}
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Log In'}</button>
      </form>
      <p className="helper">
        No account yet? <Link to={APP_ROUTES.SIGNUP}>Create one</Link>
      </p>
    </section>
  );
}
