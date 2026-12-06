
const express = require('express');
const router = express.Router();

const {
    createBooking,
    getMyBookings,
    getBookingById,
    cancelBooking,
    getOrganizerBookings,
    getTicket,
    verifyTicket
} = require('../controllers/bookingController');

const {
    completePayment,
    getBookingPayments
} = require('../controllers/paymentController');

const { protect } = require('../middleware/authMiddleware');

router.use(protect);

// Customer booking routes
router.post('/', createBooking);
router.get('/my-bookings', getMyBookings);
router.put('/:id/cancel', cancelBooking);

// Payment routes
router.post('/:id/payment', completePayment);
router.get('/:id/payment', getBookingPayments);

// QR Ticket routes
router.get('/:id/ticket', getTicket);
router.post('/verify-ticket', verifyTicket);

// Organizer / Admin routes
router.get('/organizer/all', (req, res, next) => {
    if (!['organizer', 'admin'].includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            message: 'Organizer or admin access required.'
        });
    }

    next();
}, getOrganizerBookings);

// Single booking
router.get('/:id', getBookingById);

module.exports = router;
