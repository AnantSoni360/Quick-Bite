const Coupon = require('../models/Coupon');

// @desc    Validate coupon code against order subtotal
// @route   POST /api/coupons/validate
// @access  Public
const validateCoupon = async (req, res, next) => {
  try {
    if (process.env.ENABLE_OFFERS === 'false') {
      return res.status(400).json({
        success: false,
        message: 'Promotions and coupon discounts are currently disabled.',
      });
    }

    const { code, subtotal } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: 'Please provide a coupon code' });
    }

    const amount = Number(subtotal) || 0;
    const cleanCode = code.trim().toUpperCase();

    // Check DB if connected
    const mongoose = require('mongoose');
    let coupon = null;
    if (mongoose.connection.readyState === 1) {
      try {
        coupon = await Coupon.findOne({ code: cleanCode, isActive: true });
      } catch (err) {
        coupon = null;
      }
    }

    if (coupon) {
      if (new Date(coupon.expiryDate) < new Date()) {
        return res.status(400).json({ success: false, message: 'This coupon code has expired.' });
      }

      if (amount < coupon.minOrderAmount) {
        return res.status(400).json({
          success: false,
          message: `Minimum order amount of ₹${coupon.minOrderAmount} required for this coupon.`,
        });
      }

      let discount = 0;
      if (coupon.discountType === 'percentage') {
        discount = Math.round((amount * coupon.discountValue) / 100);
        if (coupon.maxDiscount > 0 && discount > coupon.maxDiscount) {
          discount = coupon.maxDiscount;
        }
      } else {
        discount = coupon.discountValue;
      }

      return res.status(200).json({
        success: true,
        coupon: {
          code: coupon.code,
          discountType: coupon.discountType,
          discountValue: coupon.discountValue,
          discount,
          description: coupon.description,
        },
      });
    }

    // Fallback known demo codes
    if (cleanCode === 'WELCOME50') {
      if (amount < 200) {
        return res.status(400).json({
          success: false,
          message: 'Minimum order amount of ₹200 required for WELCOME50.',
        });
      }
      const discount = Math.min(100, Math.round(amount * 0.5));
      return res.status(200).json({
        success: true,
        coupon: {
          code: 'WELCOME50',
          discountType: 'percentage',
          discountValue: 50,
          discount,
          description: '50% OFF up to ₹100',
        },
      });
    }

    if (cleanCode === 'QUICKBITE20') {
      if (amount < 150) {
        return res.status(400).json({
          success: false,
          message: 'Minimum order amount of ₹150 required for QUICKBITE20.',
        });
      }
      const discount = Math.min(150, Math.round(amount * 0.2));
      return res.status(200).json({
        success: true,
        coupon: {
          code: 'QUICKBITE20',
          discountType: 'percentage',
          discountValue: 20,
          discount,
          description: '20% OFF up to ₹150',
        },
      });
    }

    return res.status(400).json({
      success: false,
      message: 'Invalid coupon code. Try WELCOME50 or QUICKBITE20.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get active coupons list
// @route   GET /api/coupons
// @access  Public
const getCoupons = async (req, res, next) => {
  try {
    if (process.env.ENABLE_OFFERS === 'false') {
      return res.status(200).json({ success: true, count: 0, coupons: [] });
    }
    const coupons = await Coupon.find({ isActive: true });
    res.status(200).json({ success: true, count: coupons.length, coupons });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new coupon
// @route   POST /api/admin/coupons
// @access  Private (Admin)
const createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create({
      ...req.body,
      code: req.body.code.trim().toUpperCase(),
    });
    res.status(201).json({ success: true, coupon });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete coupon
// @route   DELETE /api/admin/coupons/:id
// @access  Private (Admin)
const deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByIdAndDelete(req.params.id);
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }
    res.status(200).json({ success: true, message: 'Coupon deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  validateCoupon,
  getCoupons,
  createCoupon,
  deleteCoupon,
};
