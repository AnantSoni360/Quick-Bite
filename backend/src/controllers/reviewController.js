const Review = require('../models/Review');
const Order = require('../models/Order');
const Food = require('../models/Food');

// @desc    Submit verified review for a food item
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res, next) => {
  try {
    const { foodId, rating, comment } = req.body;

    if (!foodId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide foodId, rating (1-5), and review comment',
      });
    }

    // Verify customer has a completed ('Delivered') order with this food item
    const verifiedOrder = await Order.findOne({
      customer: req.user._id,
      status: 'Delivered',
      'items.food': foodId,
    });

    if (!verifiedOrder) {
      return res.status(403).json({
        success: false,
        message: 'Verified reviews only: You can only review items from completed (Delivered) orders.',
      });
    }

    const review = await Review.create({
      user: req.user._id,
      userName: req.user.name,
      food: foodId,
      order: verifiedOrder._id,
      rating: Number(rating),
      comment,
      isVerifiedPurchase: true,
    });

    // Update average rating on food item
    const reviews = await Review.find({ food: foodId });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await Food.findByIdAndUpdate(foodId, {
      rating: Math.round(avgRating * 10) / 10,
      reviewsCount: reviews.length,
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all reviews for a food item
// @route   GET /api/foods/:id/reviews
// @access  Public
const getFoodReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ food: req.params.id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createReview, getFoodReviews };
