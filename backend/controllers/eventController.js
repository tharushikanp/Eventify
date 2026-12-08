
const Event = require('../models/Event');
const cloudinary = require('../config/cloudinary');

// Upload image to Cloudinary
const uploadEventImage = async (file) => {
    const base64Image = file.buffer.toString('base64');
    const imageData = `data:${file.mimetype};base64,${base64Image}`;

    const result = await cloudinary.uploader.upload(imageData, {
        folder: 'eventify/events',
        resource_type: 'image'
    });

    return result.secure_url;
};

// Validate event details
const validateEvent = (data) => {
    const {
        title,
        date,
        time,
        location,
        price,
        capacity,
        category
    } = data;

    if (
        !title ||
        !date ||
        !time ||
        !location ||
        price === undefined ||
        !capacity ||
        !category
    ) {
        return 'Please provide all required event details.';
    }

    if (String(title).trim().length > 150) {
        return 'Event title must not exceed 150 characters.';
    }

    if (String(location).trim().length > 255) {
        return 'Location must not exceed 255 characters.';
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
        return 'Please provide a valid event price.';
    }

    if (!Number.isInteger(Number(capacity)) || Number(capacity) < 1) {
        return 'Capacity must be a positive whole number.';
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
        return 'Please provide a valid date.';
    }

    if (!/^\d{2}:\d{2}(:\d{2})?$/.test(String(time))) {
        return 'Please provide a valid time.';
    }

    if (String(category).trim().length > 100) {
        return 'Category must not exceed 100 characters.';
    }

    return null;
};

// Check organizer or admin
const canManageEvents = (req, res, next) => {
    if (
        req.user &&
        ['organizer', 'admin'].includes(req.user.role)
    ) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: 'Only organizers and admins can manage events.'
    });
};

// GET ALL EVENTS
const getAllEvents = async (req, res) => {
    try {
        const events = await Event.getAll();

        return res.status(200).json({
            success: true,
            count: events.length,
            events
        });
    } catch (error) {
        console.error('Get Events Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve events.'
        });
    }
};

// GET SINGLE EVENT
const getEventById = async (req, res) => {
    try {
        const eventId = Number(req.params.id);

        if (!Number.isInteger(eventId) || eventId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            });
        }

        const event = await Event.getById(eventId);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found.'
            });
        }

        return res.status(200).json({
            success: true,
            event
        });
    } catch (error) {
        console.error('Get Event Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve event.'
        });
    }
};

// GET ORGANIZER'S EVENTS
const getMyEvents = async (req, res) => {
    try {
        let events;

        if (req.user.role === 'admin') {
            events = await Event.getAll();
        } else {
            events = await Event.getByOrganizer(req.user.id);
        }

        return res.status(200).json({
            success: true,
            count: events.length,
            events
        });
    } catch (error) {
        console.error('Get My Events Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve your events.'
        });
    }
};

// CREATE EVENT
const createEvent = async (req, res) => {
    try {
        const validationError = validateEvent(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const image = req.file
            ? await uploadEventImage(req.file)
            : (req.body.image || null);

        const eventData = {
            ...req.body,
            title: req.body.title.trim(),
            location: req.body.location.trim(),
            category: req.body.category.trim(),
            price: Number(req.body.price),
            capacity: Number(req.body.capacity),
            image,
            organizer_id: req.user.id
        };

        const eventId = await Event.create(eventData);
        const newEvent = await Event.getById(eventId);

        return res.status(201).json({
            success: true,
            message: 'Event created successfully.',
            event: newEvent
        });
    } catch (error) {
        console.error('Create Event Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to create event.'
        });
    }
};

// UPDATE EVENT
const updateEvent = async (req, res) => {
    try {
        const eventId = Number(req.params.id);

        if (!Number.isInteger(eventId) || eventId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            });
        }

        const existingEvent = await Event.getById(eventId);

        if (!existingEvent) {
            return res.status(404).json({
                success: false,
                message: 'Event not found.'
            });
        }

        if (
            req.user.role !== 'admin' &&
            Number(existingEvent.organizer_id) !== Number(req.user.id)
        ) {
            return res.status(403).json({
                success: false,
                message: 'You can only update your own events.'
            });
        }

        const validationError = validateEvent(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        let image = existingEvent.image;

        if (req.file) {
            image = await uploadEventImage(req.file);
        } else if (req.body.image !== undefined) {
            image = req.body.image;
        }

        await Event.update(eventId, {
            ...req.body,
            title: req.body.title.trim(),
            location: req.body.location.trim(),
            category: req.body.category.trim(),
            price: Number(req.body.price),
            capacity: Number(req.body.capacity),
            image
        });

        const updatedEvent = await Event.getById(eventId);

        return res.status(200).json({
            success: true,
            message: 'Event updated successfully.',
            event: updatedEvent
        });
    } catch (error) {
        console.error('Update Event Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to update event.'
        });
    }
};

// DELETE EVENT
const deleteEvent = async (req, res) => {
    try {
        const eventId = Number(req.params.id);

        if (!Number.isInteger(eventId) || eventId < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            });
        }

        const existingEvent = await Event.getById(eventId);

        if (!existingEvent) {
            return res.status(404).json({
                success: false,
                message: 'Event not found.'
            });
        }

        if (
            req.user.role !== 'admin' &&
            Number(existingEvent.organizer_id) !== Number(req.user.id)
        ) {
            return res.status(403).json({
                success: false,
                message: 'You can only delete your own events.'
            });
        }

        await Event.delete(eventId);

        return res.status(200).json({
            success: true,
            message: 'Event deleted successfully.'
        });
    } catch (error) {
        console.error('Delete Event Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to delete event.'
        });
    }
};

module.exports = {
    getAllEvents,
    getEventById,
    getMyEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    canManageEvents
};
