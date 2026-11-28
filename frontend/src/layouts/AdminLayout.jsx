import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  ShoppingBag,
  Users,
  Tag,
  BarChart3,
  Activity,
  ArrowLeft,
  LogOut,
  Flame,
  Shield,
  Menu,
  X,
  Bell
} from 'lucide-react';

export const AdminLayout = () => {
  const { user, logout, isAdmin, loginWithPersona } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Restaurants', path: '/admin/restaurants', icon: Store },
    { label: 'Food Items', path: '/admin/foods', icon: UtensilsCrossed },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingBag, badge: 'Live' },
    { label: 'Customers', path: '/admin/users', icon: Users },
    { label: 'Coupons & Offers', path: '/admin/coupons', icon: Tag },
    { label: 'Business Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'DevOps & Metrics', path: '/admin/system', icon: Activity },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white">
            <Flame className="w-5 h-5 fill-white" />
          </div>
          <span className="font-extrabold text-white text-lg">QuickBite Admin</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 left-0 z-40 w-64 bg-slate-950 border-r border-slate-800 flex flex-col transition-transform duration-200 ease-in-out md:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
              <Flame className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="text-xl font-black text-white">
                Quick<span className="text-brand-500">Bite</span>
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-purple-400 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Admin Ops
              </div>
            </div>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation items */}
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-emerald-500 text-white animate-pulse">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Switch to Customer View</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-900">
        {/* Top bar */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/50 backdrop-blur px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-300">
              QuickBite Cluster Environment: <span className="text-white font-bold">Local-Dev</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            {user?.role !== 'admin' ? (
              <button
                onClick={() => loginWithPersona('admin')}
                className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black transition flex items-center gap-1.5 shadow-md shadow-purple-500/25 cursor-pointer"
                title="Switch active session to QuickBite Lead Admin"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Switch to Lead Admin</span>
              </button>
            ) : (
              <span className="px-2.5 py-1 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30 text-[11px] font-black flex items-center gap-1">
                <Shield className="w-3 h-3" /> Lead SRE Session
              </span>
            )}

            <div className="flex items-center gap-2 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-700/60">
              <div className="w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center text-[11px] font-bold">
                {user?.avatar || (user?.name ? user.name.charAt(0).toUpperCase() : 'A')}
              </div>
              <span className="text-xs font-semibold text-white truncate max-w-[120px]">
                {user?.name || 'Admin User'}
              </span>
            </div>
          </div>
        </header>

        {/* Outlet for Admin Pages */}
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
