import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { authService } from '../../../services/authService';
import { APP_ROUTES, USER_ROLES } from '../../../utils/constants';

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: USER_ROLES.CREATOR,
  });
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
      const data = await authService.signup(form);
      localStorage.setItem('cb_token', data.token);
      localStorage.setItem('cb_user', JSON.stringify(data.user));
      navigate(data.user.role === USER_ROLES.BUSINESS ? APP_ROUTES.BUSINESS_DASHBOARD : APP_ROUTES.CREATOR_DASHBOARD);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="panel auth-panel">
      <h1>Create Account</h1>
      <form onSubmit={onSubmit} className="form-grid">
        <label>
          Full Name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={onChange} required />
        </label>
        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={onChange} minLength={6} required />
        </label>
        <label>
          Role
          <select name="role" value={form.role} onChange={onChange}>
            <option value={USER_ROLES.CREATOR}>Creator</option>
            <option value={USER_ROLES.BUSINESS}>Business</option>
          </select>
        </label>
        {error ? <p className="error-text">{error}</p> : null}
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create Account'}</button>
      </form>
      <p className="helper">
        Already registered? <Link to={APP_ROUTES.LOGIN}>Log in</Link>
      </p>
    </section>
  );
}
