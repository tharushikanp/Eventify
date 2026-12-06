
const db = require('../config/db');

const Event = {
    // Get all events
    async getAll() {
        const [rows] = await db.execute(`
            SELECT
                events.*,
                users.name AS organizer_name
            FROM events
            LEFT JOIN users
                ON events.organizer_id = users.id
            ORDER BY events.date ASC
        `);

        return rows;
    },

    // Get event by ID
    async getById(id) {
        const [rows] = await db.execute(`
            SELECT
                events.*,
                users.name AS organizer_name
            FROM events
            LEFT JOIN users
                ON events.organizer_id = users.id
            WHERE events.id = ?
        `, [id]);

        return rows[0];
    },

    // Get organizer's events
    async getByOrganizer(organizerId) {
        const [rows] = await db.execute(`
            SELECT *
            FROM events
            WHERE organizer_id = ?
            ORDER BY date ASC
        `, [organizerId]);

        return rows;
    },

    // Create event
    async create(eventData) {
        const {
            title,
            description,
            date,
            time,
            location,
            price,
            capacity,
            category,
            image,
            organizer_id
        } = eventData;

        const [result] = await db.execute(`
            INSERT INTO events (
                title,
                description,
                date,
                time,
                location,
                price,
                capacity,
                category,
                image,
                organizer_id
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            title,
            description || null,
            date,
            time,
            location,
            price,
            capacity,
            category,
            image || null,
            organizer_id
        ]);

        return result.insertId;
    },

    // Update event
    async update(id, eventData) {
        const {
            title,
            description,
            date,
            time,
            location,
            price,
            capacity,
            category,
            image
        } = eventData;

        const [result] = await db.execute(`
            UPDATE events SET
                title = ?,
                description = ?,
                date = ?,
                time = ?,
                location = ?,
                price = ?,
                capacity = ?,
                category = ?,
                image = ?
            WHERE id = ?
        `, [
            title,
            description || null,
            date,
            time,
            location,
            price,
            capacity,
            category,
            image || null,
            id
        ]);

        return result.affectedRows;
    },

    // Delete event
    async delete(id) {
        const [result] = await db.execute(
            'DELETE FROM events WHERE id = ?',
            [id]
        );

        return result.affectedRows;
    }
};

module.exports = Event;
