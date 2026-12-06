
const db = require('../config/db');
const QRCode = require('qrcode');
const crypto = require('crypto');

const Booking = {
    // Create booking with transaction and capacity protection
    async create(userId, eventId) {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const [events] = await connection.execute(
                `SELECT id, title, price, capacity, date
                 FROM events
                 WHERE id = ?
                 FOR UPDATE`,
                [eventId]
            );

            if (events.length === 0) {
                throw new Error('EVENT_NOT_FOUND');
            }

            const event = events[0];

            const eventDate = new Date(event.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (eventDate < today) {
                throw new Error('EVENT_EXPIRED');
            }

            const [existing] = await connection.execute(
                `SELECT id FROM bookings
                 WHERE user_id = ?
                 AND event_id = ?
                 AND status IN ('pending', 'confirmed')
                 LIMIT 1`,
                [userId, eventId]
            );

            if (existing.length > 0) {
                throw new Error('ALREADY_BOOKED');
            }

            const [counts] = await connection.execute(
                `SELECT COUNT(*) AS booked
                 FROM bookings
                 WHERE event_id = ?
                 AND status IN ('pending', 'confirmed')`,
                [eventId]
            );

            if (Number(counts[0].booked) >= Number(event.capacity)) {
                throw new Error('EVENT_FULL');
            }

            const [result] = await connection.execute(
                `INSERT INTO bookings (user_id, event_id, status)
                 VALUES (?, ?, 'pending')`,
                [userId, eventId]
            );

            await connection.commit();

            return {
                id: result.insertId,
                user_id: userId,
                event_id: eventId,
                event_title: event.title,
                amount: Number(event.price || 0),
                status: 'pending'
            };

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    // Generate QR ticket for confirmed booking
    async generateTicket(bookingId) {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const [rows] = await connection.execute(
                `SELECT id, status, ticket_code, qr_code
                 FROM bookings
                 WHERE id = ?
                 FOR UPDATE`,
                [bookingId]
            );

            if (rows.length === 0) {
                throw new Error('BOOKING_NOT_FOUND');
            }

            const booking = rows[0];

            if (booking.status !== 'confirmed') {
                throw new Error('BOOKING_NOT_CONFIRMED');
            }

            if (booking.ticket_code && booking.qr_code) {
                await connection.commit();

                return {
                    ticket_code: booking.ticket_code,
                    qr_code: booking.qr_code
                };
            }

            const ticketCode = crypto.randomUUID();

            const qrCode = await QRCode.toDataURL(ticketCode, {
                errorCorrectionLevel: 'H',
                width: 300,
                margin: 2
            });

            await connection.execute(
                `UPDATE bookings
                 SET ticket_code = ?, qr_code = ?
                 WHERE id = ?`,
                [ticketCode, qrCode, bookingId]
            );

            await connection.commit();

            return {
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

    // Verify QR ticket
    async verifyTicket(ticketCode) {
        const [rows] = await db.execute(
            `SELECT
                b.id AS booking_id,
                b.ticket_code,
                b.status,
                e.title AS event_title,
                e.date AS event_date,
                e.time AS event_time,
                e.location,
                u.name AS customer_name,
                u.email AS customer_email
             FROM bookings b
             INNER JOIN events e ON b.event_id = e.id
             INNER JOIN users u ON b.user_id = u.id
             WHERE b.ticket_code = ?
             LIMIT 1`,
            [ticketCode]
        );

        if (rows.length === 0) {
            return null;
        }

        return {
            ...rows[0],
            valid: rows[0].status === 'confirmed'
        };
    },

    // Get customer's bookings
    async getByUser(userId) {
        const [rows] = await db.execute(
            `SELECT
                b.id,
                b.user_id,
                b.event_id,
                b.booking_date,
                b.status,
                b.ticket_code,
                b.qr_code,
                e.title AS event_title,
                e.description,
                e.date AS event_date,
                e.time AS event_time,
                e.location,
                e.price,
                e.image,
                e.organizer_id,
                u.name AS organizer_name
             FROM bookings b
             INNER JOIN events e ON b.event_id = e.id
             LEFT JOIN users u ON e.organizer_id = u.id
             WHERE b.user_id = ?
             ORDER BY b.booking_date DESC`,
            [userId]
        );

        return rows;
    },

    // Get one booking
    async getById(bookingId) {
        const [rows] = await db.execute(
            `SELECT
                b.id,
                b.user_id,
                b.event_id,
                b.booking_date,
                b.status,
                b.ticket_code,
                b.qr_code,
                e.title AS event_title,
                e.date AS event_date,
                e.time AS event_time,
                e.location,
                e.price,
                e.organizer_id,
                u.name AS customer_name,
                u.email AS customer_email
             FROM bookings b
             INNER JOIN events e ON b.event_id = e.id
             INNER JOIN users u ON b.user_id = u.id
             WHERE b.id = ?`,
            [bookingId]
        );

        return rows[0] || null;
    },

    // Get bookings for an organizer's events
    async getByOrganizer(organizerId) {
        const [rows] = await db.execute(
            `SELECT
                b.id,
                b.user_id,
                b.event_id,
                b.booking_date,
                b.status,
                b.ticket_code,
                e.title AS event_title,
                e.date AS event_date,
                e.price,
                u.name AS customer_name,
                u.email AS customer_email
             FROM bookings b
             INNER JOIN events e ON b.event_id = e.id
             INNER JOIN users u ON b.user_id = u.id
             WHERE e.organizer_id = ?
             ORDER BY b.booking_date DESC`,
            [organizerId]
        );

        return rows;
    },

    // Cancel pending booking
    async cancel(bookingId, userId) {
        const [result] = await db.execute(
            `UPDATE bookings
             SET status = 'cancelled'
             WHERE id = ?
             AND user_id = ?
             AND status = 'pending'`,
            [bookingId, userId]
        );

        return result.affectedRows;
    }
};

module.exports = Booking;
