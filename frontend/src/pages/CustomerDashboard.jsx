
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Ticket,
  Clock,
  CheckCircle,
  ArrowRight,
  CalendarCheck,
  RefreshCw
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { getMyBookings } from '../services/bookingService';
import './CustomerDashboard.css';

function CustomerDashboard() {
  const { user } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getMyBookings();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const stats = useMemo(() => {
    const confirmed = bookings.filter(b => b.status === 'confirmed');
    const pending = bookings.filter(b => b.status === 'pending');
    const upcoming = confirmed.filter(b => {
      if (!b.event_date) return false;

      const eventDate = new Date(b.event_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return !Number.isNaN(eventDate.getTime()) && eventDate >= today;
    });

    return {
      total: bookings.length,
      confirmed: confirmed.length,
      pending: pending.length,
      upcoming: upcoming.length
    };
  }, [bookings]);

  const recentBookings = bookings.slice(0, 5);

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return 'Date unavailable';

    return parsedDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <main className="customer-dashboard">
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">CUSTOMER DASHBOARD</span>
          <h1>Welcome back, {user?.name || 'Customer'}!</h1>
          <p>Manage your bookings and keep track of your event experiences.</p>
        </div>

        <Link to="/events" className="dashboard-explore-btn">
          Explore Events <ArrowRight size={18} />
        </Link>
      </section>

      {error && (
        <div className="dashboard-error">
          <span>{error}</span>
          <button onClick={loadBookings}>
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      )}

      <section className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon purple">
            <Ticket size={22} />
          </div>
          <div>
            <span>Total Bookings</span>
            <h2>{loading ? '...' : stats.total}</h2>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <span>Confirmed Tickets</span>
            <h2>{loading ? '...' : stats.confirmed}</h2>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <span>Pending Bookings</span>
            <h2>{loading ? '...' : stats.pending}</h2>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon blue">
            <CalendarCheck size={22} />
          </div>
          <div>
            <span>Upcoming Events</span>
            <h2>{loading ? '...' : stats.upcoming}</h2>
          </div>
        </div>
      </section>

      <section className="dashboard-content-card">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-eyebrow">YOUR ACTIVITY</span>
            <h2>Recent Bookings</h2>
          </div>

          <Link to="/my-bookings" className="dashboard-view-all">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="dashboard-empty">
            Loading your bookings...
          </div>
        ) : recentBookings.length === 0 ? (
          <div className="dashboard-empty">
            <CalendarDays size={38} />
            <h3>No bookings yet</h3>
            <p>Discover exciting events and book your first ticket.</p>
            <Link to="/events" className="dashboard-empty-btn">
              Explore Events
            </Link>
          </div>
        ) : (
          <div className="dashboard-booking-list">
            {recentBookings.map(booking => (
              <div className="dashboard-booking-item" key={booking.id}>
                <div className="dashboard-booking-icon">
                  <CalendarDays size={22} />
                </div>

                <div className="dashboard-booking-info">
                  <h3>{booking.event_title || 'Event'}</h3>
                  <p>
                    Booking #{booking.id} · {formatDate(booking.event_date)}
                  </p>
                </div>

                <span
                  className={`dashboard-status ${booking.status}`}
                >
                  {booking.status}
                </span>

                <span className="dashboard-booking-price">
                  Rs. {Number(booking.price || 0).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="dashboard-quick-links">
        <Link to="/my-bookings" className="dashboard-quick-card">
          <Ticket size={24} />
          <div>
            <h3>My Bookings</h3>
            <p>View bookings and access your QR tickets.</p>
          </div>
          <ArrowRight size={18} />
        </Link>

        <Link to="/events" className="dashboard-quick-card">
          <CalendarDays size={24} />
          <div>
            <h3>Discover Events</h3>
            <p>Find your next unforgettable experience.</p>
          </div>
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default CustomerDashboard;
