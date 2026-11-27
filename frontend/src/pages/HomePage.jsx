import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  Search,
  Sparkles,
  Flame,
  Star,
  Clock,
  Bike,
  ShieldCheck,
  Tag,
  ArrowRight,
  TrendingUp,
  Percent,
  ChevronRight,
  CheckCircle2,
  SlidersHorizontal,
  MapPin,
  Award
} from 'lucide-react';
import { CATEGORIES, RESTAURANTS, PROMO_COUPONS } from '../data/mockData';
import { FoodCustomizerModal } from '../components/food/FoodCustomizerModal';

export const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [searchVal, setSearchVal] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Customizer modal state
  const [customizingFood, setCustomizingFood] = useState(null);
  const [customizingRestaurant, setCustomizingRestaurant] = useState(null);

  const filterChips = [
    { id: 'all', label: 'All Restaurants' },
    { id: 'rating', label: 'Ratings 4.5+ ★' },
    { id: 'fast', label: 'Fast Delivery (< 25 mins)' },
    { id: 'veg', label: 'Pure Veg' },
    { id: 'offers', label: 'Offers & Discounts' },
    { id: 'budget', label: 'Under ₹450 for two' },
  ];

  const filteredRestaurants = RESTAURANTS.filter((res) => {
    if (activeFilter === 'rating') return res.rating >= 4.7;
    if (activeFilter === 'fast') return res.deliveryTime <= 22;
    if (activeFilter === 'veg') return res.isVeg;
    if (activeFilter === 'offers') return Boolean(res.discount);
    if (activeFilter === 'budget') return res.priceForTwo <= 450;
    return true;
  });

  // Extract top trending dishes from catalog
  const popularDishes = [
    {
      ...RESTAURANTS[0].foods[0],
      restaurantId: RESTAURANTS[0]._id,
      restaurantName: RESTAURANTS[0].name,
      restaurantObj: RESTAURANTS[0],
    },
    {
      ...RESTAURANTS[1].foods[0],
      restaurantId: RESTAURANTS[1]._id,
      restaurantName: RESTAURANTS[1].name,
      restaurantObj: RESTAURANTS[1],
    },
    {
      ...RESTAURANTS[2].foods[0],
      restaurantId: RESTAURANTS[2]._id,
      restaurantName: RESTAURANTS[2].name,
      restaurantObj: RESTAURANTS[2],
    },
    {
      ...RESTAURANTS[3].foods[0],
      restaurantId: RESTAURANTS[3]._id,
      restaurantName: RESTAURANTS[3].name,
      restaurantObj: RESTAURANTS[3],
    },
  ];

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const handleAddDish = (dish) => {
    if (dish.customizable) {
      setCustomizingFood(dish);
      setCustomizingRestaurant(dish.restaurantObj || { _id: dish.restaurantId, name: dish.restaurantName });
    } else {
      addToCart(dish, dish.restaurantObj || { _id: dish.restaurantId, name: dish.restaurantName }, 1);
    }
  };

  return (
    <div className="space-y-14 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-6 pb-12 bg-gradient-to-b from-brand-50/70 via-cream-50 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/80 border border-brand-200 text-brand-700 text-xs font-black shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                <span>Next-Gen Cloud-Native Food Delivery</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08]">
                Hungry? Order from top restaurants in{' '}
                <span className="text-brand-500 underline decoration-brand-300 underline-offset-4">
                  25 Mins
                </span>
                .
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                Discover artisanal woodfire pizzas, royal Hyderabadi dum biryanis, double smashed wagyu burgers, and wholesome salad bowls. Track your delivery partner live!
              </p>

              {/* Search Box */}
              <form
                onSubmit={handleHeroSearch}
                className="max-w-xl relative flex items-center shadow-card rounded-2xl bg-white p-2 border border-slate-200/80"
              >
                <Search className="w-5 h-5 text-slate-400 ml-3" />
                <input
                  type="text"
                  placeholder="Search for restaurants, dishes, or cuisines (e.g. Biryani, Pizza)..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none text-slate-900"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs sm:text-sm transition shadow-md shadow-brand-500/30 flex items-center gap-2 flex-shrink-0"
                >
                  <span>Search</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>FSSAI Certified Kitchens</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center">
                    <Bike className="w-4 h-4" />
                  </div>
                  <span>Live GPS Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span>100% Contactless Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Visual Banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm sm:max-w-md">
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-400 to-amber-300 rounded-3xl blur-2xl opacity-25 animate-pulse" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
                    alt="Authentic Gourmet Food"
                    className="w-full h-[380px] sm:h-[420px] object-cover hover:scale-105 transition duration-700"
                  />
                  {/* Floating Promo Tag */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl glass-panel shadow-lg border border-white/50 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-black uppercase text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">
                        FEATURED OFFER
                      </span>
                      <h4 className="text-sm font-black text-slate-900 mt-1">Flat 50% Off First 3 Orders</h4>
                      <p className="text-xs text-slate-500 font-medium">
                        Use promo code: <strong className="text-slate-900 font-black">WELCOME50</strong>
                      </p>
                    </div>
                    <Link
                      to="/offers"
                      className="w-9 h-9 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-md hover:bg-brand-600 transition"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Swiggy Style Circular Categories Carousel: "What's on your mind?" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">What's on your mind?</h2>
            <p className="text-xs text-slate-500 mt-0.5">Explore handcrafted culinary selections</p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs font-black text-brand-600 hover:text-brand-700 flex items-center gap-1 group"
          >
            <span>View All Cuisines</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/restaurants?category=${cat.id}`}
              className="group flex flex-col items-center text-center p-2 rounded-2xl hover:bg-white hover:shadow-sm transition"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-sm group-hover:shadow-md border-2 border-transparent group-hover:border-brand-500 transition duration-200">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <h3 className="text-xs font-black text-slate-800 mt-2.5 group-hover:text-brand-600 transition">
                {cat.name}
              </h3>
              <span className="text-[10px] text-slate-400 font-medium">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo Coupon Ribbons Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROMO_COUPONS.map((cp) => (
            <div
              key={cp.code}
              className="p-4 rounded-2xl bg-gradient-to-br from-white to-cream-50 border border-brand-100/80 shadow-sm hover:shadow-card transition flex items-center justify-between group"
            >
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-brand-100 text-brand-700 text-[10px] font-black rounded-md uppercase">
                  {cp.badge}
                </span>
                <h4 className="text-sm font-black text-slate-900">{cp.title}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-1">{cp.description}</p>
                <div className="pt-1 flex items-center gap-1.5 text-xs text-brand-600 font-bold">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Code: <strong className="font-black text-slate-800">{cp.code}</strong></span>
                </div>
              </div>
              <Link
                to={`/restaurants`}
                className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white group-hover:border-brand-500 transition shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Top Restaurant Chains Near You with Filter Chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6 text-brand-500 fill-brand-500" />
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Top Restaurant Chains</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Top-rated dining and gourmet kitchens in your area</p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs font-black text-brand-600 hover:text-brand-700 flex items-center gap-1 group"
          >
            <span>See all {RESTAURANTS.length} restaurants</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>

        {/* Quick Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {filterChips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => setActiveFilter(chip.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex-shrink-0 flex items-center gap-1.5 ${
                activeFilter === chip.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <span>{chip.label}</span>
            </button>
          ))}
        </div>

        {/* Restaurant Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((res) => (
            <Link
              key={res._id}
              to={`/restaurants/${res._id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-200 shadow-sm hover:shadow-card transition flex flex-col"
            >
              {/* Image & Ribbon Banner */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={res.image}
                  alt={res.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {res.discount && (
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-gradient-to-r from-brand-600 to-amber-500 text-white text-[11px] font-black uppercase tracking-wider shadow-md">
                    {res.discount}
                  </div>
                )}

                {res.isPromoted && (
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur text-[10px] font-black text-white uppercase tracking-wider">
                    Promoted
                  </div>
                )}

                <div className="absolute top-3 right-3 px-2 py-1 rounded-xl bg-white/90 backdrop-blur text-slate-800 text-[11px] font-black flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                  <span>{res.rating}</span>
                </div>
              </div>

              {/* Info Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-black text-base text-slate-900 truncate group-hover:text-brand-600 transition">
                    {res.name}
                  </h3>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {res.cuisine.join(' • ')}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="truncate">{res.address}</span>
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-bold">
                  <div className="flex items-center gap-1.5 text-slate-800">
                    <Clock className="w-3.5 h-3.5 text-brand-500" />
                    <span>{res.deliveryTime} mins</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{res.distance}</span>
                  </div>
                  <span className="text-slate-900 font-black">₹{res.priceForTwo} for two</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Popular Dishes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-brand-500" />
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Trending Dishes Near You</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Most ordered gourmet specialties in the last 24 hours</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDishes.map((dish) => (
            <div
              key={dish._id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-200 shadow-sm hover:shadow-card transition flex flex-col justify-between p-4 group"
            >
              <div>
                <div className="relative h-44 rounded-2xl overflow-hidden mb-3">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span
                      className={`w-5 h-5 rounded border flex items-center justify-center bg-white shadow-sm ${
                        dish.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                      />
                    </span>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-950/80 backdrop-blur rounded-lg text-white font-black text-[11px] flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{dish.rating}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[11px] font-black text-brand-600 truncate">{dish.restaurantName}</p>
                  <h4 className="font-black text-sm text-slate-900 leading-snug">{dish.name}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{dish.description}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">Price</span>
                  <span className="text-base font-black text-slate-900">₹{dish.price}</span>
                </div>
                <button
                  onClick={() => handleAddDish(dish)}
                  className="px-4 py-2 bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white rounded-xl text-xs font-black transition border border-brand-200 hover:border-transparent flex items-center gap-1 shadow-sm"
                >
                  <span>ADD +</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DevOps Powered Infrastructure Banner Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-charcoal-900 p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-500/20 to-transparent pointer-events-none" />
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30 text-[11px] font-black uppercase tracking-wider">
              Cloud-Native DevOps Architecture
            </span>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Order your favorite meals with zero downtime and automated scaling.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every QuickBite order is served through Kubernetes HPA auto-scaled pods, monitored with Prometheus & Grafana, deployed via ArgoCD GitOps, and protected by Trivy vulnerability scanners.
            </p>
            <div className="pt-2">
              <Link
                to="/restaurants"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs sm:text-sm transition shadow-lg shadow-brand-500/30"
              >
                <span>Browse All Menus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Food Customizer Modal */}
      <FoodCustomizerModal
        isOpen={Boolean(customizingFood)}
        onClose={() => setCustomizingFood(null)}
        food={customizingFood}
        restaurant={customizingRestaurant}
        onAddToCart={(customizedItem, res, qty) => {
          addToCart(customizedItem, res, qty);
        }}
      />
    </div>
  );
};
