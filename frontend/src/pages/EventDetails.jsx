
import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  ShieldCheck,
  Users,
  Sparkles,
  Wallet,
  CheckCircle2,
  Share2
} from 'lucide-react';

import { getEventById } from '../services/eventService';
import { createBooking } from '../services/bookingService';
import { useAuth } from '../context/AuthContext';

import './EventDetails.css';

const formatTime = (time) => {
  if (!time) return '';

  const [hours, minutes] = String(time).split(':');
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

function EventDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useAuth();

  const [event, setEvent] = useState(location.state?.event || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getEventById(id);
        setEvent(data);
      } catch (err) {
        setEvent(null);
        setError(err.message || 'Unable to load event.');
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  const handleBookTicket = async () => {
    setBookingError('');

    if (!isAuthenticated) {
      navigate('/login', {
        state: { from: location }
      });
      return;
    }

    if (user?.role !== 'user') {
      setBookingError('Only customer accounts can book event tickets.');
      return;
    }

    try {
      setBookingLoading(true);

      const result = await createBooking(event.id);

      navigate(`/payment/${result.booking.id}`, {
        state: { booking: result.booking }
      });
    } catch (err) {
      setBookingError(err.message || 'Unable to create booking.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="event-details-page">
        <div className="event-not-found">
          <h1>Loading Event...</h1>
        </div>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="event-details-page">
        <div className="event-not-found">
          <div className="event-not-found-icon">
            <Ticket size={35} />
          </div>

          <h1>Event Not Found</h1>

          <p>{error || "Sorry, we couldn't find this event."}</p>

          <button onClick={() => navigate('/events')}>
            <ArrowLeft size={17} />
            Back to Events
          </button>
        </div>
      </main>
    );
  }

  const eventDate = new Date(
    `${String(event.date).slice(0, 10)}T00:00:00`
  );

  const formattedDate = eventDate.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const formattedShortDate = eventDate.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const price = Number(event.price);

  const ticketPrice =
    price === 0
      ? 'FREE'
      : `LKR ${price.toLocaleString('en-US')}`;

  const handleShare = async () => {
    const shareData = {
      title: event.title,
      text: `Check out ${event.title} on Eventify!`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        window.alert('Event link copied to clipboard!');
      } else {
        window.alert('Sharing is not supported in this browser.');
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        window.alert('Unable to share this event right now.');
      }
    }
  };

  return (
    <main className="event-details-page">
      <section className="event-details-hero">
        <img
          className="event-details-cover"
          src={
            event.image ||
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=90'
          }
          alt={event.title}
        />

        <div className="event-details-cover-overlay"></div>

        <div className="event-details-hero-content">
          <button
            className="event-back-btn"
            onClick={() => navigate('/events')}
          >
            <ArrowLeft size={17} />
            Back to Events
          </button>

          <div className="event-details-hero-text">
            <span className="event-details-category">
              <Sparkles size={14} />
              {event.category}
            </span>

            <h1>{event.title}</h1>

            <div className="event-details-hero-meta">
              <span>
                <CalendarDays size={17} />
                {formattedShortDate}
              </span>

              <span>
                <MapPin size={17} />
                {event.location}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="event-details-main">
        <div className="event-details-layout">
          <div className="event-details-left">
            <section className="event-info-card">
              <div className="event-info-heading">
                <div className="event-info-heading-icon">
                  <Sparkles size={20} />
                </div>

                <div>
                  <span>GET TO KNOW THE EVENT</span>
                  <h2>About This Event</h2>
                </div>
              </div>

              <p className="event-description">
                {event.description ||
                  'More information about this event will be available soon.'}
              </p>
            </section>

            <section className="event-info-card">
              <div className="event-info-heading">
                <div className="event-info-heading-icon">
                  <CheckCircle2 size={20} />
                </div>

                <div>
                  <span>EVENT DETAILS</span>
                  <h2>Event Overview</h2>
                </div>
              </div>

              <div className="event-highlights-list">
                <div className="event-highlight-item">
                  <CheckCircle2 size={18} />
                  <span>Category: {event.category}</span>
                </div>

                <div className="event-highlight-item">
                  <CheckCircle2 size={18} />
                  <span>Available capacity: {event.capacity} people</span>
                </div>

                <div className="event-highlight-item">
                  <CheckCircle2 size={18} />
                  <span>
                    {price === 0
                      ? 'Free entry'
                      : `Ticket price: ${ticketPrice}`}
                  </span>
                </div>
              </div>
            </section>

            <section className="event-info-card">
              <div className="event-info-heading">
                <div className="event-info-heading-icon">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <span>PLAN YOUR VISIT</span>
                  <h2>Event Information</h2>
                </div>
              </div>

              <div className="event-information-grid">
                <div className="event-information-item">
                  <div className="event-information-icon">
                    <CalendarDays size={20} />
                  </div>

                  <div>
                    <span>Event Date</span>
                    <strong>{formattedDate}</strong>
                  </div>
                </div>

                <div className="event-information-item">
                  <div className="event-information-icon">
                    <Clock size={20} />
                  </div>

                  <div>
                    <span>Starting Time</span>
                    <strong>{formatTime(event.time)}</strong>
                  </div>
                </div>

                <div className="event-information-item">
                  <div className="event-information-icon">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <span>Location</span>
                    <strong>{event.location}</strong>
                  </div>
                </div>

                <div className="event-information-item">
                  <div className="event-information-icon">
                    <Wallet size={20} />
                  </div>

                  <div>
                    <span>Ticket Price</span>
                    <strong>{ticketPrice}</strong>
                  </div>
                </div>
              </div>
            </section>

            <section className="event-info-card event-organizer-card">
              <div className="event-info-heading">
                <div className="event-info-heading-icon">
                  <Users size={20} />
                </div>

                <div>
                  <span>HOSTED BY</span>
                  <h2>Event Organizer</h2>
                </div>
              </div>

              <div className="event-organizer-info">
                <div className="event-organizer-avatar">
                  <CalendarDays size={25} />
                </div>

                <div>
                  <strong>{event.organizer_name || 'Eventify Team'}</strong>
                  <span>Event Organizer</span>
                </div>

                <div className="event-organizer-verified">
                  <ShieldCheck size={17} />
                  <span>Eventify</span>
                </div>
              </div>
            </section>
          </div>

          <aside className="event-details-sidebar">
            <div className="event-booking-card">
              <div className="event-booking-top">
                <span className="event-booking-label">
                  <Ticket size={16} />
                  EVENT TICKETS
                </span>

                <span className="event-availability">
                  <span></span>
                  Event Listed
                </span>
              </div>

              <div className="event-booking-price">
                <span>Ticket Price</span>
                <strong>{ticketPrice}</strong>
                <small>Per person</small>
              </div>

              <div className="event-booking-divider"></div>

              <div className="event-booking-details">
                <div>
                  <CalendarDays size={17} />
                  <span>{formattedShortDate}</span>
                </div>

                <div>
                  <Clock size={17} />
                  <span>{formatTime(event.time)}</span>
                </div>

                <div>
                  <MapPin size={17} />
                  <span>{event.location}</span>
                </div>
              </div>

              <button
                className="event-book-now-btn"
                onClick={handleBookTicket}
                disabled={bookingLoading}
              >
                <Ticket size={18} />
                {bookingLoading
                  ? 'Creating Booking...'
                  : isAuthenticated
                    ? 'Book Ticket'
                    : 'Login to Book Tickets'}
                <ArrowUpRight size={17} />
              </button>

              {bookingError && (
                <p className="event-booking-error">
                  {bookingError}
                </p>
              )}

              <button
                className="event-share-btn"
                onClick={handleShare}
              >
                <Share2 size={17} />
                Share This Event
              </button>

              <div className="event-booking-note">
                <ShieldCheck size={17} />

                <p>
                  Secure booking experience with Eventify. Continue to
                  reserve your place at this event.
                </p>
              </div>
            </div>

            <div className="event-help-card">
              <div className="event-help-icon">
                <Sparkles size={21} />
              </div>

              <h3>Make Memories with Eventify</h3>

              <p>
                Discover amazing experiences and be part of something
                unforgettable.
              </p>

              <button onClick={() => navigate('/events')}>
                Explore More Events
                <ArrowUpRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default EventDetails;
