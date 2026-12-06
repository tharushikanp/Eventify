
const db = require('../config/db');
const QRCode = require('qrcode');
const crypto = require('crypto');

const Payment = {
    async createDemoPayment(bookingId, userId, paymentMethod) {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const [bookings] = await connection.execute(
                `SELECT
                    b.id,
                    b.user_id,
                    b.status,
                    b.ticket_code,
                    b.qr_code,
                    e.price,
                    e.title
                 FROM bookings b
                 INNER JOIN events e ON b.event_id = e.id
                 WHERE b.id = ?
                 FOR UPDATE`,
                [bookingId]
            );

            if (!bookings.length) {
                throw new Error('BOOKING_NOT_FOUND');
            }

            const booking = bookings[0];

            if (Number(booking.user_id) !== Number(userId)) {
                throw new Error('NOT_BOOKING_OWNER');
            }

            if (booking.status === 'cancelled') {
                throw new Error('BOOKING_CANCELLED');
            }

            const [existingPayments] = await connection.execute(
                `SELECT id, amount, payment_method, payment_status
                 FROM payments
                 WHERE booking_id = ?
                 AND payment_status = 'completed'
                 LIMIT 1`,
                [bookingId]
            );

            if (existingPayments.length) {
                throw new Error('ALREADY_PAID');
            }

            const amount = Number(booking.price || 0);

            const [result] = await connection.execute(
                `INSERT INTO payments
                    (booking_id, amount, payment_method, payment_status)
                 VALUES (?, ?, ?, 'completed')`,
                [bookingId, amount, paymentMethod]
            );

            // Generate unique ticket code
            const ticketCode = crypto.randomUUID();

            // Generate QR image
            const qrCode = await QRCode.toDataURL(ticketCode, {
                errorCorrectionLevel: 'H',
                width: 300,
                margin: 2
            });

            // Confirm booking and save QR ticket
            await connection.execute(
                `UPDATE bookings
                 SET status = 'confirmed',
                     ticket_code = ?,
                     qr_code = ?
                 WHERE id = ?`,
                [ticketCode, qrCode, bookingId]
            );

            await connection.commit();

            return {
                id: result.insertId,
                booking_id: bookingId,
                amount,
                payment_method: paymentMethod,
                payment_status: 'completed',
                event_title: booking.title,
                ticket_code: ticketCode,
                qr_code: qrCode
            };

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    async getByBooking(bookingId) {
        const [rows] = await db.execute(
            `SELECT
                p.id,
                p.booking_id,
                p.amount,
                p.payment_method,
                p.payment_status,
                p.payment_date
             FROM payments p
             WHERE p.booking_id = ?
             ORDER BY p.payment_date DESC`,
            [bookingId]
        );

        return rows;
    }
};

module.exports = Payment;
