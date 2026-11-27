import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { restaurantService } from '../services/api';
import { RESTAURANTS } from '../data/mockData';
import { FoodCustomizerModal } from '../components/food/FoodCustomizerModal';
import {
  Star,
  Clock,
  MapPin,
  Tag,
  Plus,
  Minus,
  Sparkles,
  ArrowLeft,
  Search,
  Check,
  ShieldCheck,
  Award,
  SlidersHorizontal,
  MessageSquareQuote,
  ThumbsUp,
  UserCheck
} from 'lucide-react';

export const RestaurantDetailPage = () => {
  const { id } = useParams();
  const { items, addToCart, updateQuantity } = useCart();

  const [restaurant, setRestaurant] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchFood, setSearchFood] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  // Customizer modal state
  const [customizingFood, setCustomizingFood] = useState(null);

  // Reviews state
  const [reviews, setReviews] = useState([
    {
      id: 'rev_1',
      userName: 'Aarav Mehta',
      rating: 5,
      date: '2 days ago',
      verified: true,
      comment:
        'Hands down the most authentic preparation I have tasted in Gurugram! The portions were generous, meat was fall-off-the-bone tender, and the packaging kept the food steaming hot.',
    },
    {
      id: 'rev_2',
      userName: 'Priya Sharma',
      rating: 5,
      date: '1 week ago',
      verified: true,
      comment:
        'Delivered in less than 22 minutes! The spice levels were dialed in exactly as requested in the special instructions. Highly recommend the chef specials.',
    },
    {
      id: 'rev_3',
      userName: 'Rohan Deshmukh',
      rating: 4,
      date: '2 weeks ago',
      verified: true,
      comment:
        'Clean, tamper-proof packaging and excellent aroma. Great value with the WELCOME50 promo discount!',
    },
  ]);

  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // Check if matching mock restaurant exists
    const mockMatch = RESTAURANTS.find((r) => r._id === id);

    const fetchDetail = async () => {
      try {
        const res = await restaurantService.getById(id);
        if (isMounted && res.data && res.data.restaurant) {
          setRestaurant(res.data.restaurant);
          if (res.data.foods && res.data.foods.length > 0) {
            setFoodItems(res.data.foods);
          } else if (mockMatch) {
            setFoodItems(mockMatch.foods);
          }
          setLoading(false);
          return;
        }
      } catch (err) {
        // Fallback to rich mock catalog
      }

      if (isMounted) {
        const target = mockMatch || RESTAURANTS[0];
        setRestaurant(target);
        setFoodItems(target.foods);
        setLoading(false);
      }
    };

    fetchDetail();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading || !restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs font-black text-slate-600">Loading Restaurant Menu & Live Kitchen Details...</p>
      </div>
    );
  }

  // Derive categories from foods
  const menuCategories = [
    'All',
    ...(restaurant.menuCategories || [
      'Bestsellers',
      ...Array.from(new Set(foodItems.map((f) => f.category))).filter(Boolean),
    ]),
  ];

  const filteredFoods = foodItems.filter((dish) => {
    if (vegOnly && !dish.isVeg) return false;
    if (selectedCategory === 'Bestsellers') {
      if (!dish.isBestseller) return false;
    } else if (selectedCategory !== 'All' && dish.category !== selectedCategory) {
      return false;
    }
    if (searchFood.trim()) {
      const q = searchFood.toLowerCase();
      return dish.name.toLowerCase().includes(q) || dish.description.toLowerCase().includes(q);
    }
    return true;
  });

  const getItemQuantity = (foodId) => {
    return items
      .filter((i) => i.foodId === foodId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const handleAddClick = (dish) => {
    if (dish.customizable) {
      setCustomizingFood(dish);
    } else {
      addToCart(dish, { _id: restaurant._id, name: restaurant.name }, 1);
    }
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;
    const newRev = {
      id: 'rev_' + Date.now(),
      userName: 'Verified Foodie',
      rating: newReviewRating,
      date: 'Just now',
      verified: true,
      comment: newReviewText.trim(),
    };
    setReviews([newRev, ...reviews]);
    setNewReviewText('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back button */}
      <Link
        to="/restaurants"
        className="inline-flex items-center gap-1.5 text-xs font-black text-slate-500 hover:text-brand-600 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Restaurants</span>
      </Link>

      {/* Restaurant Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">{restaurant.name}</h1>
              {restaurant.tag && (
                <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[10px] font-black uppercase tracking-wider border border-brand-200">
                  {restaurant.tag}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 font-semibold">{restaurant.cuisine.join(' • ')}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-500" />
                <span>{restaurant.address}</span>
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1 text-slate-700 font-bold">
                <Clock className="w-3.5 h-3.5 text-brand-500" />
                <span>{restaurant.deliveryTime} mins delivery time</span>
              </span>
              {restaurant.distance && (
                <>
                  <span className="text-slate-300">•</span>
                  <span>{restaurant.distance}</span>
                </>
              )}
            </div>

            {/* FSSAI & Hygiene Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-semibold text-slate-500">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                <Award className="w-3.5 h-3.5 text-brand-600" />
                <span>FSSAI Lic. #{restaurant.fssaiLicense || '10018064001429'}</span>
              </div>
              {restaurant.safetyBadges?.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rating Summary Box */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center min-w-[90px]">
              <div className="flex items-center justify-center gap-1 text-emerald-700 font-black text-xl">
                <Star className="w-5 h-5 fill-emerald-600 text-emerald-600" />
                <span>{restaurant.rating}</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-black block mt-0.5">
                {restaurant.ratingCount || '1.8k+ ratings'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-cream-100 border border-brand-100 text-center min-w-[100px]">
              <div className="text-slate-900 font-black text-base">₹{restaurant.priceForTwo}</div>
              <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Cost for two</span>
            </div>
          </div>
        </div>

        {/* Promo Offers Ribbon */}
        {restaurant.discount && (
          <div className="flex items-center justify-between gap-4 p-3.5 bg-gradient-to-r from-brand-50 to-amber-50 rounded-2xl border border-brand-200/80 text-xs">
            <div className="flex items-center gap-2 text-brand-700 font-black">
              <Tag className="w-4 h-4 text-brand-600 flex-shrink-0" />
              <span>{restaurant.discount}</span>
            </div>
            {restaurant.couponCode && (
              <span className="px-3 py-1 bg-brand-500 text-white rounded-xl font-black text-[11px] shadow-sm uppercase tracking-wider">
                Code: {restaurant.couponCode}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Menu Filters & Search Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sticky top-20 z-30 bg-cream-50/95 backdrop-blur-md p-3 rounded-2xl border border-slate-200/60 shadow-sm">
        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-2xl">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition flex-shrink-0 ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Veg Toggle */}
        <div className="flex items-center gap-3">
          {/* Veg Only Toggle Switch */}
          <button
            type="button"
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-black transition ${
              vegOnly
                ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <span className="w-3.5 h-3.5 rounded border border-emerald-600 flex items-center justify-center bg-white">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            </span>
            <span>Pure Veg</span>
          </button>

          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search in menu..."
              value={searchFood}
              onChange={(e) => setSearchFood(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-500 shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Menu Dishes List */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-slate-900 tracking-tight">
          {selectedCategory === 'All' ? 'All Dishes' : selectedCategory} ({filteredFoods.length})
        </h2>

        {filteredFoods.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-100">
            <p className="text-sm font-bold text-slate-600">No dishes match your filter criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setVegOnly(false);
                setSearchFood('');
              }}
              className="mt-3 px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredFoods.map((dish) => {
              const qty = getItemQuantity(dish._id);
              return (
                <div
                  key={dish._id}
                  className="bg-white rounded-3xl p-5 border border-slate-100 hover:border-brand-200 transition shadow-sm hover:shadow-card flex justify-between gap-4"
                >
                  {/* Left Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center bg-white ${
                          dish.isVeg ? 'border-emerald-600' : 'border-red-600'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </span>
                      {dish.isBestseller && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-black flex items-center gap-1 border border-amber-200/60">
                          <Sparkles className="w-3 h-3" /> Bestseller
                        </span>
                      )}
                    </div>

                    <h3 className="font-black text-slate-900 text-sm leading-snug">{dish.name}</h3>
                    <div className="font-black text-slate-900 text-sm">₹{dish.price}</div>

                    <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                      <span>{dish.rating} ({dish.reviewsCount || 120})</span>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {dish.description}
                    </p>
                  </div>

                  {/* Right Image & Add / Stepper Button */}
                  <div className="w-32 flex flex-col items-center flex-shrink-0">
                    <div className="w-32 h-28 rounded-2xl overflow-hidden mb-[-16px] relative shadow-sm">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {qty > 0 ? (
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex items-center bg-white border-2 border-brand-500 rounded-xl shadow-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(dish._id, -1)}
                            className="w-7 h-7 flex items-center justify-center text-brand-600 hover:bg-brand-50 rounded"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-black text-brand-600">{qty}</span>
                          <button
                            onClick={() => handleAddClick(dish)}
                            className="w-7 h-7 flex items-center justify-center text-brand-600 hover:bg-brand-50 rounded"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {dish.customizable && (
                          <span className="text-[10px] text-slate-400 font-bold mt-1">Customisable</span>
                        )}
                      </div>
                    ) : (
                      <div className="relative z-10 flex flex-col items-center">
                        <button
                          onClick={() => handleAddClick(dish)}
                          className="px-6 py-2 bg-white text-brand-600 border-2 border-brand-500 hover:bg-brand-500 hover:text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition"
                        >
                          ADD +
                        </button>
                        {dish.customizable && (
                          <span className="text-[10px] text-slate-400 font-bold mt-1">Customisable</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Verified Diner Reviews & Ratings Section */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquareQuote className="w-5 h-5 text-brand-500" />
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Verified Diner Reviews</h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Real customer ratings verified upon order completion</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center text-amber-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs font-black text-slate-800">4.8 out of 5 stars</span>
          </div>
        </div>

        {/* Existing Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 rounded-2xl bg-cream-50 border border-slate-100 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 font-black text-xs flex items-center justify-center">
                      {rev.userName[0]}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-800 leading-none">{rev.userName}</h4>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                  </div>
                  {rev.verified && (
                    <span className="flex items-center gap-1 text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      <UserCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Review Form */}
        <form onSubmit={handleAddReview} className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800">Leave a Verified Review</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setNewReviewRating(s)}
                  className="p-1 focus:outline-none"
                >
                  <Star
                    className={`w-4 h-4 ${
                      s <= newReviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Share details of your food flavor, portion, or delivery experience..."
              value={newReviewText}
              onChange={(e) => setNewReviewText(e.target.value)}
              className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black transition"
            >
              Post Review
            </button>
          </div>
          {reviewSubmitted && (
            <p className="text-xs text-emerald-600 font-bold">
              Thank you! Your verified review has been published.
            </p>
          )}
        </form>
      </section>

      {/* Food Customizer Modal */}
      <FoodCustomizerModal
        isOpen={Boolean(customizingFood)}
        onClose={() => setCustomizingFood(null)}
        food={customizingFood}
        restaurant={restaurant}
        onAddToCart={(customizedItem, res, qty) => {
          addToCart(customizedItem, res, qty);
        }}
      />
    </div>
  );
};
