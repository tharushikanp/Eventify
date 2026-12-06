
import { Link, NavLink } from 'react-router-dom';

import {
  CalendarDays,
  Sun,
  Moon,
  LogOut,
  LayoutDashboard,
  Users
} from 'lucide-react';

import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

import './Navbar.css';

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          <CalendarDays size={28} />
          <span>Eventify</span>
        </Link>

        <div className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/about">About</NavLink>

          {isAuthenticated && user?.role === 'user' && (
            <>
              <NavLink to="/dashboard">
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>

              <NavLink to="/my-bookings">My Bookings</NavLink>
            </>
          )}

          {isAuthenticated && user?.role === 'organizer' && (
            <>
              <NavLink to="/organizer/dashboard">
                <LayoutDashboard size={16} />
                Dashboard
              </NavLink>

              <NavLink to="/organizer/events">My Events</NavLink>
            </>
          )}

          {isAuthenticated && user?.role === 'admin' && (
            <>
              <NavLink to="/admin/dashboard">
                <LayoutDashboard size={16} />
                Admin Dashboard
              </NavLink>

              <NavLink to="/admin/users">
                <Users size={16} />
                Manage Users
              </NavLink>
            </>
          )}
        </div>

        <div className="navbar-actions">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="login-link">
                Login
              </Link>

              <Link to="/register" className="register-btn">
                Get Started
              </Link>
            </>
          ) : (
            <>
              <span className="navbar-user-name">
                {user?.name || 'Account'}
              </span>

              <button
                type="button"
                className="login-link navbar-logout-btn"
                onClick={logout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          )}

          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
