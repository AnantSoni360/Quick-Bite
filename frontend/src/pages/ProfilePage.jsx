import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Shield, LogOut, Check, ShoppingBag, Sparkles, RefreshCw } from 'lucide-react';

export const ProfilePage = () => {
  const { user, logout, isAdmin, loginWithPersona, activePersonaKey, USER_PERSONAS } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || 'Anurag Pandey',
    email: user?.email || 'anurag@quickbite.io',
    phone: user?.phone || '+91 98765 43210',
    address: user?.address || 'Flat 402, Tower B, Palm Grove Heights, Sector 65, Gurugram (122018)',
    dietary: user?.dietary || 'Non-Vegetarian',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || (user.email === 'priya@quickbite.io' ? USER_PERSONAS.userB.address : USER_PERSONAS.userA.address),
        dietary: user.dietary || (user.email === 'priya@quickbite.io' ? '100% Pure Veg' : 'Non-Vegetarian'),
      });
    }
  }, [user]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Customer Profile</h1>
          <p className="text-xs text-slate-500 mt-1">Manage personal contact, default address and account preferences</p>
        </div>

        {/* Quick Persona Switcher */}
        <div className="flex items-center gap-2 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-xs">
          <span className="text-[10px] font-black text-slate-400 uppercase px-2">Account:</span>
          <button
            type="button"
            onClick={() => loginWithPersona('userA')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition ${
              user?.email !== 'priya@quickbite.io' && !isAdmin
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            👨‍💼 User A
          </button>
          <button
            type="button"
            onClick={() => loginWithPersona('userB')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition ${
              user?.email === 'priya@quickbite.io'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            👩‍💻 User B
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Badge card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-600 to-amber-500 text-white text-2xl font-black flex items-center justify-center mx-auto shadow-lg shadow-brand-500/25">
            {formData.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-lg font-black text-slate-900">{formData.name}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{formData.email}</p>
            {isAdmin && (
              <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-extrabold">
                <Shield className="w-3 h-3" /> System Admin
              </span>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-center">
            <div className="p-3 bg-cream-50 rounded-2xl">
              <span className="block text-lg font-black text-slate-800">14</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Orders</span>
            </div>
            <div className="p-3 bg-cream-50 rounded-2xl">
              <span className="block text-lg font-black text-slate-800">Biryani</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Top Cuisine</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Edit Form */}
        <div className="md:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft">
          <h3 className="font-extrabold text-sm text-slate-900 pb-4 border-b border-slate-100 mb-6">
            Personal Details
          </h3>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl font-medium text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Default Delivery Address</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <textarea
                  rows="3"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="submit"
                className="px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition shadow-md shadow-brand-500/25 flex items-center gap-1.5"
              >
                <span>Save Changes</span>
              </button>

              {savedSuccess && (
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Profile Updated
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
