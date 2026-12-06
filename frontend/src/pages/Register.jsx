
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  CheckCircle
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { registerUser } from '../services/authService';
import './Login.css';

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    const { name, email, password, confirmPassword } = formData;

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (name.trim().length > 100) {
      setError('Name must not exceed 100 characters.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password
      });

      login(response.user, response.token);

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-background-glow auth-glow-one"></div>
      <div className="auth-background-glow auth-glow-two"></div>

      <section className="auth-container">

        {/* LEFT SHOWCASE */}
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
              JOIN THE EVENTIFY COMMUNITY
            </span>

            <h1>
              Your journey
              <span> starts here.</span>
              <br />
              Create memories.
            </h1>

            <p>
              Create your Eventify account and unlock a world
              of exciting events, new connections, and
              unforgettable experiences.
            </p>

            <div className="auth-benefits">
              <div>
                <CheckCircle size={19} />
                <span>Discover amazing experiences</span>
              </div>

              <div>
                <CheckCircle size={19} />
                <span>Book and manage your tickets</span>
              </div>

              <div>
                <ShieldCheck size={19} />
                <span>Secure and simple registration</span>
              </div>
            </div>
          </div>

          <div className="auth-showcase-footer">
            EXPERIENCE MORE. LIVE MORE.
          </div>
        </div>

        {/* RIGHT REGISTER FORM */}
        <div className="auth-form-section">
          <div className="auth-form-wrapper">

            <div className="auth-mobile-brand">
              <CalendarDays size={23} />
              <span>Eventify</span>
            </div>

            <div className="auth-heading">
              <span>GET STARTED</span>
              <h2>Create your account</h2>
              <p>Join Eventify and discover your next experience.</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">

              {/* NAME */}
              <div className="auth-input-group">
                <label htmlFor="register-name">Full Name</label>

                <div className="auth-input-wrapper">
                  <User size={18} />

                  <input
                    id="register-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="auth-input-group">
                <label htmlFor="register-email">Email Address</label>

                <div className="auth-input-wrapper">
                  <Mail size={18} />

                  <input
                    id="register-email"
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

              {/* PASSWORD */}
              <div className="auth-input-group">
                <label htmlFor="register-password">Password</label>

                <div className="auth-input-wrapper">
                  <Lock size={18} />

                  <input
                    id="register-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Minimum 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    minLength={8}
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

              {/* CONFIRM PASSWORD */}
              <div className="auth-input-group">
                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>

                <div className="auth-input-wrapper">
                  <Lock size={18} />

                  <input
                    id="register-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    {showConfirmPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />
                    }
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="auth-error" role="alert">
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
                {!loading && <ArrowRight size={18} />}
              </button>

            </form>

            <div className="auth-switch">
              Already have an account?
              <Link to="/login">Sign In</Link>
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

export default Register;
