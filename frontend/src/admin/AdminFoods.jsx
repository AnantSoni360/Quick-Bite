import React, { useState } from 'react';
import { UtensilsCrossed, Plus, Trash2, Search, Sparkles } from 'lucide-react';

export const AdminFoods = () => {
  const [foods, setFoods] = useState([
    {
      id: 'food_1',
      name: 'Special Dum Hyderabadi Mutton Biryani',
      restaurant: 'Spice Symphony Kitchen',
      category: 'Biryani',
      price: 380,
      isVeg: false,
      available: true,
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200'
    },
    {
      id: 'food_2',
      name: 'Truffle Burrata Margherita',
      restaurant: 'Artisan Woodfire Pizzeria',
      category: 'Pizza',
      price: 490,
      isVeg: true,
      available: true,
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=200'
    },
    {
      id: 'food_3',
      name: 'Double Smash Bacon Cheeseburger',
      restaurant: 'The Burger Foundry',
      category: 'Burgers',
      price: 320,
      isVeg: false,
      available: true,
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=200'
    },
    {
      id: 'food_4',
      name: 'Dal Makhani Bukhara Style',
      restaurant: 'Royal Punjabi Dhaba',
      category: 'Curries',
      price: 240,
      isVeg: true,
      available: true,
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200'
    },
  ]);

  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newFood, setNewFood] = useState({
    name: '',
    restaurant: 'Spice Symphony Kitchen',
    category: 'Biryani',
    price: '',
    isVeg: true,
    description: '',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
  });

  const handleToggle = (id) => {
    setFoods(foods.map((f) => (f.id === id ? { ...f, available: !f.available } : f)));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this food menu item?')) {
      setFoods(foods.filter((f) => f.id !== id));
    }
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newFood.name || !newFood.price) return;
    setFoods([
      {
        ...newFood,
        id: 'food_' + (foods.length + 1),
        price: Number(newFood.price),
        available: true
      },
      ...foods
    ]);
    setShowModal(false);
    setNewFood({
      name: '',
      restaurant: 'Spice Symphony Kitchen',
      category: 'Biryani',
      price: '',
      isVeg: true,
      description: '',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'
    });
  };

  const filtered = foods.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.restaurant.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Food Menu Catalog</h1>
          <p className="text-xs text-slate-400 mt-1">Manage culinary dishes, pricing, dietary flags, and stock availability</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-brand-500/20 flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add Food Item</span>
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Filter dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500"
        />
      </div>

      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3 rounded-l-xl">Dish</th>
              <th className="p-3">Restaurant</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Type</th>
              <th className="p-3">In Stock</th>
              <th className="p-3 rounded-r-xl text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.map((f) => (
              <tr key={f.id} className="hover:bg-slate-900/40 transition">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <img src={f.image} alt={f.name} className="w-10 h-10 rounded-xl object-cover" />
                    <span className="font-extrabold text-white">{f.name}</span>
                  </div>
                </td>
                <td className="p-3 text-slate-400">{f.restaurant}</td>
                <td className="p-3 text-slate-300">{f.category}</td>
                <td className="p-3 font-bold text-white">₹{f.price}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                      f.isVeg
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}
                  >
                    {f.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                </td>
                <td className="p-3">
                  <button
                    onClick={() => handleToggle(f.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition ${
                      f.available
                        ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                        : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    }`}
                  >
                    {f.available ? 'Available' : 'Out of Stock'}
                  </button>
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => handleDelete(f.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-black text-white mb-4">Add Menu Item</h3>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Dish Name</label>
                <input
                  type="text"
                  required
                  value={newFood.name}
                  onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={newFood.category}
                    onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newFood.price}
                    onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Image URL</label>
                <input
                  type="text"
                  value={newFood.image}
                  onChange={(e) => setNewFood({ ...newFood, image: e.target.value })}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isVegCheck"
                  checked={newFood.isVeg}
                  onChange={(e) => setNewFood({ ...newFood, isVeg: e.target.checked })}
                  className="w-4 h-4 rounded text-brand-500"
                />
                <label htmlFor="isVegCheck" className="text-slate-300 font-semibold cursor-pointer">
                  Vegetarian Dish
                </label>
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-bold"
                >
                  Save Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
