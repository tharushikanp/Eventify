
const Booking = require('../models/Booking');
const db = require('../config/db');

// CUSTOMER: CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const eventId = Number(req.body.event_id);

        if (!Number.isInteger(eventId) || eventId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid event ID.'
            });
        }

        if (!req.user || req.user.role !== 'user') {
            return res.status(403).json({
                success: false,
                message: 'Only customers can book events.'
            });
        }

        const booking = await Booking.create(req.user.id, eventId);

        return res.status(201).json({
            success: true,
            message: 'Event booked successfully. Your booking is pending.',
            booking
        });

    } catch (error) {
        console.error('Create Booking Error:', error);

        const errors = {
            EVENT_NOT_FOUND: [404, 'Event not found.'],
            EVENT_EXPIRED: [400, 'This event has already passed.'],
            ALREADY_BOOKED: [409, 'You already have an active booking for this event.'],
            EVENT_FULL: [409, 'Sorry, this event is fully booked.']
        };

        if (errors[error.message]) {
            const [status, message] = errors[error.message];

            return res.status(status).json({
                success: false,
                message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Failed to create booking.'
        });
    }
};

// CUSTOMER: GET MY BOOKINGS
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.getByUser(req.user.id);

        return res.status(200).json({
            success: true,
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error('Get My Bookings Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve bookings.'
        });
    }
};

// CUSTOMER: GET ONE BOOKING
const getBookingById = async (req, res) => {
    try {
        const bookingId = Number(req.params.id);

        if (!Number.isInteger(bookingId) || bookingId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid booking ID.'
            });
        }

        const booking = await Booking.getById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found.'
            });
        }

        if (
            req.user.role !== 'admin' &&
            Number(booking.user_id) !== Number(req.user.id) &&
            !(
                req.user.role === 'organizer' &&
                Number(booking.organizer_id) === Number(req.user.id)
            )
        ) {
            return res.status(403).json({
                success: false,
                message: 'You are not allowed to view this booking.'
            });
        }

        return res.status(200).json({
            success: true,
            booking
        });

    } catch (error) {
        console.error('Get Booking Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve booking.'
        });
    }
};

// CUSTOMER: CANCEL BOOKING
const cancelBooking = async (req, res) => {
    try {
        const bookingId = Number(req.params.id);

        if (!Number.isInteger(bookingId) || bookingId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid booking ID.'
            });
        }

        const affectedRows = await Booking.cancel(
            bookingId,
            req.user.id
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Active booking not found or already cancelled.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Booking cancelled successfully.'
        });

    } catch (error) {
        console.error('Cancel Booking Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to cancel booking.'
        });
    }
};

// ORGANIZER / ADMIN: GET EVENT BOOKINGS
const getOrganizerBookings = async (req, res) => {
    try {
        let bookings;

        if (req.user.role === 'admin') {
            const [rows] = await db.execute(
                `SELECT
                    b.id,
                    b.user_id,
                    b.event_id,
                    b.booking_date,
                    b.status,
                    e.title AS event_title,
                    e.date AS event_date,
                    e.price,
                    u.name AS customer_name,
                    u.email AS customer_email
                 FROM bookings b
                 INNER JOIN events e ON b.event_id = e.id
                 INNER JOIN users u ON b.user_id = u.id
                 ORDER BY b.booking_date DESC`
            );

            bookings = rows;
        } else {
            bookings = await Booking.getByOrganizer(req.user.id);
        }

        return res.status(200).json({
            success: true,
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error('Get Organizer Bookings Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve event bookings.'
        });
    }
};

// CUSTOMER: GET QR TICKET
const getTicket = async (req, res) => {
    try {
        const bookingId = Number(req.params.id);

        if (!Number.isInteger(bookingId) || bookingId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid booking ID.'
            });
        }

        const booking = await Booking.getById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found.'
            });
        }

        if (
            req.user.role !== 'admin' &&
            Number(booking.user_id) !== Number(req.user.id) &&
            !(
                req.user.role === 'organizer' &&
                Number(booking.organizer_id) === Number(req.user.id)
            )
        ) {
            return res.status(403).json({
                success: false,
                message: 'You are not allowed to access this ticket.'
            });
        }

        if (booking.status !== 'confirmed') {
            return res.status(400).json({
                success: false,
                message: 'Ticket is available only for confirmed bookings.'
            });
        }

        const ticket = await Booking.generateTicket(bookingId);

        return res.status(200).json({
            success: true,
            message: 'QR ticket retrieved successfully.',
            ticket: {
                booking_id: bookingId,
                event_title: booking.event_title,
                event_date: booking.event_date,
                event_time: booking.event_time,
                location: booking.location,
                customer_name: booking.customer_name,
                ticket_code: ticket.ticket_code,
                qr_code: ticket.qr_code
            }
        });

    } catch (error) {
        console.error('Get Ticket Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve QR ticket.'
        });
    }
};

// ORGANIZER / ADMIN: VERIFY QR TICKET
const verifyTicket = async (req, res) => {
    try {
        if (!['organizer', 'admin'].includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Only organizers and admins can verify tickets.'
            });
        }

        const { ticket_code } = req.body;

        if (!ticket_code || typeof ticket_code !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid ticket code.'
            });
        }

        const ticket = await Booking.verifyTicket(ticket_code.trim());

        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: 'Invalid ticket. Ticket not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: ticket.valid
                ? 'Valid ticket.'
                : 'This ticket is not valid.',
            ticket
        });

    } catch (error) {
        console.error('Verify Ticket Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to verify ticket.'
        });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getBookingById,
    cancelBooking,
    getOrganizerBookings,
    getTicket,
    verifyTicket
};
