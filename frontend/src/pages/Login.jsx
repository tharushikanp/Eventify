
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/authService';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email.trim() || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({
        email: formData.email.trim(),
        password: formData.password
      });

      login(response.user, response.token);

      const destination = location.state?.from?.pathname || (
        response.user.role === 'admin'
          ? '/admin/dashboard'
          : '/dashboard'
      );

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-background-glow auth-glow-one"></div>
      <div className="auth-background-glow auth-glow-two"></div>

      <section className="auth-container">

        <div className="auth-showcase">
          <Link to="/" className="auth-brand">
            <span className="auth-brand-icon">
              <CalendarDays size={23} />
            </span>
            <span>Eventify</span>
          </Link>

          <div className="auth-showcase-content">
            <span className="auth-eyebrow">
              <Sparkles size={15} />
              YOUR NEXT EXPERIENCE STARTS HERE
            </span>

            <h1>
              Every event has
              <span> a story.</span>
              <br />
              Be part of yours.
            </h1>

            <p>
              Discover amazing experiences, connect with people,
              and make every moment unforgettable with Eventify.
            </p>

            <div className="auth-benefits">
              <div>
                <ShieldCheck size={19} />
                <span>Secure account access</span>
              </div>
              <div>
                <CalendarDays size={19} />
                <span>Discover exciting events</span>
              </div>
            </div>
          </div>

          <div className="auth-showcase-footer">
            EXPERIENCE MORE. LIVE MORE.
          </div>
        </div>

        <div className="auth-form-section">
          <div className="auth-form-wrapper">

            <div className="auth-mobile-brand">
              <CalendarDays size={23} />
              <span>Eventify</span>
            </div>

            <div className="auth-heading">
              <span>WELCOME BACK</span>
              <h2>Sign in to Eventify</h2>
              <p>Enter your details to access your account.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">

              <div className="auth-input-group">
                <label htmlFor="login-email">Email Address</label>

                <div className="auth-input-wrapper">
                  <Mail size={18} />
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label htmlFor="login-password">Password</label>

                <div className="auth-input-wrapper">
                  <Lock size={18} />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="auth-error" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
                {!loading && <ArrowRight size={18} />}
              </button>

            </form>

            <div className="auth-switch">
              Don't have an account?
              <Link to="/register">Create Account</Link>
            </div>

            <div className="auth-secure-note">
              <ShieldCheck size={15} />
              Your information is protected and secure.
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}

export default Login;
