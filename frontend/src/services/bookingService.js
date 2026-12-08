
const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/bookings`;

const getHeaders = () => {
  const token = localStorage.getItem('eventify-token');

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong.');
  }

  return data;
};

// CREATE BOOKING
export const createBooking = async (eventId) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ event_id: eventId })
  });

  return handleResponse(response);
};

// GET CUSTOMER BOOKINGS
export const getMyBookings = async () => {
  const response = await fetch(`${API_URL}/my-bookings`, {
    headers: getHeaders()
  });

  const data = await handleResponse(response);
  return data.bookings || [];
};

// GET ORGANIZER BOOKINGS
export const getOrganizerBookings = async () => {
  const response = await fetch(`${API_URL}/organizer/all`, {
    headers: getHeaders()
  });

  const data = await handleResponse(response);
  return data.bookings || [];
};

// GET SINGLE BOOKING
export const getBookingById = async (bookingId) => {
  const response = await fetch(`${API_URL}/${bookingId}`, {
    headers: getHeaders()
  });

  const data = await handleResponse(response);
  return data.booking;
};

// CANCEL BOOKING
export const cancelBooking = async (bookingId) => {
  const response = await fetch(`${API_URL}/${bookingId}/cancel`, {
    method: 'PUT',
    headers: getHeaders()
  });

  return handleResponse(response);
};

// COMPLETE DEMO PAYMENT
export const completeDemoPayment = async (bookingId, paymentMethod = 'demo') => {
  const response = await fetch(`${API_URL}/${bookingId}/payment`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      payment_method: paymentMethod
    })
  });

  return handleResponse(response);
};

// GET PAYMENT HISTORY
export const getBookingPayments = async (bookingId) => {
  const response = await fetch(`${API_URL}/${bookingId}/payment`, {
    headers: getHeaders()
  });

  const data = await handleResponse(response);
  return data.payments || [];
};

// GET QR TICKET
export const getTicket = async (bookingId) => {
  const response = await fetch(`${API_URL}/${bookingId}/ticket`, {
    headers: getHeaders()
  });

  const data = await handleResponse(response);
  return data.ticket;
};

// VERIFY QR TICKET
export const verifyTicket = async (ticketCode) => {
  const response = await fetch(`${API_URL}/verify-ticket`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      ticket_code: ticketCode
    })
  });

  return handleResponse(response);
};
