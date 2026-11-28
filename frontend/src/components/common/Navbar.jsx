import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { CapArchitectureModal } from './CapArchitectureModal';
import {
  MapPin,
  Search,
  ShoppingBag,
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Shield,
  Clock,
  Sparkles,
  Flame,
  LayoutDashboard,
  Network
} from 'lucide-react';

export const Navbar = ({ onOpenAuthModal, offersEnabled = true }) => {
  const { user, logout, isAdmin, loginWithPersona } = useAuth();
  const { totalItemCount, setIsCartOpen } = useCart();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCapModalOpen, setIsCapModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Gurugram, Sector 48');
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const locations = [
    'Gurugram, Sector 48',
    'South Delhi, Hauz Khas',
    'Noida, Sector 62',
    'Bengaluru, Indiranagar',
    'Mumbai, Bandra West',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { label: 'Explore', path: '/' },
    { label: 'Restaurants', path: '/restaurants' },
    ...(offersEnabled ? [{ label: 'Offers', path: '/offers', badge: '50% OFF' }] : []),
    ...(user ? [{ label: 'My Orders', path: '/orders' }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 glass-nav transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo & Location */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/30 group-hover:scale-105 transition duration-200">
                <Flame className="w-6 h-6 fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-brand-500 transition">
                  Quick<span className="text-brand-500">Bite</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
                  Cloud-Native Eats
                </span>
              </div>
            </Link>

            {/* Location selector */}
            <div className="hidden lg:flex items-center relative">
              <div className="h-6 w-px bg-slate-200 mr-4" />
              <button
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-brand-600 transition p-1.5 rounded-lg hover:bg-slate-100/60"
              >
                <MapPin className="w-4 h-4 text-brand-500" />
                <span className="max-w-[140px] truncate">{selectedLocation}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute top-10 left-4 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Select Your City
                  </div>
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setIsLocationDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs hover:bg-brand-50 hover:text-brand-600 transition flex items-center gap-2 ${
                        selectedLocation === loc ? 'text-brand-600 font-bold bg-brand-50/50' : 'text-slate-600'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{loc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search bar */}
          <div className="hidden lg:flex flex-1 max-w-xs xl:max-w-sm">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Search food or restaurant..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs font-semibold rounded-full border border-transparent focus:border-brand-500 focus:outline-none transition shadow-inner"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            </form>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 whitespace-nowrap flex-shrink-0">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 relative ${
                    isActive
                      ? 'text-brand-600 bg-brand-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-gradient-to-r from-red-500 to-brand-500 text-white rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* CAP Theorem AP Architecture Status Pill */}
            <button
              onClick={() => setIsCapModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] sm:text-xs font-black transition group shadow-xs flex-shrink-0 cursor-pointer"
              title="Click to view CAP Theorem AP Architecture details"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>CAP: AP Mode</span>
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-2xl bg-brand-50 hover:bg-brand-100 text-brand-600 transition flex items-center gap-2 group shadow-sm border border-brand-100"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition" />
              <span className="hidden sm:inline text-xs font-bold">Cart</span>
              {totalItemCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-500 text-white text-[11px] font-extrabold flex items-center justify-center animate-pulse shadow-md shadow-brand-500/50">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Auth Dropdown or Login Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-1.5 pl-2.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold">
                    {user.avatar || (user.name ? user.name.charAt(0).toUpperCase() : 'U')}
                  </div>
                  <span className="text-xs font-semibold text-slate-800 max-w-[90px] truncate hidden sm:inline">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-2xl border border-slate-100 py-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                      <span className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 font-extrabold text-[10px]">
                        {user.dietary || (isAdmin ? 'Admin Staff' : 'Customer Account')}
                      </span>
                    </div>

                    {/* Quick Account Switcher for Viva Demo */}
                    <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 my-1">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">
                        Quick Account Switch:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={() => {
                            loginWithPersona(user?.email === 'priya@quickbite.io' ? 'userA' : 'userB');
                            setIsUserMenuOpen(false);
                          }}
                          className="p-1.5 rounded-xl bg-white border border-slate-200 text-[11px] font-black text-slate-700 hover:text-brand-600 hover:border-brand-300 transition text-center shadow-xs"
                        >
                          {user?.email === 'priya@quickbite.io' ? '👨‍💼 User A (Anurag)' : '👩‍💻 User B (Priya)'}
                        </button>
                        <button
                          onClick={() => {
                            loginWithPersona('admin');
                            setIsUserMenuOpen(false);
                          }}
                          className="p-1.5 rounded-xl bg-white border border-slate-200 text-[11px] font-black text-purple-700 hover:border-purple-300 transition text-center shadow-xs"
                        >
                          🛡️ Lead Admin
                        </button>
                      </div>
                    </div>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-50 transition"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Admin Console</span>
                      </Link>
                    )}

                    <Link
                      to="/orders"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>Order History</span>
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>My Profile</span>
                    </Link>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-sm hover:shadow"
              >
                Sign In
              </button>
            )}

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search food & restaurants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-100 text-xs rounded-xl"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </form>
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-purple-700 hover:bg-purple-50"
                >
                  Admin Console
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CAP Theorem AP Architecture Modal */}
      <CapArchitectureModal isOpen={isCapModalOpen} onClose={() => setIsCapModalOpen(false)} />
    </header>
  );
};
