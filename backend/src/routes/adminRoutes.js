const express = require('express');
const router = express.Router();
const { getDashboardStats, getUsers, updateUserStatus } = require('../controllers/adminController');
const { getAdminOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes are protected and require admin role
router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.patch('/users/:id/status', updateUserStatus);
router.get('/orders', getAdminOrders);
router.patch('/orders/:id/status', updateOrderStatus);

module.exports = router;
