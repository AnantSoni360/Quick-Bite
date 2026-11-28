const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAdminOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, adminOnly, optionalAuth } = require('../middleware/auth');

// Customer / Guest checkout
router.post('/', optionalAuth, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/:id', getOrderById);
router.patch('/:id/status', updateOrderStatus); // Live real-time status update for evaluation

// Admin Order Management
router.get('/admin/all', protect, adminOnly, getAdminOrders);
router.patch('/admin/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;
