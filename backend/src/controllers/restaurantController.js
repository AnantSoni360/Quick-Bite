const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');

// @desc    Get all restaurants with search & filters
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res, next) => {
  try {
    const { search, cuisine, isVeg, sort, page = 1, limit = 20 } = req.query;
    let query = { status: 'Active' };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { cuisine: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
      ];
    }

    if (cuisine && cuisine !== 'All') {
      query.cuisine = { $regex: cuisine, $options: 'i' };
    }

    if (isVeg === 'true') {
      query.isVeg = true;
    }

    let sortOptions = {};
    if (sort === 'rating') {
      sortOptions = { rating: -1 };
    } else if (sort === 'deliveryTime') {
      sortOptions = { deliveryTime: 1 };
    } else if (sort === 'priceAsc') {
      sortOptions = { priceForTwo: 1 };
    } else if (sort === 'priceDesc') {
      sortOptions = { priceForTwo: -1 };
    } else {
      sortOptions = { isPromoted: -1, rating: -1 };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const restaurants = await Restaurant.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(Number(limit));

    const total = await Restaurant.countDocuments(query);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      restaurants,
    });
  } catch (err) {
    next(err);
  }
};

const mongoose = require('mongoose');

// @desc    Get restaurant detail with foods menu
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantById = async (req, res, next) => {
  try {
    const id = req.params.id;
    let restaurant = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      restaurant = await Restaurant.findById(id);
    }

    if (!restaurant) {
      // Graceful fallback for mock id patterns (e.g. rest_1, rest_2, etc.)
      const allRestaurants = await Restaurant.find();
      if (id.startsWith('rest_')) {
        const index = parseInt(id.replace('rest_', ''), 10) - 1;
        restaurant = allRestaurants[index] || allRestaurants[0];
      } else {
        restaurant = await Restaurant.findOne({
          name: { $regex: id, $options: 'i' }
        });
      }
    }

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    const foods = await Food.find({ restaurant: restaurant._id, isAvailable: true });

    res.status(200).json({
      success: true,
      restaurant,
      foods,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new restaurant
// @route   POST /api/restaurants
// @access  Private (Admin)
const createRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Restaurant created successfully',
      restaurant,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update restaurant
// @route   PUT /api/restaurants/:id
// @access  Private (Admin)
const updateRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!restaurant) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
    res.status(200).json({ success: true, restaurant });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete restaurant
// @route   DELETE /api/restaurants/:id
// @access  Private (Admin)
const deleteRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
    await Food.deleteMany({ restaurant: req.params.id });
    res.status(200).json({ success: true, message: 'Restaurant and related menu items removed' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
};
