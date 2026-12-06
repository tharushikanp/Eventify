
const Admin = require('../models/Admin');

// Get Admin Dashboard
const getDashboard = async (req, res) => {
    try {
        const stats = await Admin.getDashboardStats();
        const recentUsers = await Admin.getRecentUsers();
        const recentBookings = await Admin.getRecentBookings();

        res.status(200).json({
            success: true,
            stats,
            recentUsers,
            recentBookings
        });

    } catch (error) {
        console.error('Admin Dashboard Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to load admin dashboard.'
        });
    }
};

// Get All Users
const getAllUsers = async (req, res) => {
    try {
        const users = await Admin.getAllUsers();

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {
        console.error('Get Users Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve users.'
        });
    }
};

// Update User Role
const updateUserRole = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { role } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID.'
            });
        }

        if (!['user', 'organizer', 'admin'].includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid role. Use user, organizer or admin.'
            });
        }

        if (Number(req.user.id) === id) {
            return res.status(400).json({
                success: false,
                message: 'You cannot change your own role.'
            });
        }

        const updated = await Admin.updateUserRole(id, role);

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'User not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User role updated successfully.'
        });

    } catch (error) {
        console.error('Update User Role Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to update user role.'
        });
    }
};

// Delete User
const deleteUser = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID.'
            });
        }

        if (Number(req.user.id) === id) {
            return res.status(400).json({
                success: false,
                message: 'You cannot delete your own account.'
            });
        }

        const result = await Admin.deleteUser(id);

        if (result.error === 'USER_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'User not found.'
            });
        }

        if (result.error === 'ADMIN_ACCOUNT_PROTECTED') {
            return res.status(403).json({
                success: false,
                message: 'Admin accounts cannot be deleted.'
            });
        }

        if (result.error === 'USER_HAS_LINKED_RECORDS') {
            return res.status(409).json({
                success: false,
                message: 'Cannot delete this user because they have existing bookings or events.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User deleted successfully.'
        });

    } catch (error) {
        console.error('Delete User Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete user.'
        });
    }
};

module.exports = {
    getDashboard,
    getAllUsers,
    updateUserRole,
    deleteUser
};
