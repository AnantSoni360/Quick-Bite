import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { restaurantService } from '../services/api';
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
  Check
} from 'lucide-react';

export const RestaurantDetailPage = () => {
  const { id } = useParams();
  const { items, addToCart, updateQuantity } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchFood, setSearchFood] = useState('');
  const [restaurant, setRestaurant] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchDetail = async () => {
      try {
        const res = await restaurantService.getById(id);
        if (isMounted && res.data && res.data.restaurant) {
          setRestaurant(res.data.restaurant);
          if (res.data.foods && res.data.foods.length > 0) {
            setFoodItems(res.data.foods);
          } else {
            setFoodItems(defaultFoodItems);
          }
          setLoading(false);
          return;
        }
      } catch (err) {
        // Fallback to default
      }
      if (isMounted) {
        setRestaurant(defaultRestaurant);
        setFoodItems(defaultFoodItems);
        setLoading(false);
      }
    };
    fetchDetail();
    return () => { isMounted = false; };
  }, [id]);

  // Sample seeded restaurant detail fallback
  const defaultRestaurant = {
    _id: id || 'rest_1',
    name: 'Spice Symphony Kitchen',
    cuisine: ['Biryani', 'Mughlai', 'North Indian', 'Tandoor'],
    address: 'Plot 42, Food Street, Sector 48, Gurugram',
    rating: 4.8,
    ratingCount: '1.2k+ reviews',
    deliveryTime: '25-30 mins',
    priceForTwo: '₹450 for two',
    discount: '50% OFF up to ₹100 | Use WELCOME50',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1000&auto=format&fit=crop&q=80',
  };

  const categories = ['All', 'Bestsellers', 'Biryani Specials', 'Tandoori Starters', 'Curries & Breads', 'Beverages'];

  const defaultFoodItems = [
    {
      _id: 'food_1',
      name: 'Special Dum Hyderabadi Mutton Biryani',
      category: 'Biryani Specials',
      price: 380,
      rating: 4.9,
      reviewsCount: 320,
      isVeg: false,
      isBestseller: true,
      description: 'Slow-cooked fragrant basmati rice with tender marinated mutton chunks, saffron, fried onions, and authentic Hyderabadi spices.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'food_2',
      name: 'Royal Chicken Tikka Biryani',
      category: 'Biryani Specials',
      price: 330,
      rating: 4.8,
      reviewsCount: 450,
      isVeg: false,
      isBestseller: true,
      description: 'Juicy chargrilled chicken tikka pieces layered with spicy dum rice and served with raita and mirchi ka salan.',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'food_3',
      name: 'Paneer Tikka Afghani Kebab',
      category: 'Tandoori Starters',
      price: 270,
      rating: 4.7,
      reviewsCount: 180,
      isVeg: true,
      isBestseller: false,
      description: 'Creamy marinated cottage cheese cubes roasted to smoky perfection in traditional clay oven with mint chutney.',
      image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'food_4',
      name: 'Murgh Malai Reshmi Kebab',
      category: 'Tandoori Starters',
      price: 310,
      rating: 4.9,
      reviewsCount: 290,
      isVeg: false,
      isBestseller: true,
      description: 'Boneless chicken breast pieces marinated with rich cashew paste, cheese, cardamom, and fresh cream.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'food_5',
      name: 'Dal Makhani Bukhara Style',
      category: 'Curries & Breads',
      price: 240,
      rating: 4.9,
      reviewsCount: 510,
      isVeg: true,
      isBestseller: true,
      description: 'Black lentils slow cooked overnight on charcoal embers with fresh cream, butter, and mild aromatic spices.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'food_6',
      name: 'Garlic Butter Naan (2 Pcs)',
      category: 'Curries & Breads',
      price: 90,
      rating: 4.8,
      reviewsCount: 600,
      isVeg: true,
      isBestseller: false,
      description: 'Clay-oven baked leavened bread brushed with melted butter and fresh minced garlic.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&auto=format&fit=crop&q=80'
    },
    {
      _id: 'food_7',
      name: 'Kesar Mango Lassi (400ml)',
      category: 'Beverages',
      price: 110,
      rating: 4.9,
      reviewsCount: 220,
      isVeg: true,
      isBestseller: true,
      description: 'Thick churned sweet yogurt blended with Alphonso mango pulp and garnished with crushed pistachios.',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&auto=format&fit=crop&q=80'
    }
  ];

  const filteredFoods = foodItems.filter((f) => {
    const matchesCat =
      selectedCategory === 'All' ||
      (selectedCategory === 'Bestsellers' && f.isBestseller) ||
      f.category === selectedCategory;
    const matchesSearch =
      f.name.toLowerCase().includes(searchFood.toLowerCase()) ||
      f.description.toLowerCase().includes(searchFood.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs font-bold text-slate-500">Loading QuickBite Restaurant Menu...</p>
      </div>
    );
  }

  const getItemQuantity = (foodId) => {
    const item = items.find((i) => i.foodId === foodId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back button */}
      <Link
        to="/restaurants"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Restaurants</span>
      </Link>

      {/* Restaurant Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{restaurant.name}</h1>
            <p className="text-xs text-slate-500 font-medium">{restaurant.cuisine.join(' • ')}</p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{restaurant.address}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100 text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-700 font-black text-lg">
                <Star className="w-5 h-5 fill-emerald-600 text-emerald-600" />
                <span>{restaurant.rating}</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                {restaurant.ratingCount}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-brand-50 border border-brand-100 text-center">
              <div className="flex items-center justify-center gap-1 text-brand-700 font-black text-lg">
                <Clock className="w-5 h-5 text-brand-600" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <span className="text-[10px] text-brand-600 font-bold block mt-0.5">
                Delivery Duration
              </span>
            </div>
          </div>
        </div>

        {/* Coupon Strip */}
        <div className="mt-4 pt-2 flex items-center gap-2 text-xs font-bold text-brand-600 bg-brand-50/50 p-3 rounded-2xl border border-brand-100">
          <Tag className="w-4 h-4" />
          <span>{restaurant.discount}</span>
        </div>
      </div>

      {/* Food Search & Category Filter Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex-shrink-0 ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search dish */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search in this menu..."
            value={searchFood}
            onChange={(e) => setSearchFood(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-brand-500 shadow-sm"
          />
        </div>
      </div>

      {/* Menu Dishes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      dish.isVeg ? 'border-emerald-500' : 'border-red-500'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dish.isVeg ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                    />
                  </span>
                  {dish.isBestseller && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-extrabold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Bestseller
                    </span>
                  )}
                </div>

                <h3 className="font-extrabold text-slate-900 text-sm leading-snug">{dish.name}</h3>
                <div className="font-black text-slate-900 text-sm">₹{dish.price}</div>

                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                  <span>{dish.rating} ({dish.reviewsCount})</span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
              </div>

              {/* Right Image & Add Button */}
              <div className="w-32 flex flex-col items-center flex-shrink-0">
                <div className="w-32 h-28 rounded-2xl overflow-hidden mb-[-16px] relative shadow-sm">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {qty > 0 ? (
                  <div className="relative z-10 flex items-center bg-white border border-brand-500 rounded-xl shadow-md p-0.5">
                    <button
                      onClick={() => updateQuantity(dish._id, -1)}
                      className="w-7 h-7 flex items-center justify-center text-brand-600 hover:bg-brand-50 rounded"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center text-xs font-black text-brand-600">{qty}</span>
                    <button
                      onClick={() => updateQuantity(dish._id, 1)}
                      className="w-7 h-7 flex items-center justify-center text-brand-600 hover:bg-brand-50 rounded"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      addToCart(dish, {
                        _id: restaurant._id,
                        name: restaurant.name
                      })
                    }
                    className="relative z-10 px-5 py-2 bg-white text-brand-600 border border-brand-500 hover:bg-brand-500 hover:text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-md transition"
                  >
                    ADD +
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
