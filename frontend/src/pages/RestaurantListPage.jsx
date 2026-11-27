import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { restaurantService } from '../services/api';
import { RESTAURANTS, CATEGORIES } from '../data/mockData';
import {
  Search,
  Filter,
  Star,
  Clock,
  ArrowUpDown,
  Sparkles,
  ChevronDown,
  MapPin,
  SlidersHorizontal,
  X
} from 'lucide-react';

export const RestaurantListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCuisine, setSelectedCuisine] = useState(initialCategory || 'All');
  const [sortBy, setSortBy] = useState('rating');
  const [activeFilterChip, setActiveFilterChip] = useState('all');
  const [restaurants, setRestaurants] = useState(RESTAURANTS);
  const [loading, setLoading] = useState(true);

  // Sync state if URL search params change
  useEffect(() => {
    if (initialSearch) setSearchQuery(initialSearch);
    if (initialCategory) setSelectedCuisine(initialCategory);
  }, [initialSearch, initialCategory]);

  // Fetch live restaurants from API with mockData fallback
  useEffect(() => {
    let isMounted = true;
    const fetchRestaurants = async () => {
      try {
        const res = await restaurantService.getAll();
        if (isMounted && res.data && res.data.restaurants && res.data.restaurants.length > 0) {
          // Merge API restaurants with mock details if needed
          setRestaurants(res.data.restaurants);
          setLoading(false);
          return;
        }
      } catch (err) {
        // Fallback to rich mock catalog
      }
      if (isMounted) {
        setRestaurants(RESTAURANTS);
        setLoading(false);
      }
    };
    fetchRestaurants();
    return () => {
      isMounted = false;
    };
  }, []);

  const filterChips = [
    { id: 'all', label: 'All Places' },
    { id: 'rating', label: 'Ratings 4.5+ ★' },
    { id: 'fast', label: 'Fast Delivery (< 25 min)' },
    { id: 'veg', label: 'Pure Veg' },
    { id: 'offers', label: 'Great Offers' },
    { id: 'budget', label: 'Under ₹450 for two' },
  ];

  const cuisinesList = [
    'All',
    'Biryani',
    'Pizzas',
    'Burgers',
    'North Indian',
    'Chinese',
    'Italian',
    'Healthy Bowls',
  ];

  // Filtering and sorting pipeline
  const filteredRestaurants = useMemo(() => {
    return restaurants
      .filter((res) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = res.name.toLowerCase().includes(q);
          const matchesCuisine = res.cuisine.some((c) => c.toLowerCase().includes(q));
          const matchesCity = res.city?.toLowerCase().includes(q);
          if (!matchesName && !matchesCuisine && !matchesCity) return false;
        }

        // Cuisine filter
        if (selectedCuisine !== 'All') {
          const catLower = selectedCuisine.toLowerCase();
          const matchesCuisine = res.cuisine.some((c) => c.toLowerCase().includes(catLower));
          if (!matchesCuisine) return false;
        }

        // Filter chips
        if (activeFilterChip === 'rating' && res.rating < 4.7) return false;
        if (activeFilterChip === 'fast' && res.deliveryTime > 22) return false;
        if (activeFilterChip === 'veg' && !res.isVeg) return false;
        if (activeFilterChip === 'offers' && !res.discount) return false;
        if (activeFilterChip === 'budget' && res.priceForTwo > 450) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'deliveryTime') return a.deliveryTime - b.deliveryTime;
        if (sortBy === 'costLow') return a.priceForTwo - b.priceForTwo;
        if (sortBy === 'costHigh') return b.priceForTwo - a.priceForTwo;
        return 0;
      });
  }, [restaurants, searchQuery, selectedCuisine, activeFilterChip, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCuisine('All');
    setActiveFilterChip('all');
    setSortBy('rating');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200/60">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Discover Restaurants</h1>
          <p className="text-xs text-slate-500 mt-1">
            Order online from top-rated dining spots and cloud kitchens near you
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search restaurant or cuisine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-brand-500 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter and Sorting Controls */}
      <div className="space-y-4">
        {/* Quick Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filterChips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => setActiveFilterChip(chip.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex-shrink-0 ${
                activeFilterChip === chip.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Cuisine Pills & Sort By Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-3xl">
            {cuisinesList.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCuisine(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex-shrink-0 ${
                  selectedCuisine === c
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-1.5 px-3 rounded-xl focus:outline-none focus:border-brand-500 shadow-sm cursor-pointer"
            >
              <option value="rating">Rating: High to Low</option>
              <option value="deliveryTime">Delivery: Fastest First</option>
              <option value="costLow">Cost: Low to High</option>
              <option value="costHigh">Cost: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count & Active Filters Indicator */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-bold">
          Showing <strong className="text-slate-900 font-black">{filteredRestaurants.length}</strong> restaurants
        </span>
        {(searchQuery || selectedCuisine !== 'All' || activeFilterChip !== 'all') && (
          <button
            onClick={clearAllFilters}
            className="text-brand-600 font-bold hover:underline flex items-center gap-1"
          >
            <span>Clear all filters</span>
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Restaurant Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="w-16 h-16 bg-cream-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-800">No restaurants match your search</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query, clearing filters, or browsing other popular cuisines.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-6 py-2.5 bg-brand-500 text-white rounded-xl text-xs font-black hover:bg-brand-600 transition shadow-md shadow-brand-500/20"
          >
            Show All Restaurants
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
                  <p className="text-xs text-slate-500 truncate mt-0.5 font-medium">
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
                    {res.distance && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-500">{res.distance}</span>
                      </>
                    )}
                  </div>
                  <span className="text-slate-900 font-black">₹{res.priceForTwo} for two</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
