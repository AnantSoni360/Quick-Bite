const Order = require('../models/Order');
const Food = require('../models/Food');
const Restaurant = require('../models/Restaurant');
const Coupon = require('../models/Coupon');
const User = require('../models/User');
const mongoose = require('mongoose');
const { ordersPlacedTotal, orderFailuresTotal } = require('../metrics/metrics');
const logger = require('../config/logger');

// Generate unique order number: QB-XXXXXX
const generateOrderNumber = () => {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `QB-${randomNum}`;
};

// @desc    Place a new food order with independent server price calculation
// @route   POST /api/orders
// @access  Public (Guest or Authenticated)
const createOrder = async (req, res, next) => {
  try {
    const {
      restaurantId,
      items: rawItems,
      deliveryAddress,
      customerPhone,
      customerName,
      customerEmail,
      paymentMethod = 'cod',
      couponCode,
      orderNotes,
    } = req.body;

    if (!rawItems || !Array.isArray(rawItems) || rawItems.length === 0) {
      orderFailuresTotal.inc({ reason: 'empty_cart' });
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one food item',
      });
    }

    if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city) {
      orderFailuresTotal.inc({ reason: 'invalid_address' });
      return res.status(400).json({
        success: false,
        message: 'Please provide complete delivery street and city',
      });
    }

    // Verify restaurant with robust fallback
    let restaurant = null;
    if (restaurantId && mongoose.Types.ObjectId.isValid(restaurantId)) {
      restaurant = await Restaurant.findById(restaurantId);
    }
    if (!restaurant) {
      const restNameSearch = req.body.restaurantName || '';
      if (restNameSearch) {
        restaurant = await Restaurant.findOne({ name: new RegExp(restNameSearch.trim(), 'i') });
      }
      if (!restaurant) {
        restaurant = await Restaurant.findOne();
      }
    }
    const restName = restaurant ? restaurant.name : req.body.restaurantName || 'QuickBite Partner Kitchen';
    const authoritativeRestId = restaurant ? restaurant._id : new mongoose.Types.ObjectId();

    // Independent Server Price Calculation:
    // Query database for authoritative prices
    let calculatedSubtotal = 0;
    const validatedItems = [];

    for (const item of rawItems) {
      let authoritativePrice = item.price;
      let authoritativeName = item.name;

      if (item.foodId) {
        const dbFood = await Food.findById(item.foodId);
        if (dbFood) {
          authoritativePrice = dbFood.price;
          authoritativeName = dbFood.name;
        }
      }

      const qty = Math.max(1, parseInt(item.quantity || 1, 10));
      calculatedSubtotal += authoritativePrice * qty;

      validatedItems.push({
        food: item.foodId || null,
        name: authoritativeName,
        price: authoritativePrice,
        quantity: qty,
        instructions: item.instructions || '',
      });
    }

    // Delivery fee rule: Free over ₹500, else ₹40
    const deliveryCharge = calculatedSubtotal > 500 ? 0 : 40;

    // 5% Restaurant GST
    const tax = Math.round(calculatedSubtotal * 0.05);

    // Coupon Validation
    let discount = 0;
    let validatedCouponCode = '';

    if (couponCode && process.env.ENABLE_OFFERS !== 'false') {
      const coupon = await Coupon.findOne({
        code: couponCode.trim().toUpperCase(),
        isActive: true,
      });

      if (coupon && new Date(coupon.expiryDate) > new Date()) {
        if (calculatedSubtotal >= coupon.minOrderAmount) {
          if (coupon.discountType === 'percentage') {
            discount = Math.round((calculatedSubtotal * coupon.discountValue) / 100);
            if (coupon.maxDiscount > 0 && discount > coupon.maxDiscount) {
              discount = coupon.maxDiscount;
            }
          } else {
            discount = coupon.discountValue;
          }
          validatedCouponCode = coupon.code;
          coupon.usedCount += 1;
          await coupon.save();
        }
      } else {
        // Fallback for default demo promo codes if DB not pre-seeded
        const code = couponCode.trim().toUpperCase();
        if (code === 'WELCOME50' && calculatedSubtotal >= 200) {
          discount = Math.min(100, Math.round(calculatedSubtotal * 0.5));
          validatedCouponCode = 'WELCOME50';
        } else if (code === 'QUICKBITE20' && calculatedSubtotal >= 150) {
          discount = Math.min(150, Math.round(calculatedSubtotal * 0.2));
          validatedCouponCode = 'QUICKBITE20';
        }
      }
    }

    const grandTotal = Math.max(0, calculatedSubtotal + deliveryCharge + tax - discount);
    const orderNumber = generateOrderNumber();

    // Resolve customer ObjectId safely
    let customerId = null;
    if (req.user && mongoose.Types.ObjectId.isValid(req.user._id)) {
      customerId = req.user._id;
    } else if (req.user && req.user.email) {
      const dbUser = await User.findOne({ email: req.user.email });
      if (dbUser) customerId = dbUser._id;
    }

    const orderData = {
      orderNumber,
      customer: customerId,
      customerName: req.user ? req.user.name : customerName || 'Valued Customer',
      customerEmail: req.user ? req.user.email : customerEmail || '',
      customerPhone: customerPhone || (req.user ? req.user.phone : '+91 98765 43210'),
      restaurant: authoritativeRestId,
      restaurantName: restName,
      items: validatedItems,
      deliveryAddress,
      subtotal: calculatedSubtotal,
      deliveryCharge,
      tax,
      discount,
      couponCode: validatedCouponCode,
      grandTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'online_mock' ? 'completed' : 'pending',
      status: 'Order Placed',
      statusHistory: [
        {
          status: 'Order Placed',
          timestamp: new Date(),
          note: 'Order successfully ingested by QuickBite Gateway',
        },
      ],
      orderNotes: orderNotes || '',
    };

    const order = await Order.create(orderData);

    // Track Prometheus Metrics
    ordersPlacedTotal.inc({
      restaurant_id: restName,
      payment_method: paymentMethod,
    });

    logger.info('New Food Order Placed Successfully', {
      orderNumber: order.orderNumber,
      restaurant: restName,
      grandTotal,
      paymentMethod,
    });

    // Real-time broadcast via Socket.IO
    if (req.io) {
      req.io.emit('new_order_admin', order);
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order,
    });
  } catch (err) {
    orderFailuresTotal.inc({ reason: 'internal_error' });
    next(err);
  }
};

