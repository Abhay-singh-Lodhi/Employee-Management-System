import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.ts';
import '../pages/styles/Login.css';
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/login', { email, password });
      const data = response.data;
      if (data.token) {
        localStorage.setItem('jwt_token', data.token);
      }
      localStorage.setItem('role', data.role);

      if (data.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/employee/dashboard');
      }
    } catch (error: any) {
      if (error.response?.status === 429) {
        setError('Too many login attempts. Please wait 7 seconds.');

        return;
      } else {
        setError('Invalid email or password. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="login-page">
        <div className="login-brand">
          <div className="brand-logo">
            <div className="brand-logo-icon">🏢</div>
            <span className="brand-logo-name">WorkForce</span>
          </div>

          <div className="brand-tagline">
            <h2>Manage your team with confidence</h2>
            <p>
              A unified platform to track employees, manage roles, and keep your organization
              running smoothly.
            </p>
          </div>

          <div className="brand-stats">
            <div className="stat-item">
              <span>99.99%</span>
              <span>Uptime</span>
            </div>
            <div className="stat-item">
              <span>256-bit</span>
              <span>Encrypted</span>
            </div>
            <div className="stat-item">
              <span>24/7</span>
              <span>Support</span>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="login-form-panel">
          <div className="login-card">
            {/* Mobile-only logo */}
            <div className="mobile-logo">
              <div className="mobile-logo-icon">🏢</div>
              <span className="mobile-logo-name">WorkForce</span>
            </div>

            <div className="login-card-header">
              <h1>Welcome back</h1>
              <p>Sign in to your account to continue</p>
            </div>

            {error && (
              <div className="error-banner">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email address
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">✉️</span>
                  <input
                    id="email"
                    className="form-input"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    id="password"
                    className="form-input"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <div className="spinner" />
                    Signing in…
                  </>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
