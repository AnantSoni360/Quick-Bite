import React, { useState } from 'react';
import {
  Store,
  Plus,
  Trash2,
  Edit2,
  Search,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  MapPin
} from 'lucide-react';

export const AdminRestaurants = () => {
  const [restaurants, setRestaurants] = useState([
    {
      id: 'rest_1',
      name: 'Spice Symphony Kitchen',
      cuisine: 'Biryani, Mughlai, North Indian',
      rating: 4.8,
      deliveryTime: '25-30 mins',
      priceForTwo: '₹450',
      status: 'Active',
      address: 'Sector 48, Gurugram'
    },
    {
      id: 'rest_2',
      name: 'Artisan Woodfire Pizzeria',
      cuisine: 'Italian, Pizza, Pasta',
      rating: 4.7,
      deliveryTime: '20-25 mins',
      priceForTwo: '₹600',
      status: 'Active',
      address: 'Hauz Khas, New Delhi'
    },
    {
      id: 'rest_3',
      name: 'The Burger Foundry',
      cuisine: 'American, Burgers, Shakes',
      rating: 4.6,
      deliveryTime: '15-20 mins',
      priceForTwo: '₹350',
      status: 'Active',
      address: 'Indiranagar, Bengaluru'
    },
    {
      id: 'rest_4',
      name: 'Royal Punjabi Dhaba',
      cuisine: 'North Indian, Tandoor',
      rating: 4.9,
      deliveryTime: '30-35 mins',
      priceForTwo: '₹500',
      status: 'Active',
      address: 'Sector 62, Noida'
    },
  ]);

  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newRest, setNewRest] = useState({
    name: '',
    cuisine: '',
    deliveryTime: '25 mins',
    priceForTwo: '₹400',
    address: '',
    status: 'Active'
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newRest.name) return;
    const item = {
      ...newRest,
      id: 'rest_' + (restaurants.length + 1),
      rating: 4.5,
    };
    setRestaurants([item, ...restaurants]);
    setShowModal(false);
    setNewRest({ name: '', cuisine: '', deliveryTime: '25 mins', priceForTwo: '₹400', address: '', status: 'Active' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to remove this restaurant partner?')) {
      setRestaurants(restaurants.filter((r) => r.id !== id));
    }
  };

  const filtered = restaurants.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Restaurant Management</h1>
          <p className="text-xs text-slate-400 mt-1">Manage partner restaurants, availability status, and menus</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-brand-500/20 flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add Restaurant</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Filter restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500"
        />
      </div>

      {/* Table */}
      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3 rounded-l-xl">Restaurant</th>
              <th className="p-3">Cuisine</th>
              <th className="p-3">Rating</th>
              <th className="p-3">Delivery</th>
              <th className="p-3">Price</th>
              <th className="p-3">Status</th>
              <th className="p-3 rounded-r-xl text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-slate-900/40 transition">
                <td className="p-3">
                  <div className="font-extrabold text-white text-sm">{r.name}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{r.address}</span>
                  </div>
                </td>
                <td className="p-3 text-slate-300">{r.cuisine}</td>
                <td className="p-3">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-bold text-[11px]">
                    <Star className="w-3 h-3 fill-emerald-400" /> {r.rating}
                  </span>
                </td>
                <td className="p-3 text-slate-400">{r.deliveryTime}</td>
                <td className="p-3 font-semibold text-white">{r.priceForTwo}</td>
                <td className="p-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {r.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => handleDelete(r.id)}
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

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-black text-white mb-4">Add New Partner Restaurant</h3>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Restaurant Name</label>
                <input
                  type="text"
                  required
                  value={newRest.name}
                  onChange={(e) => setNewRest({ ...newRest, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Cuisines (comma-separated)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. North Indian, Tandoori, Biryani"
                  value={newRest.cuisine}
                  onChange={(e) => setNewRest({ ...newRest, cuisine: e.target.value })}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-bold mb-1">Address / Locality</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sector 29, Gurugram"
                  value={newRest.address}
                  onChange={(e) => setNewRest({ ...newRest, address: e.target.value })}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Avg Delivery Time</label>
                  <input
                    type="text"
                    value={newRest.deliveryTime}
                    onChange={(e) => setNewRest({ ...newRest, deliveryTime: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Price for Two</label>
                  <input
                    type="text"
                    value={newRest.priceForTwo}
                    onChange={(e) => setNewRest({ ...newRest, priceForTwo: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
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
                  Save Restaurant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
