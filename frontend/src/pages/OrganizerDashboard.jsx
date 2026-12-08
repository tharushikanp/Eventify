
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Ticket,
  Users,
  CheckCircle,
  Clock,
  ArrowRight,
  RefreshCw,
  MapPin
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { getMyEvents } from '../services/eventService';
import { getOrganizerBookings } from '../services/bookingService';

import './OrganizerDashboard.css';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/api\/?$/, '');

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=80';

const getImageUrl = (image) => {
  if (!image) return FALLBACK_IMAGE;

  if (image.startsWith('/uploads/')) {
    return `${API_BASE_URL}${image}`;
  }

  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }

  return FALLBACK_IMAGE;
};

function OrganizerDashboard() {
  const { user } = useAuth();

  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const [eventData, bookingData] = await Promise.all([
        getMyEvents(),
        getOrganizerBookings()
      ]);

      setEvents(Array.isArray(eventData) ? eventData : []);
      setBookings(Array.isArray(bookingData) ? bookingData : []);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const stats = useMemo(() => {
    const confirmed = bookings.filter(
      booking => booking.status === 'confirmed'
    );

    const pending = bookings.filter(
      booking => booking.status === 'pending'
    );

    return {
      totalEvents: events.length,
      totalBookings: bookings.length,
      confirmed: confirmed.length,
      pending: pending.length
    };
  }, [events, bookings]);

  const recentBookings = bookings.slice(0, 6);

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return 'Date unavailable';
    }

    return parsed.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <main className="organizer-dashboard">
      <section className="organizer-dashboard-welcome">
        <div>
          <span className="organizer-dashboard-eyebrow">
            EVENTIFY ORGANIZER PANEL
          </span>

          <h1>Welcome back, {user?.name || 'Organizer'}!</h1>

          <p>
            Manage your events and track your attendees in one place.
          </p>
        </div>

        <Link
          to="/organizer/events"
          className="organizer-dashboard-primary-btn"
        >
          <CalendarDays size={18} />
          Manage Events
        </Link>
      </section>

      {error && (
        <div className="organizer-dashboard-error">
          <span>{error}</span>

          <button onClick={loadDashboard}>
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      )}

      <section className="organizer-dashboard-stats">
        <div className="organizer-dashboard-stat">
          <div className="organizer-dashboard-stat-icon purple">
            <CalendarDays size={23} />
          </div>
          <div>
            <span>Total Events</span>
            <h2>{loading ? '...' : stats.totalEvents}</h2>
          </div>
        </div>

        <div className="organizer-dashboard-stat">
          <div className="organizer-dashboard-stat-icon blue">
            <Ticket size={23} />
          </div>
          <div>
            <span>Total Bookings</span>
            <h2>{loading ? '...' : stats.totalBookings}</h2>
          </div>
        </div>

        <div className="organizer-dashboard-stat">
          <div className="organizer-dashboard-stat-icon green">
            <Users size={23} />
          </div>
          <div>
            <span>Confirmed Participants</span>
            <h2>{loading ? '...' : stats.confirmed}</h2>
          </div>
        </div>

        <div className="organizer-dashboard-stat">
          <div className="organizer-dashboard-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <span>Pending Bookings</span>
            <h2>{loading ? '...' : stats.pending}</h2>
          </div>
        </div>
      </section>

      <section className="organizer-dashboard-panel">
        <div className="organizer-dashboard-heading">
          <div>
            <span className="organizer-dashboard-eyebrow">
              ATTENDEE ACTIVITY
            </span>
            <h2>Recent Bookings</h2>
          </div>
        </div>

        {loading ? (
          <div className="organizer-dashboard-empty">
            Loading bookings...
          </div>
        ) : recentBookings.length === 0 ? (
          <div className="organizer-dashboard-empty">
            <Users size={38} />
            <h3>No bookings yet</h3>
            <p>Bookings for your events will appear here.</p>
          </div>
        ) : (
          <div className="organizer-dashboard-bookings">
            {recentBookings.map(booking => (
              <div
                className="organizer-dashboard-booking"
                key={booking.id}
              >
                <div className="organizer-dashboard-booking-icon">
                  <Ticket size={21} />
                </div>

                <div className="organizer-dashboard-booking-info">
                  <h3>{booking.event_title || 'Event'}</h3>
                  <p>
                    {booking.customer_name || 'Customer'}
                    {' · '}
                    {formatDate(booking.booking_date)}
                  </p>
                </div>

                <span
                  className={`organizer-dashboard-status ${booking.status}`}
                >
                  {booking.status}
                </span>

                <span className="organizer-dashboard-booking-price">
                  LKR {Number(booking.price || 0).toLocaleString('en-US')}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="organizer-dashboard-panel organizer-dashboard-events">
        <div className="organizer-dashboard-heading">
          <div>
            <span className="organizer-dashboard-eyebrow">
              YOUR EVENTS
            </span>
            <h2>My Events</h2>
          </div>

          <Link
            to="/organizer/events"
            className="organizer-dashboard-view-all"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div className="organizer-dashboard-empty">
            Loading events...
          </div>
        ) : events.length === 0 ? (
          <div className="organizer-dashboard-empty">
            <CalendarDays size={38} />
            <h3>No events created</h3>
            <p>Create your first event to get started.</p>

            <Link
              to="/organizer/events"
              className="organizer-dashboard-primary-btn"
            >
              Create Event
            </Link>
          </div>
        ) : (
          <div className="organizer-dashboard-event-grid">
            {events.slice(0, 4).map(event => (
              <article
                className="organizer-dashboard-event-card"
                key={event.id}
              >
                <img
                  src={getImageUrl(event.image)}
                  alt={event.title}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== FALLBACK_IMAGE) {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }
                  }}
                />

                <div className="organizer-dashboard-event-info">
                  <span>{event.category || 'Event'}</span>
                  <h3>{event.title}</h3>

                  <p>
                    <CalendarDays size={15} />
                    {formatDate(event.date)}
                  </p>

                  <p>
                    <MapPin size={15} />
                    {event.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="organizer-dashboard-quick-link">
        <div>
          <CheckCircle size={25} />
          <div>
            <h3>Manage Your Events</h3>
            <p>Create, edit or remove your events.</p>
          </div>
        </div>

        <Link to="/organizer/events">
          Open Event Management <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default OrganizerDashboard;
