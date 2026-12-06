
const db = require('../config/db');

const Admin = {
    // Dashboard Statistics
    async getDashboardStats() {
        const [users] = await db.execute(`
            SELECT COUNT(*) AS total_users
            FROM users
            WHERE role = 'user'
        `);

        const [organizers] = await db.execute(`
            SELECT COUNT(*) AS total_organizers
            FROM users
            WHERE role = 'organizer'
        `);

        const [events] = await db.execute(`
            SELECT COUNT(*) AS total_events
            FROM events
        `);

        const [bookings] = await db.execute(`
            SELECT
                COUNT(*) AS total_bookings,
                SUM(status = 'confirmed') AS confirmed_bookings,
                SUM(status = 'pending') AS pending_bookings,
                SUM(status = 'cancelled') AS cancelled_bookings
            FROM bookings
        `);

        const [revenue] = await db.execute(`
            SELECT COALESCE(SUM(amount), 0) AS total_revenue
            FROM payments
            WHERE payment_status = 'completed'
        `);

        return {
            totalUsers: Number(users[0].total_users),
            totalOrganizers: Number(organizers[0].total_organizers),
            totalEvents: Number(events[0].total_events),
            totalBookings: Number(bookings[0].total_bookings),
            confirmedBookings: Number(bookings[0].confirmed_bookings || 0),
            pendingBookings: Number(bookings[0].pending_bookings || 0),
            cancelledBookings: Number(bookings[0].cancelled_bookings || 0),
            totalRevenue: Number(revenue[0].total_revenue)
        };
    },

    // Recent Users
    async getRecentUsers() {
        const [rows] = await db.execute(`
            SELECT id, name, email, role, created_at
            FROM users
            ORDER BY created_at DESC
            LIMIT 5
        `);

        return rows;
    },

    // Recent Bookings
    async getRecentBookings() {
        const [rows] = await db.execute(`
            SELECT
                b.id,
                b.booking_date,
                b.status,
                b.user_id,
                b.event_id,
                u.name AS customer_name,
                u.email AS customer_email,
                e.title AS event_title,
                e.price
            FROM bookings b
            INNER JOIN users u ON b.user_id = u.id
            INNER JOIN events e ON b.event_id = e.id
            ORDER BY b.booking_date DESC
            LIMIT 5
        `);

        return rows;
    },

    // Get All Users
    async getAllUsers() {
        const [rows] = await db.execute(`
            SELECT
                id,
                name,
                email,
                role,
                created_at
            FROM users
            ORDER BY created_at DESC
        `);

        return rows;
    },

    // Update User Role
    async updateUserRole(id, role) {
        const [result] = await db.execute(
            `UPDATE users SET role = ? WHERE id = ?`,
            [role, id]
        );

        return result.affectedRows > 0;
    },

    // Delete User
    async deleteUser(id) {
        const [users] = await db.execute(
            `SELECT id, role FROM users WHERE id = ?`,
            [id]
        );

        if (users.length === 0) {
            return { error: 'USER_NOT_FOUND' };
        }

        if (users[0].role === 'admin') {
            return { error: 'ADMIN_ACCOUNT_PROTECTED' };
        }

        // Check existing bookings
        const [bookings] = await db.execute(
            `SELECT COUNT(*) AS total FROM bookings WHERE user_id = ?`,
            [id]
        );

        // Check events created by organizer
        const [events] = await db.execute(
            `SELECT COUNT(*) AS total FROM events WHERE organizer_id = ?`,
            [id]
        );

        if (
            Number(bookings[0].total) > 0 ||
            Number(events[0].total) > 0
        ) {
            return { error: 'USER_HAS_LINKED_RECORDS' };
        }

        await db.execute(
            `DELETE FROM users WHERE id = ?`,
            [id]
        );

        return { success: true };
    }
};

module.exports = Admin;
