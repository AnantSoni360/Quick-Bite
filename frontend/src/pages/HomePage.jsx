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
  CheckCircle2
} from 'lucide-react';

export const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [searchVal, setSearchVal] = useState('');

  const categories = [
    { id: 'biryani', name: 'Biryani', icon: '🍲', count: '14+ options' },
    { id: 'pizza', name: 'Pizza', icon: '🍕', count: '22+ options' },
    { id: 'burger', name: 'Burgers', icon: '🍔', count: '18+ options' },
    { id: 'north-indian', name: 'North Indian', icon: '🍛', count: '30+ options' },
    { id: 'chinese', name: 'Chinese', icon: '🍜', count: '16+ options' },
    { id: 'dessert', name: 'Desserts', icon: '🍰', count: '12+ options' },
    { id: 'healthy', name: 'Healthy', icon: '🥗', count: '9+ options' },
    { id: 'beverage', name: 'Beverages', icon: '🥤', count: '15+ options' },
  ];

  const featuredRestaurants = [
    {
      _id: 'rest_1',
      name: 'Spice Symphony Kitchen',
      cuisine: ['Biryani', 'Mughlai', 'North Indian'],
      rating: 4.8,
      ratingCount: '1.2k+',
      deliveryTime: '25-30 mins',
      priceForTwo: '₹450 for two',
      discount: '50% OFF up to ₹100',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=80',
      isPromoted: true,
      tag: 'Bestseller in Biryani'
    },
    {
      _id: 'rest_2',
      name: 'Artisan Woodfire Pizzeria',
      cuisine: ['Italian', 'Pizza', 'Pasta'],
      rating: 4.7,
      ratingCount: '850+',
      deliveryTime: '20-25 mins',
      priceForTwo: '₹600 for two',
      discount: 'Flat ₹125 OFF',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
      isPromoted: false,
      tag: 'Hand-tossed sourdough'
    },
    {
      _id: 'rest_3',
      name: 'The Burger Foundry',
      cuisine: ['American', 'Burgers', 'Shakes'],
      rating: 4.6,
      ratingCount: '2.1k+',
      deliveryTime: '15-20 mins',
      priceForTwo: '₹350 for two',
      discount: 'Buy 1 Get 1 Free',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
      isPromoted: true,
      tag: 'Smash Burgers & Loaded Fries'
    },
    {
      _id: 'rest_4',
      name: 'Royal Punjabi Dhaba',
      cuisine: ['North Indian', 'Tandoor', 'Dal Makhani'],
      rating: 4.9,
      ratingCount: '3.4k+',
      deliveryTime: '30-35 mins',
      priceForTwo: '₹500 for two',
      discount: '20% OFF on all combos',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop&q=80',
      isPromoted: false,
      tag: 'Slow-cooked authentic recipes'
    }
  ];

  const popularDishes = [
    {
      _id: 'dish_1',
      name: 'Dum Hyderabadi Mutton Biryani',
      restaurantName: 'Spice Symphony Kitchen',
      restaurantId: 'rest_1',
      price: 380,
      rating: 4.9,
      isVeg: false,
      description: 'Slow-cooked fragrant basmati rice with tender marinated mutton and saffron aroma.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'dish_2',
      name: 'Truffle Burrata Margherita',
      restaurantName: 'Artisan Woodfire Pizzeria',
      restaurantId: 'rest_2',
      price: 490,
      rating: 4.8,
      isVeg: true,
      description: 'San Marzano tomatoes, fresh buffalo mozzarella, aromatic basil, and pure truffle drizzle.',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'dish_3',
      name: 'Double Smash Bacon Cheeseburger',
      restaurantName: 'The Burger Foundry',
      restaurantId: 'rest_3',
      price: 320,
      rating: 4.7,
      isVeg: false,
      description: 'Crispy smashed patties, melted aged cheddar, smoky BBQ sauce, and toasted brioche.',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'dish_4',
      name: 'Paneer Butter Masala Combo',
      restaurantName: 'Royal Punjabi Dhaba',
      restaurantId: 'rest_4',
      price: 290,
      rating: 4.9,
      isVeg: true,
      description: 'Velvety tomato cashew gravy with cottage cheese cubes, served with 2 butter naans.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=80'
    }
  ];

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 bg-gradient-to-b from-brand-50/60 via-cream-50 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/70 border border-brand-200 text-brand-700 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                <span>Next-Gen Cloud-Native Food Delivery</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Craving Delicious Food? Delivered in <span className="text-brand-500 underline decoration-brand-300 underline-offset-4">25 Mins</span>.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                Explore handcrafted gourmet dishes from the finest local restaurants. Zero surge pricing, real-time tracking, and automated cloud delivery workflows.
              </p>

              {/* Search Box */}
              <form onSubmit={handleHeroSearch} className="max-w-xl relative flex items-center shadow-card rounded-2xl bg-white p-2 border border-slate-100">
                <Search className="w-5 h-5 text-slate-400 ml-3" />
                <input
                  type="text"
                  placeholder="Enter dish name or favorite restaurant..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm font-medium focus:outline-none text-slate-800"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-brand-500/30 flex items-center gap-2 flex-shrink-0"
                >
                  <span>Find Food</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>100% Hygienic Food</span>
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
                  <span>Zero Contact Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Visual Banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm sm:max-w-md">
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-400 to-amber-300 rounded-3xl blur-2xl opacity-30 animate-pulse" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
                    alt="Delicious Gourmet Meals"
                    className="w-full h-[400px] object-cover hover:scale-105 transition duration-700"
                  />
                  {/* Floating Promo Tag */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl glass-panel shadow-lg border border-white/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md">
                        SPECIAL OFFER
                      </span>
                      <h4 className="text-sm font-black text-slate-900 mt-1">Flat 50% Off First 3 Orders</h4>
                      <p className="text-xs text-slate-500 font-medium">Use code: <span className="font-bold text-slate-800">WELCOME50</span></p>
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

      {/* Categories Horizontal Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">What's on your mind?</h2>
            <p className="text-xs text-slate-500 mt-0.5">Explore curated culinary categories</p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 group"
          >
            <span>See all cuisines</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/restaurants?category=${cat.id}`}
              className="group p-4 bg-white rounded-2xl border border-slate-100 hover:border-brand-300 shadow-sm hover:shadow-card transition flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-cream-100 flex items-center justify-center text-2xl group-hover:scale-110 transition duration-200">
                {cat.icon}
              </div>
              <h3 className="text-xs font-bold text-slate-800 mt-3 group-hover:text-brand-600 transition">
                {cat.name}
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-brand-500 fill-brand-500" />
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Top Rated Restaurants</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Handpicked places with the highest culinary ratings</p>
          </div>
          <Link
            to="/restaurants"
            className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 group"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredRestaurants.map((res) => (
            <Link
              key={res._id}
              to={`/restaurants/${res._id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-200 shadow-sm hover:shadow-card transition flex flex-col"
            >
              {/* Image & Badges */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={res.image}
                  alt={res.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                
                {res.discount && (
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-xl bg-brand-500 text-white text-[11px] font-black uppercase tracking-wider shadow-md">
                    {res.discount}
                  </div>
                )}

                {res.isPromoted && (
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur text-[10px] font-bold text-white uppercase">
                    Promoted
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-sm text-slate-900 truncate group-hover:text-brand-600 transition">
                      {res.name}
                    </h3>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 text-emerald-700 font-extrabold text-xs rounded-md">
                      <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                      <span>{res.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-1">
                    {res.cuisine.join(', ')}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <div className="flex items-center gap-1 text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-brand-500" />
                    <span>{res.deliveryTime}</span>
                  </div>
                  <span>{res.priceForTwo}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Popular Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-500" />
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Trending Dishes Near You</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Most ordered dishes in the last 24 hours</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDishes.map((dish) => (
            <div
              key={dish._id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-200 shadow-sm hover:shadow-card transition flex flex-col justify-between p-4 group"
            >
              <div className="relative h-44 rounded-2xl overflow-hidden mb-3">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-2.5 left-2.5">
                  <span
                    className={`w-5 h-5 rounded border flex items-center justify-center bg-white shadow-sm ${
                      dish.isVeg ? 'border-emerald-500' : 'border-red-500'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        dish.isVeg ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                    />
                  </span>
                </div>
                <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-900/80 backdrop-blur rounded-lg text-white font-extrabold text-[11px] flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{dish.rating}</span>
                </div>
              </div>

              <div className="space-y-1.5 flex-1">
                <p className="text-[11px] font-bold text-brand-600 truncate">{dish.restaurantName}</p>
                <h4 className="font-extrabold text-sm text-slate-900 leading-snug">{dish.name}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{dish.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Price</span>
                  <span className="text-base font-black text-slate-900">₹{dish.price}</span>
                </div>
                <button
                  onClick={() =>
                    addToCart(dish, {
                      _id: dish.restaurantId,
                      name: dish.restaurantName
                    })
                  }
                  className="px-4 py-2 bg-brand-50 hover:bg-brand-500 text-brand-600 hover:text-white rounded-xl text-xs font-bold transition border border-brand-200 hover:border-transparent flex items-center gap-1 shadow-sm"
                >
                  <span>ADD +</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-charcoal-900 to-slate-900 p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-500/20 to-transparent pointer-events-none" />
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 border border-brand-500/30 text-[11px] font-extrabold uppercase tracking-wider">
              Exclusive DevOps Pipeline Powered
            </span>
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Order your favorite meals with zero latency & instant updates.
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Every QuickBite order runs on containerized microservices managed by ArgoCD, monitored by Prometheus, and protected by Trivy & SonarQube quality gates.
            </p>
            <div className="pt-2">
              <Link
                to="/restaurants"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm transition shadow-lg shadow-brand-500/30"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
