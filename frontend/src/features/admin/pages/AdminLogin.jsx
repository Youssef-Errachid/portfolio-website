import { useEffect, useState } from 'react';
import { useAdminAuth } from '../hooks/useAdminAuth';

export default function AdminLogin() {
  const { login, isAuthenticated, initializing } = useAdminAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      window.location.replace('/?admin=1');
    }
  }, [isAuthenticated]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError('');
    if (!username.trim() || !password) {
      setError('Enter your username and password.');
      return;
    }
    setSubmitting(true);
    try {
      await login(username.trim(), password);
      window.location.assign('/?admin=1');
    } catch (err) {
      setError(
        err?.status === 401
          ? 'Invalid username or password.'
          : err?.message || 'Unable to log in. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (initializing) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card admin-login-card--loading">
          <i className="fas fa-spinner fa-spin" aria-hidden="true" />
          <p>Checking admin session…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <a href="/" className="admin-login-back">
          <i className="fas fa-arrow-left" aria-hidden="true" />
          Back to portfolio
        </a>

        <div className="admin-login-brand">
          <span className="admin-login-brand__bracket">&lt;</span>
          <span>Admin</span>
          <span className="admin-login-brand__slash">/&gt;</span>
        </div>
        <h1 className="admin-login-title">Portfolio CMS</h1>
        <p className="admin-login-subtitle">
          Log in to edit the live portfolio content, images and projects.
        </p>

        <form className="admin-login-form" onSubmit={handleSubmit} noValidate>
          <label className="admin-field">
            <span className="admin-field__label">Username</span>
            <input
              type="text"
              className="admin-input"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) setError('');
              }}
              autoComplete="username"
              autoFocus
              disabled={submitting}
            />
          </label>

          <label className="admin-field">
            <span className="admin-field__label">Password</span>
            <input
              type="password"
              className="admin-input"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (error) setError('');
              }}
              autoComplete="current-password"
              disabled={submitting}
            />
          </label>

          {error && (
            <p className="admin-form-error admin-login-error" role="alert">
              <i className="fas fa-circle-exclamation" aria-hidden="true" />
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-btn admin-btn--primary admin-login-submit"
            disabled={submitting}
          >
            <i
              className={`fas ${submitting ? 'fa-spinner fa-spin' : 'fa-right-to-bracket'}`}
              aria-hidden="true"
            />
            {submitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        {import.meta.env.DEV && (
          <p className="admin-login-hint">
            Local dev default: <code>admin</code> / <code>admin123</code>
            <br />
            Configure with <code>ADMIN_USERNAME</code> and <code>ADMIN_PASSWORD</code>.
          </p>
        )}
      </div>
    </div>
  );
}
