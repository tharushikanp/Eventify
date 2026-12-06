
const express = require('express');
const router = express.Router();

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

const {
    getDashboard,
    getAllUsers,
    updateUserRole,
    deleteUser
} = require('../controllers/adminController');

// Admin Dashboard
router.get('/dashboard', protect, adminOnly, getDashboard);

// User Management
router.get('/users', protect, adminOnly, getAllUsers);

router.put('/users/:id/role', protect, adminOnly, updateUserRole);

router.delete('/users/:id', protect, adminOnly, deleteUser);

module.exports = router;
