const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide restaurant name'],
      trim: true,
      maxlength: [100, 'Restaurant name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      default: '',
    },
    cuisine: {
      type: [String],
      required: [true, 'Please provide at least one cuisine type'],
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 1,
      max: 5,
    },
    ratingCount: {
      type: Number,
      default: 100,
    },
    deliveryTime: {
      type: Number, // in minutes
      required: [true, 'Please provide average delivery time'],
      default: 25,
    },
    priceForTwo: {
      type: Number,
      required: [true, 'Please provide approximate price for two'],
      default: 400,
    },
    discount: {
      type: String,
      default: '',
    },
    isPromoted: {
      type: Boolean,
      default: false,
    },
    isVeg: {
      type: Boolean,
      default: false,
    },
    address: {
      type: String,
      required: [true, 'Please provide restaurant address'],
    },
    city: {
      type: String,
      default: 'Gurugram',
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
  }
);

restaurantSchema.index({ name: 'text', cuisine: 'text', city: 1 });

module.exports = mongoose.model('Restaurant', restaurantSchema);
