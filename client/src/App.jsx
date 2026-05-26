import { NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';

import './App.css';
import { APP_ROUTES } from './utils/constants';
import HomePage from './pages/Home';
import LoginPage from './pages/Auth/Login';
import SignupPage from './pages/Auth/Signup';
import ForgotPasswordPage from './pages/Auth/ForgotPassword';
import CreatorListPage from './pages/Explore/CreatorList';
import CampaignListPage from './pages/Explore/CampaignList';
import CreatorDetailsPage from './pages/Creator/[id]';
import CampaignDetailsPage from './pages/Campaign/[id]';
import CreatorDashboardPage from './pages/Dashboard/CreatorDashboard';
import BusinessDashboardPage from './pages/Dashboard/BusinessDashboard';
import MessagesPage from './pages/Messages';
import SettingsPage from './pages/Settings';
import NotFoundPage from './pages/NotFound';

function getSessionUser() {
  try {
    const value = localStorage.getItem('cb_user');
    return value ? JSON.parse(value) : null;
  } catch (_error) {
    return null;
  }
}

function ProtectedRoute({ user, children, roles }) {
  if (!user) {
    return <Navigate to={APP_ROUTES.LOGIN} replace />;
  }
  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to={APP_ROUTES.HOME} replace />;
  }
  return children;
}

export default function App() {
  const navigate = useNavigate();
  const user = getSessionUser();

  const logout = () => {
    localStorage.removeItem('cb_token');
    localStorage.removeItem('cb_user');
    navigate(APP_ROUTES.LOGIN);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Creators Bridge</div>
        <nav className="nav-links">
          <NavLink to={APP_ROUTES.HOME}>Home</NavLink>
          <NavLink to={APP_ROUTES.CREATOR_LIST}>Creators</NavLink>
          <NavLink to={APP_ROUTES.CAMPAIGN_LIST}>Campaigns</NavLink>
          <NavLink to={APP_ROUTES.MESSAGES}>Messages</NavLink>
          <NavLink to={APP_ROUTES.SETTINGS}>Settings</NavLink>
        </nav>
        <div className="auth-actions">
          {user ? (
            <>
              <span className="user-pill">{user.name} ({user.role})</span>
              <button type="button" onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to={APP_ROUTES.LOGIN}>Login</NavLink>
              <NavLink to={APP_ROUTES.SIGNUP}>Signup</NavLink>
            </>
          )}
        </div>
      </header>

      <main className="page-wrap">
        <Routes>
          <Route path={APP_ROUTES.HOME} element={<HomePage />} />
          <Route path={APP_ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={APP_ROUTES.SIGNUP} element={<SignupPage />} />
          <Route path={APP_ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />

          <Route path={APP_ROUTES.CREATOR_LIST} element={<CreatorListPage />} />
          <Route path={APP_ROUTES.CAMPAIGN_LIST} element={<CampaignListPage />} />
          <Route path={APP_ROUTES.CREATOR_DETAILS} element={<CreatorDetailsPage />} />
          <Route path={APP_ROUTES.CAMPAIGN_DETAILS} element={<CampaignDetailsPage />} />

          <Route
            path={APP_ROUTES.CREATOR_DASHBOARD}
            element={
              <ProtectedRoute user={user} roles={['creator']}>
                <CreatorDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={APP_ROUTES.BUSINESS_DASHBOARD}
            element={
              <ProtectedRoute user={user} roles={['business']}>
                <BusinessDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={APP_ROUTES.MESSAGES}
            element={
              <ProtectedRoute user={user}>
                <MessagesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={APP_ROUTES.SETTINGS}
            element={
              <ProtectedRoute user={user}>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
