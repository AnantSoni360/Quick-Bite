import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { restaurantService } from '../services/api';
import {
  Search,
  Filter,
  Star,
  Clock,
  ArrowUpDown,
  Sparkles,
  ChevronDown
} from 'lucide-react';

export const RestaurantListPage = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCuisine, setSelectedCuisine] = useState(initialCategory ? 'All' : 'All');
  const [sortBy, setSortBy] = useState('rating');
  const [vegOnly, setVegOnly] = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch live restaurants from API with fallback
  useEffect(() => {
    let isMounted = true;
    const fetchRestaurants = async () => {
      try {
        const res = await restaurantService.getAll();
        if (isMounted && res.data && res.data.restaurants && res.data.restaurants.length > 0) {
          setRestaurants(res.data.restaurants);
          setLoading(false);
          return;
        }
      } catch (err) {
        // Fallback to seeded demo restaurants
      }
      if (isMounted) {
        setRestaurants(defaultRestaurants);
        setLoading(false);
      }
    };
    fetchRestaurants();
    return () => { isMounted = false; };
  }, []);

  const defaultRestaurants = [
    {
      _id: 'rest_1',
      name: 'Spice Symphony Kitchen',
      cuisine: ['Biryani', 'Mughlai', 'North Indian'],
      rating: 4.8,
      ratingCount: 1200,
      deliveryTime: 25,
      priceForTwo: 450,
      discount: '50% OFF up to ₹100',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=80',
      isVeg: false,
      tag: 'Bestseller in Biryani'
    },
    {
      _id: 'rest_2',
      name: 'Artisan Woodfire Pizzeria',
      cuisine: ['Italian', 'Pizza', 'Pasta'],
      rating: 4.7,
      ratingCount: 850,
      deliveryTime: 20,
      priceForTwo: 600,
      discount: 'Flat ₹125 OFF',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
      isVeg: true,
      tag: 'Hand-tossed sourdough'
    },
    {
      _id: 'rest_3',
      name: 'The Burger Foundry',
      cuisine: ['American', 'Burgers', 'Shakes'],
      rating: 4.6,
      ratingCount: 2100,
      deliveryTime: 18,
      priceForTwo: 350,
      discount: 'Buy 1 Get 1 Free',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
      isVeg: false,
      tag: 'Smash Burgers & Loaded Fries'
    },
    {
      _id: 'rest_4',
      name: 'Royal Punjabi Dhaba',
      cuisine: ['North Indian', 'Tandoor', 'Dal Makhani'],
      rating: 4.9,
      ratingCount: 3400,
      deliveryTime: 30,
      priceForTwo: 500,
      discount: '20% OFF on all combos',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop&q=80',
      isVeg: false,
      tag: 'Slow-cooked authentic recipes'
    },
    {
      _id: 'rest_5',
      name: 'Dragon Wok Express',
      cuisine: ['Chinese', 'Asian', 'Noodles', 'Dimsum'],
      rating: 4.5,
      ratingCount: 650,
      deliveryTime: 22,
      priceForTwo: 400,
      discount: '30% OFF on Dimsums',
      image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=600&auto=format&fit=crop&q=80',
      isVeg: false,
      tag: 'Authentic Cantonese flavor'
    },
    {
      _id: 'rest_6',
      name: 'Green Bowl Cafe & Salads',
      cuisine: ['Healthy', 'Salads', 'Smoothies', 'Keto'],
      rating: 4.7,
      ratingCount: 420,
      deliveryTime: 15,
      priceForTwo: 550,
      discount: '15% OFF Healthy Bowls',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80',
      isVeg: true,
      tag: 'Organic farm-fresh produce'
    }
  ];

  const cuisines = ['All', 'Biryani', 'Pizza', 'Burgers', 'North Indian', 'Chinese', 'Healthy'];

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      // Search match
      const matchesSearch =
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));

      // Cuisine match
      const matchesCuisine =
        selectedCuisine === 'All' ||
        r.cuisine.some((c) => c.toLowerCase().includes(selectedCuisine.toLowerCase()));

      // Veg filter
      const matchesVeg = !vegOnly || r.isVeg;

      return matchesSearch && matchesCuisine && matchesVeg;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'deliveryTime') return a.deliveryTime - b.deliveryTime;
      if (sortBy === 'priceAsc') return a.priceForTwo - b.priceForTwo;
      if (sortBy === 'priceDesc') return b.priceForTwo - a.priceForTwo;
      return 0;
    });
  }, [searchQuery, selectedCuisine, sortBy, vegOnly]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Explore Restaurants</h1>
          <p className="text-xs text-slate-500 mt-1">
            Discover top-rated food spots near you ({filteredRestaurants.length} restaurants found)
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by restaurant or cuisine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-brand-500 transition shadow-sm"
          />
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Cuisine Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {cuisines.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCuisine(c)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedCuisine === c
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {c}
            </button>
          ))}

          {/* Veg Only Toggle */}
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              vegOnly
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Pure Veg</span>
          </button>
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-500">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-brand-500 shadow-sm"
          >
            <option value="rating">Rating (High to Low)</option>
            <option value="deliveryTime">Delivery Time (Fastest First)</option>
            <option value="priceAsc">Cost: Low to High</option>
            <option value="priceDesc">Cost: High to Low</option>
          </select>
        </div>
      </div>

      {/* Restaurant Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 p-8">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No restaurants match your filters</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search query, selecting 'All' cuisines, or unchecking the vegetarian filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCuisine('All');
              setVegOnly(false);
            }}
            className="mt-4 px-4 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold hover:bg-brand-600 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((res) => (
            <Link
              key={res._id}
              to={`/restaurants/${res._id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-200 shadow-sm hover:shadow-card transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={res.image}
                  alt={res.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

                {res.discount && (
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-brand-500 text-white text-xs font-black uppercase tracking-wider shadow-md">
                    {res.discount}
                  </div>
                )}
                {res.isVeg && (
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-emerald-600 text-[10px] font-bold text-white uppercase tracking-wider">
                    Pure Veg
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-base text-slate-900 truncate group-hover:text-brand-600 transition">
                      {res.name}
                    </h3>
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 font-black text-xs rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                      <span>{res.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-1">
                    {res.cuisine.join(', ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Clock className="w-4 h-4 text-brand-500" />
                    <span>{res.deliveryTime} mins</span>
                  </div>
                  <span>₹{res.priceForTwo} for two</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
