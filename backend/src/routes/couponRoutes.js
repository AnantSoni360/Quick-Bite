const express = require('express');
const router = express.Router();
const {
  validateCoupon,
  getCoupons,
  createCoupon,
  deleteCoupon,
} = require('../controllers/couponController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/validate', validateCoupon);
router.get('/', getCoupons);
router.post('/admin', protect, adminOnly, createCoupon);
router.delete('/admin/:id', protect, adminOnly, deleteCoupon);

module.exports = router;
