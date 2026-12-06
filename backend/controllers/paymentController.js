
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const db = require('../config/db');

// CUSTOMER: COMPLETE DEMO PAYMENT
const completePayment = async (req, res) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(403).json({
                success: false,
                message: 'Only customers can make payments.'
            });
        }

        const bookingId = Number(req.params.id);
        const paymentMethod = String(
            req.body.payment_method || ''
        ).trim();

        if (!Number.isInteger(bookingId) || bookingId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid booking ID.'
            });
        }

        const allowedMethods = [
            'demo',
            'cash',
            'bank_transfer'
        ];

        if (!allowedMethods.includes(paymentMethod)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid payment method.'
            });
        }

        const payment = await Payment.createDemoPayment(
            bookingId,
            req.user.id,
            paymentMethod
        );

        return res.status(201).json({
            success: true,
            message: 'Demo payment completed. Booking confirmed.',
            payment
        });

    } catch (error) {
        console.error('Payment Error:', error);

        const errors = {
            BOOKING_NOT_FOUND: [404, 'Booking not found.'],
            NOT_BOOKING_OWNER: [403, 'This booking does not belong to you.'],
            BOOKING_CANCELLED: [400, 'Cancelled bookings cannot be paid.'],
            ALREADY_PAID: [409, 'This booking has already been paid.']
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
            message: 'Payment processing failed.'
        });
    }
};

// CUSTOMER / ORGANIZER / ADMIN: GET PAYMENT HISTORY
const getBookingPayments = async (req, res) => {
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

        const isOwner =
            Number(booking.user_id) === Number(req.user.id);

        const isOrganizer =
            req.user.role === 'organizer' &&
            Number(booking.organizer_id) === Number(req.user.id);

        const isAdmin = req.user.role === 'admin';

        if (!isOwner && !isOrganizer && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: 'Access denied.'
            });
        }

        const payments = await Payment.getByBooking(bookingId);

        return res.status(200).json({
            success: true,
            count: payments.length,
            payments
        });

    } catch (error) {
        console.error('Get Payments Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve payment history.'
        });
    }
};

module.exports = {
    completePayment,
    getBookingPayments
};
