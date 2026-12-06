
const express = require('express');
const router = express.Router();

const {
    getAllEvents,
    getEventById,
    getMyEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    canManageEvents
} = require('../controllers/eventController');

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public routes
router.get('/', getAllEvents);

// Protected organizer/admin routes
router.get('/my-events', protect, canManageEvents, getMyEvents);

router.post(
    '/',
    protect,
    canManageEvents,
    upload.single('image'),
    createEvent
);

router.put(
    '/:id',
    protect,
    canManageEvents,
    upload.single('image'),
    updateEvent
);

router.delete('/:id', protect, canManageEvents, deleteEvent);

// Keep this after /my-events
router.get('/:id', getEventById);

module.exports = router;
