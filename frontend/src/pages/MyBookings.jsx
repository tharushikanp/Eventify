
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  CreditCard,
  XCircle,
  RefreshCw,
  ArrowUpRight,
  QrCode,
  Download,
  Printer,
  Eye,
  EyeOff
} from 'lucide-react';

import {
  getMyBookings,
  cancelBooking,
  getTicket
} from '../services/bookingService';

import './MyBookings.css';

const formatDate = (value) => {
  if (!value) return 'Date unavailable';

  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);

  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};

const formatTime = (value) => {
  if (!value) return '';

  const [hours, minutes] = String(value).split(':');
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState(null);
  const [tickets, setTickets] = useState({});
  const [ticketLoading, setTicketLoading] = useState(null);

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getMyBookings();
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Unable to load your bookings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleCancel = async (booking) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel your booking for "${booking.event_title}"?`
    );

    if (!confirmed) return;

    try {
      setActionId(booking.id);
      setError('');

      await cancelBooking(booking.id);
      await loadBookings();
    } catch (err) {
      setError(err.message || 'Unable to cancel booking.');
    } finally {
      setActionId(null);
    }
  };

  const handleShowTicket = async (bookingId) => {
    if (tickets[bookingId]) {
      setTickets((previous) => {
        const updated = { ...previous };
        delete updated[bookingId];
        return updated;
      });
      return;
    }

    try {
      setTicketLoading(bookingId);
      setError('');

      const ticket = await getTicket(bookingId);

      setTickets((previous) => ({
        ...previous,
        [bookingId]: ticket
      }));
    } catch (err) {
      setError(err.message || 'Unable to retrieve QR ticket.');
    } finally {
      setTicketLoading(null);
    }
  };

  const handleDownload = (ticket) => {
    const link = document.createElement('a');
    link.href = ticket.qr_code;
    link.download = `Eventify-Ticket-${ticket.booking_id}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handlePrint = (ticket) => {
    const printWindow = window.open('', '_blank');

    if (!printWindow) {
      setError('Please allow pop-ups to print your ticket.');
      return;
    }

    const safeTitle = String(ticket.event_title || 'Eventify Event')
      .replace(/[&<>"']/g, '');

    const safeName = String(ticket.customer_name || '')
      .replace(/[&<>"']/g, '');

    const safeCode = String(ticket.ticket_code || '')
      .replace(/[&<>"']/g, '');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Eventify Ticket</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 40px;
            color: #222;
          }
          .ticket {
            max-width: 420px;
            margin: auto;
            padding: 30px;
            border: 2px dashed #777;
            border-radius: 16px;
          }
          img {
            width: 240px;
            height: 240px;
            margin: 20px auto;
          }
          h1 { color: #5546d8; }
          p { margin: 12px 0; }
        </style>
      </head>
      <body>
        <div class="ticket">
          <h1>EVENTIFY</h1>
          <h2>${safeTitle}</h2>
          <img src="${ticket.qr_code}" alt="QR Ticket">
          <p><strong>Customer:</strong> ${safeName}</p>
          <p><strong>Booking ID:</strong> ${ticket.booking_id}</p>
          <p><strong>Ticket Code:</strong> ${safeCode}</p>
          <p>Please present this QR code at the event entrance.</p>
        </div>
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <main className="my-bookings-page">
      <section className="my-bookings-hero">
        <div className="my-bookings-hero-content">
          <span className="my-bookings-eyebrow">
            <Ticket size={16} /> YOUR EVENTIFY EXPERIENCE
          </span>

          <h1>My Bookings</h1>

          <p>
            Manage your event reservations and keep track of your tickets.
          </p>

          <div className="my-bookings-total">
            <strong>{bookings.length}</strong>
            <span>Total Bookings</span>
          </div>
        </div>
      </section>

      <section className="my-bookings-content">
        <div className="my-bookings-heading">
          <div>
            <span>YOUR RESERVATIONS</span>
            <h2>Booking History</h2>
          </div>

          <button
            type="button"
            className="my-bookings-refresh"
            onClick={loadBookings}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="my-bookings-error">
            {error}
          </div>
        )}

        {loading ? (
          <div className="my-bookings-empty">
            <RefreshCw size={30} />
            <h3>Loading Your Bookings</h3>
            <p>Please wait while we retrieve your reservations.</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="my-bookings-empty">
            <Ticket size={38} />
            <h3>No Bookings Yet</h3>
            <p>
              You haven't booked any events yet. Explore events and find
              your next experience.
            </p>

            <button
              type="button"
              onClick={() => navigate('/events')}
            >
              Explore Events <ArrowUpRight size={17} />
            </button>
          </div>
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => {
              const status = String(booking.status || 'pending').toLowerCase();
              const price = Number(booking.price || 0);
              const isPending = status === 'pending';
              const isConfirmed = status === 'confirmed';
              const isCancelled = status === 'cancelled';
              const ticket = tickets[booking.id];

              return (
                <article className="my-booking-card" key={booking.id}>
                  <div className="my-booking-image">
                    <img
                      src={
                        booking.image ||
                        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80'
                      }
                      alt={booking.event_title}
                    />

                    <span className={`my-booking-status ${status}`}>
                      {status}
                    </span>
                  </div>

                  <div className="my-booking-details">
                    <div className="my-booking-title-row">
                      <div>
                        <span className="my-booking-reference">
                          BOOKING #{booking.id}
                        </span>
                        <h3>{booking.event_title}</h3>
                      </div>

                      <strong className="my-booking-price">
                        {price === 0
                          ? 'FREE'
                          : `LKR ${price.toLocaleString('en-US')}`}
                      </strong>
                    </div>

                    <div className="my-booking-meta">
                      <span>
                        <CalendarDays size={16} />
                        {formatDate(booking.event_date)}
                      </span>

                      <span>
                        <Clock size={16} />
                        {formatTime(booking.event_time)}
                      </span>

                      <span>
                        <MapPin size={16} />
                        {booking.location}
                      </span>
                    </div>

                    <div className="my-booking-organizer">
                      Organizer: {booking.organizer_name || 'Eventify Team'}
                    </div>

                    <div className="my-booking-actions">
                      {isPending && (
                        <button
                          type="button"
                          className="my-booking-pay-btn"
                          onClick={() => navigate(`/payment/${booking.id}`)}
                        >
                          <CreditCard size={17} />
                          Complete Payment
                        </button>
                      )}

                      {isConfirmed && (
                        <>
                          <span className="my-booking-confirmed">
                            <Ticket size={17} />
                            Booking Confirmed
                          </span>

                          <button
                            type="button"
                            className="my-booking-ticket-btn"
                            onClick={() => handleShowTicket(booking.id)}
                            disabled={ticketLoading === booking.id}
                          >
                            {ticketLoading === booking.id ? (
                              <RefreshCw size={17} />
                            ) : ticket ? (
                              <EyeOff size={17} />
                            ) : (
                              <QrCode size={17} />
                            )}

                            {ticketLoading === booking.id
                              ? 'Loading...'
                              : ticket
                                ? 'Hide Ticket'
                                : 'View QR Ticket'}
                          </button>
                        </>
                      )}

                      {isCancelled && (
                        <span className="my-booking-cancelled">
                          <XCircle size={17} />
                          Booking Cancelled
                        </span>
                      )}

                      {!isCancelled && isPending && (
                        <button
                          type="button"
                          className="my-booking-cancel-btn"
                          onClick={() => handleCancel(booking)}
                          disabled={actionId === booking.id}
                        >
                          <XCircle size={16} />
                          {actionId === booking.id ? 'Cancelling...' : 'Cancel'}
                        </button>
                      )}
                    </div>

                    {ticket && (
                      <div className="my-booking-qr-ticket">
                        <div className="my-booking-qr-heading">
                          <QrCode size={22} />
                          <h4>Your Eventify E-Ticket</h4>
                        </div>

                        <img
                          className="my-booking-qr-image"
                          src={ticket.qr_code}
                          alt={`QR ticket for ${booking.event_title}`}
                        />

                        <p className="my-booking-ticket-code">
                          Ticket Code: <strong>{ticket.ticket_code}</strong>
                        </p>

                        <p className="my-booking-ticket-instruction">
                          Present this QR code at the event entrance.
                        </p>

                        <div className="my-booking-ticket-actions">
                          <button
                            type="button"
                            onClick={() => handleDownload(ticket)}
                          >
                            <Download size={17} />
                            Download QR
                          </button>

                          <button
                            type="button"
                            onClick={() => handlePrint(ticket)}
                          >
                            <Printer size={17} />
                            Print Ticket
                          </button>
                        </div>
                      </div>
                    )}

                    {isConfirmed && (
                      <p className="my-booking-note">
                        Your payment is confirmed. Paid bookings cannot be
                        cancelled through this demo interface because refunds
                        are not implemented.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default MyBookings;
