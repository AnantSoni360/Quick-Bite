require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const Category = require('../models/Category');
const Food = require('../models/Food');
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');
const logger = require('../config/logger');

const seedDatabase = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/quickbite';
  logger.info(`Starting QuickBite Seed Script against: ${uri}`);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    logger.info('Connected to MongoDB. Purging existing collections...');

    // Clear existing data
    await User.deleteMany();
    await Restaurant.deleteMany();
    await Category.deleteMany();
    await Food.deleteMany();
    await Order.deleteMany();
    await Coupon.deleteMany();

    logger.info('Existing collections cleared. Seeding fresh data...');

    // 1. Seed Users (Admin + Customers)
    // Note: User.pre('save') hook in Mongoose handles single-pass bcrypt hashing automatically
    const adminUser = await User.create({
      name: 'QuickBite Lead Admin',
      email: 'admin@quickbite.io',
      password: 'adminpassword123',
      role: 'admin',
      phone: '+91 90000 00001',
      status: 'Active',
    });

    const customerUser = await User.create({
      name: 'Anurag Pandey',
      email: 'anurag@quickbite.io',
      password: 'customerpassword123',
      role: 'customer',
      phone: '+91 98765 43210',
      status: 'Active',
      addresses: [
        {
          street: 'Flat 402, Tower B, Palm Grove Heights',
          area: 'Golf Course Extension Road, Sector 65',
          city: 'Gurugram',
          pincode: '122018',
          landmark: 'Near Central Plaza',
          isDefault: true,
        },
      ],
    });

    const customerUser2 = await User.create({
      name: 'Priya Sharma',
      email: 'priya@quickbite.io',
      password: 'customerpassword123',
      role: 'customer',
      phone: '+91 98111 22334',
      status: 'Active',
      addresses: [
        {
          street: 'Apt 1204, Tower 3, DLF Cyber City',
          area: 'DLF Phase 2, Sector 24',
          city: 'Gurugram',
          pincode: '122002',
          landmark: 'Opposite Cyber Hub Gateway',
          isDefault: true,
        },
      ],
    });

    logger.info(`Users seeded: Admin [${adminUser.email}], User A [${customerUser.email}], User B [${customerUser2.email}]`);

    // 2. Seed Categories
    const categories = await Category.insertMany([
      { name: 'Biryani', slug: 'biryani', icon: '🍲' },
      { name: 'Pizza', slug: 'pizza', icon: '🍕' },
      { name: 'Burgers', slug: 'burger', icon: '🍔' },
      { name: 'North Indian', slug: 'north-indian', icon: '🍛' },
      { name: 'Chinese', slug: 'chinese', icon: '🍜' },
      { name: 'Healthy Bowls', slug: 'healthy', icon: '🥗' },
      { name: 'Beverages', slug: 'beverages', icon: '🥤' },
    ]);

    // 3. Seed Restaurants
    const restaurants = await Restaurant.insertMany([
      {
        name: 'Spice Symphony Kitchen',
        cuisine: ['Biryani', 'Mughlai', 'North Indian'],
        description: 'Authentic royal Mughlai and fragrant slow-cooked dum biryani specials.',
        rating: 4.8,
        ratingCount: 1200,
        deliveryTime: 25,
        priceForTwo: 450,
        discount: '50% OFF up to ₹100',
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800',
        isVeg: false,
        isPromoted: true,
        address: 'Sector 48, Gurugram',
        city: 'Gurugram',
      },
      {
        name: 'Artisan Woodfire Pizzeria',
        cuisine: ['Italian', 'Pizza', 'Pasta'],
        description: 'Hand-stretched sourdough pizzas baked in high-temperature wood-fired stone oven.',
        rating: 4.7,
        ratingCount: 850,
        deliveryTime: 20,
        priceForTwo: 600,
        discount: 'Flat ₹125 OFF',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
        isVeg: true,
        isPromoted: false,
        address: 'Hauz Khas, New Delhi',
        city: 'New Delhi',
      },
      {
        name: 'The Burger Foundry',
        cuisine: ['American', 'Burgers', 'Shakes'],
        description: 'Crispy smash patties, brioche buns, and house-made secret sauces.',
        rating: 4.6,
        ratingCount: 2100,
        deliveryTime: 18,
        priceForTwo: 350,
        discount: 'Buy 1 Get 1 Free',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
        isVeg: false,
        isPromoted: true,
        address: 'Indiranagar, Bengaluru',
        city: 'Bengaluru',
      },
      {
        name: 'Royal Punjabi Dhaba',
        cuisine: ['North Indian', 'Tandoor', 'Dal Makhani'],
        description: 'Homestyle rich Punjabi curries, buttery naans, and smoky kebabs.',
        rating: 4.9,
        ratingCount: 3400,
        deliveryTime: 30,
        priceForTwo: 500,
        discount: '20% OFF on all combos',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
        isVeg: false,
        isPromoted: false,
        address: 'Sector 62, Noida',
        city: 'Noida',
      },
    ]);

    logger.info(`Seeded ${restaurants.length} partner restaurants.`);

    // 4. Seed Dishes for Restaurants
    const r1 = restaurants[0]; // Spice Symphony
    const r2 = restaurants[1]; // Pizzeria
    const r3 = restaurants[2]; // Burger
    const r4 = restaurants[3]; // Dhaba

    const foods = await Food.insertMany([
      {
        name: 'Special Dum Hyderabadi Mutton Biryani',
        category: 'Biryani',
        restaurant: r1._id,
        restaurantName: r1.name,
        price: 380,
        rating: 4.9,
        reviewsCount: 320,
        isVeg: false,
        isBestseller: true,
        description: 'Slow-cooked fragrant basmati rice with tender marinated mutton chunks, saffron, and authentic spices.',
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600',
      },
      {
        name: 'Royal Chicken Tikka Biryani',
        category: 'Biryani',
        restaurant: r1._id,
        restaurantName: r1.name,
        price: 330,
        rating: 4.8,
        reviewsCount: 450,
        isVeg: false,
        isBestseller: true,
        description: 'Chargrilled boneless chicken tikka layered with spiced basmati rice and aromatics.',
        image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600',
      },
      {
        name: 'Truffle Burrata Margherita',
        category: 'Pizza',
        restaurant: r2._id,
        restaurantName: r2.name,
        price: 490,
        rating: 4.8,
        reviewsCount: 280,
        isVeg: true,
        isBestseller: true,
        description: 'San Marzano tomatoes, creamy buffalo burrata, organic fresh basil, and white truffle oil.',
        image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600',
      },
      {
        name: 'Double Smash Bacon Cheeseburger',
        category: 'Burgers',
        restaurant: r3._id,
        restaurantName: r3.name,
        price: 320,
        rating: 4.7,
        reviewsCount: 390,
        isVeg: false,
        isBestseller: true,
        description: 'Crispy smashed beef/chicken patty, melted cheddar, smoky BBQ sauce on toasted brioche.',
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600',
      },
      {
        name: 'Dal Makhani Bukhara Style',
        category: 'North Indian',
        restaurant: r4._id,
        restaurantName: r4.name,
        price: 240,
        rating: 4.9,
        reviewsCount: 510,
        isVeg: true,
        isBestseller: true,
        description: 'Black lentils slow-cooked overnight on charcoal with butter and fresh dairy cream.',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600',
      },
      {
        name: 'Garlic Butter Naan (2 Pcs)',
        category: 'North Indian',
        restaurant: r4._id,
        restaurantName: r4.name,
        price: 90,
        rating: 4.8,
        reviewsCount: 600,
        isVeg: true,
        isBestseller: false,
        description: 'Tandoor-baked leavened flatbread brushed with garlic and butter.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',
      },
    ]);

    logger.info(`Seeded ${foods.length} food catalog items.`);

    // 5. Seed Coupons
    const coupons = await Coupon.insertMany([
      {
        code: 'WELCOME50',
        description: '50% discount up to ₹100 on first 3 orders',
        discountType: 'percentage',
        discountValue: 50,
        minOrderAmount: 200,
        maxDiscount: 100,
        expiryDate: new Date('2026-12-31'),
        isActive: true,
      },
      {
        code: 'QUICKBITE20',
        description: '20% off on all Biryani and Woodfire Pizzas',
        discountType: 'percentage',
        discountValue: 20,
        minOrderAmount: 150,
        maxDiscount: 150,
        expiryDate: new Date('2026-12-31'),
        isActive: true,
      },
      {
        code: 'FREESHIP',
        description: 'Free delivery on weekend feasts',
        discountType: 'fixed',
        discountValue: 40,
        minOrderAmount: 300,
        maxDiscount: 40,
        expiryDate: new Date('2026-12-31'),
        isActive: true,
      },
      {
        code: 'DEVOPS100',
        description: 'Special ₹100 discount celebrating our CI/CD launch',
        discountType: 'fixed',
        discountValue: 100,
        minOrderAmount: 500,
        maxDiscount: 100,
        expiryDate: new Date('2026-12-31'),
        isActive: true,
      },
    ]);

    logger.info(`Seeded ${coupons.length} promotional coupons.`);

    // 6. Seed Sample Orders
    const sampleOrders = await Order.insertMany([
      {
        orderNumber: 'QB-849201',
        customer: customerUser._id,
        customerName: customerUser.name,
        customerEmail: customerUser.email,
        customerPhone: customerUser.phone,
        restaurant: r1._id,
        restaurantName: r1.name,
        items: [
          {
            food: foods[0]._id,
            name: foods[0].name,
            price: foods[0].price,
            quantity: 1,
            instructions: 'Make it extra spicy with fried onions',
          },
          {
            food: foods[5]._id,
            name: foods[5].name,
            price: foods[5].price,
            quantity: 1,
            instructions: '',
          },
        ],
        deliveryAddress: customerUser.addresses[0],
        subtotal: 470,
        deliveryCharge: 40,
        tax: 24,
        discount: 40,
        couponCode: 'FREESHIP',
        grandTotal: 494,
        paymentMethod: 'cod',
        paymentStatus: 'pending',
        status: 'Preparing',
        statusHistory: [
          { status: 'Order Placed', timestamp: new Date(Date.now() - 1000 * 60 * 15), note: 'Order placed' },
          { status: 'Confirmed', timestamp: new Date(Date.now() - 1000 * 60 * 12), note: 'Kitchen accepted' },
          { status: 'Preparing', timestamp: new Date(Date.now() - 1000 * 60 * 6), note: 'Chef cooking' },
        ],
      },
      {
        orderNumber: 'QB-719342',
        customer: customerUser._id,
        customerName: customerUser.name,
        customerEmail: customerUser.email,
        customerPhone: customerUser.phone,
        restaurant: r2._id,
        restaurantName: r2.name,
        items: [
          {
            food: foods[2]._id,
            name: foods[2].name,
            price: foods[2].price,
            quantity: 1,
            instructions: '',
          },
        ],
        deliveryAddress: customerUser.addresses[0],
        subtotal: 490,
        deliveryCharge: 40,
        tax: 25,
        discount: 0,
        couponCode: '',
        grandTotal: 555,
        paymentMethod: 'online_mock',
        paymentStatus: 'completed',
        status: 'Delivered',
        statusHistory: [
          { status: 'Order Placed', timestamp: new Date(Date.now() - 86400000), note: 'Placed' },
          { status: 'Delivered', timestamp: new Date(Date.now() - 86400000 + 1800000), note: 'Delivered by rider' },
        ],
      },
      {
        orderNumber: 'QB-993411',
        customer: customerUser2._id,
        customerName: customerUser2.name,
        customerEmail: customerUser2.email,
        customerPhone: customerUser2.phone,
        restaurant: r4._id,
        restaurantName: r4.name,
        items: [
          {
            food: foods[4]._id,
            name: foods[4].name,
            price: foods[4].price,
            quantity: 1,
            instructions: 'Less butter, extra spicy, onions on side',
          },
        ],
        deliveryAddress: customerUser2.addresses[0],
        subtotal: 320,
        deliveryCharge: 40,
        tax: 16,
        discount: 50,
        couponCode: 'WELCOME50',
        grandTotal: 326,
        paymentMethod: 'online_mock',
        paymentStatus: 'completed',
        status: 'Out for Delivery',
        statusHistory: [
          { status: 'Order Placed', timestamp: new Date(Date.now() - 1000 * 60 * 25), note: 'Order placed by Priya' },
          { status: 'Confirmed', timestamp: new Date(Date.now() - 1000 * 60 * 22), note: 'Restaurant confirmed' },
          { status: 'Preparing', timestamp: new Date(Date.now() - 1000 * 60 * 15), note: 'Cooking in tandoor' },
          { status: 'Out for Delivery', timestamp: new Date(Date.now() - 1000 * 60 * 5), note: 'Delivery partner on the way' },
        ],
      },
    ]);

    logger.info(`Seeded ${sampleOrders.length} sample orders.`);
    logger.info('✅ QuickBite Database Seeding Completed Successfully!');
    process.exit(0);
  } catch (err) {
    logger.error('Error seeding QuickBite database:', { error: err.message });
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