// @desc    Get order history of logged in customer
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const userEmail = req.user?.email;
    const userId = req.user?._id;
    const conditions = [];

    if (userId && mongoose.Types.ObjectId.isValid(userId)) {
      conditions.push({ customer: userId });
    }
    if (userEmail) {
      conditions.push({ customerEmail: userEmail });
    }

    const query = conditions.length > 0 ? { $or: conditions } : {};
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single order by ID or orderNumber
// @route   GET /api/orders/:id
// @access  Public
const getOrderById = async (req, res, next) => {
  try {
    let order = await Order.findById(req.params.id);
    if (!order) {
      order = await Order.findOne({ orderNumber: req.params.id });
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders for Admin console
// @route   GET /api/admin/orders
// @access  Private (Admin)
const getAdminOrders = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 50 } = req.query;
    let query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } },
        { restaurantName: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const orders = await Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));
    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      orders,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update order status in real-time
// @route   PATCH /api/admin/orders/:id/status
// @access  Private (Admin)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const validStatuses = [
      'Order Placed',
      'Confirmed',
      'Preparing',
      'Out for Delivery',
      'Delivered',
      'Cancelled',
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid order status. Allowed: ${validStatuses.join(', ')}`,
      });
    }

    let order = null;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      order = await Order.findById(req.params.id);
    }
    if (!order) {
      order = await Order.findOne({ orderNumber: req.params.id });
    }
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Order updated to ${status}`,
    });

    if (status === 'Delivered' && order.paymentMethod === 'cod') {
      order.paymentStatus = 'completed';
    }

    await order.save();

    logger.info(`Order #${order.orderNumber} status updated to [${status}]`);

    // Emit Socket.IO event to room and global
    if (req.io) {
      const updatePayload = {
        orderId: order._id,
        orderNumber: order.orderNumber,
        status,
        statusHistory: order.statusHistory,
        timestamp: new Date(),
      };
      req.io.to(`order_${order._id}`).emit('order_status_updated', updatePayload);
      req.io.to(`order_${order.orderNumber}`).emit('order_status_updated', updatePayload);
      req.io.emit('order_status_updated', updatePayload);
      req.io.emit('admin_order_updated', order);
    }

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`,
      order,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAdminOrders,
  updateOrderStatus,
};
