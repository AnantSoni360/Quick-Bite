const Food = require('../models/Food');

// @desc    Get all foods with search and category filters
// @route   GET /api/foods
// @access  Public
const getFoods = async (req, res, next) => {
  try {
    const { search, category, restaurant, isVeg, isBestseller } = req.query;
    let query = { isAvailable: true };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'All') {
      query.category = { $regex: category, $options: 'i' };
    }

    if (restaurant) {
      query.restaurant = restaurant;
    }

    if (isVeg === 'true') {
      query.isVeg = true;
    }

    if (isBestseller === 'true') {
      query.isBestseller = true;
    }

    const foods = await Food.find(query).populate('restaurant', 'name rating deliveryTime');
    res.status(200).json({
      success: true,
      count: foods.length,
      foods,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single food detail
// @route   GET /api/foods/:id
// @access  Public
const getFoodById = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id).populate('restaurant');
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.status(200).json({ success: true, food });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new food item
// @route   POST /api/foods
// @access  Private (Admin)
const createFood = async (req, res, next) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Food item added to menu',
      food,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update food item
// @route   PUT /api/foods/:id
// @access  Private (Admin)
const updateFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.status(200).json({ success: true, food });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete food item
// @route   DELETE /api/foods/:id
// @access  Private (Admin)
const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.status(200).json({ success: true, message: 'Food item deleted from catalog' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
};
