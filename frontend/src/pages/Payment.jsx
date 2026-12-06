
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CreditCard,
  MapPin,
  ShieldCheck,
  Ticket,
  Wallet,
  CheckCircle2
} from 'lucide-react';

import {
  getBookingById,
  completeDemoPayment
} from '../services/bookingService';

import './Payment.css';

const formatDate = (value) => {
  if (!value) return 'Date unavailable';

  return new Date(`${String(value).slice(0, 10)}T00:00:00`)
    .toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
};

function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('demo');
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBooking = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getBookingById(bookingId);
        setBooking(data);

        if (data.status !== 'pending') {
          setError(
            data.status === 'confirmed'
              ? 'This booking is already confirmed.'
              : 'This booking cannot be paid.'
          );
        }
      } catch (err) {
        setError(err.message || 'Unable to load booking details.');
      } finally {
        setLoading(false);
      }
    };

    loadBooking();
  }, [bookingId]);

  const handlePayment = async (event) => {
    event.preventDefault();

    if (!booking || booking.status !== 'pending') return;

    try {
      setProcessing(true);
      setError('');

      await completeDemoPayment(booking.id, paymentMethod);

      window.alert('Demo payment completed successfully!');
      navigate('/my-bookings', { replace: true });
    } catch (err) {
      setError(err.message || 'Payment could not be completed.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <main className="payment-page">
        <div className="payment-state">
          <CreditCard size={34} />
          <h2>Loading Payment...</h2>
        </div>
      </main>
    );
  }

  if (!booking) {
    return (
      <main className="payment-page">
        <div className="payment-state">
          <Ticket size={36} />
          <h2>Booking Not Available</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/my-bookings')}>
            <ArrowLeft size={17} /> Back to My Bookings
          </button>
        </div>
      </main>
    );
  }

  const amount = Number(booking.price || 0);
  const canPay = booking.status === 'pending';

  return (
    <main className="payment-page">
      <section className="payment-container">
        <button
          type="button"
          className="payment-back-btn"
          onClick={() => navigate('/my-bookings')}
        >
          <ArrowLeft size={17} />
          Back to My Bookings
        </button>

        <div className="payment-heading">
          <span><ShieldCheck size={16} /> SECURE EVENTIFY CHECKOUT</span>
          <h1>Complete Your Booking</h1>
          <p>Review your booking details before completing the demo payment.</p>
        </div>

        <div className="payment-layout">
          <section className="payment-summary-card">
            <div className="payment-card-heading">
              <Ticket size={20} />
              <h2>Booking Summary</h2>
            </div>

            <div className="payment-event-summary">
              <span>BOOKING #{booking.id}</span>
              <h3>{booking.event_title}</h3>

              <div>
                <CalendarDays size={17} />
                {formatDate(booking.event_date)}
              </div>

              <div>
                <MapPin size={17} />
                {booking.location}
              </div>
            </div>

            <div className="payment-price-row">
              <span>Ticket Price</span>
              <strong>
                {amount === 0
                  ? 'FREE'
                  : `LKR ${amount.toLocaleString('en-US')}`}
              </strong>
            </div>

            <div className="payment-total-row">
              <span>Total</span>
              <strong>
                {amount === 0
                  ? 'LKR 0.00'
                  : `LKR ${amount.toLocaleString('en-US')}`}
              </strong>
            </div>
          </section>

          <section className="payment-method-card">
            <div className="payment-card-heading">
              <Wallet size={20} />
              <h2>Payment Method</h2>
            </div>

            <div className="payment-demo-notice">
              <ShieldCheck size={19} />
              <p>
                This is a demo payment for your university project.
                No real money will be charged.
              </p>
            </div>

            <form onSubmit={handlePayment}>
              <label className={`payment-method-option ${paymentMethod === 'demo' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="demo"
                  checked={paymentMethod === 'demo'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="payment-method-icon">
                  <CreditCard size={20} />
                </span>
                <span>
                  <strong>Demo Online Payment</strong>
                  <small>Simulate a successful payment</small>
                </span>
              </label>

              <label className={`payment-method-option ${paymentMethod === 'cash' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="payment-method-icon">
                  <Wallet size={20} />
                </span>
                <span>
                  <strong>Cash</strong>
                  <small>Demo payment record only</small>
                </span>
              </label>

              <label className={`payment-method-option ${paymentMethod === 'bank_transfer' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank_transfer"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="payment-method-icon">
                  <CreditCard size={20} />
                </span>
                <span>
                  <strong>Bank Transfer</strong>
                  <small>Demo payment record only</small>
                </span>
              </label>

              {error && (
                <div className="payment-error">
                  {error}
                </div>
              )}

              {canPay ? (
                <button
                  type="submit"
                  className="payment-submit-btn"
                  disabled={processing}
                >
                  {processing
                    ? 'Processing...'
                    : amount === 0
                      ? 'Confirm Free Booking'
                      : 'Complete Demo Payment'}
                  <CheckCircle2 size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  className="payment-submit-btn"
                  onClick={() => navigate('/my-bookings')}
                >
                  Return to My Bookings
                </button>
              )}
            </form>

            <p className="payment-disclaimer">
              <ShieldCheck size={15} />
              Demo transaction only. No payment gateway is connected.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

export default Payment;
