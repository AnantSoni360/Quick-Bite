import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { X, Mail, Lock, User, Sparkles, AlertCircle, ArrowRight, Shield, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const AuthModal = ({ isOpen, onClose }) => {
  const { login, loginWithPersona, activePersonaKey, USER_PERSONAS } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isRegister ? `${API_BASE}/auth/register` : `${API_BASE}/auth/login`;
      const res = await axios.post(endpoint, formData);
      if (res.data && res.data.token) {
        login(res.data.user, res.data.token);
        onClose();
      }
    } catch (err) {
      console.error('Auth error:', err);
      const msg = err.response?.data?.message || err.message || 'Authentication failed. Please verify credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPersona = async (key) => {
    setLoading(true);
    await loginWithPersona(key);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 z-10 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-[11px] font-extrabold tracking-wide uppercase inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Multi-User Isolation & Auth
          </span>
          <h3 className="text-2xl font-black text-slate-900 mt-2">
            {isRegister ? 'Create an Account' : 'Choose Account / Sign In'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Each user account has isolated order histories, unique delivery addresses, and distinct preferences in MongoDB.
          </p>
        </div>

        {/* 1-Click Multi-Persona Fast Switcher for Viva Demo */}
        <div className="mb-6 space-y-2">
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Quick Persona Switcher (Viva Evaluation)
          </label>

          <div className="grid grid-cols-1 gap-2.5">
            {/* User A */}
            <button
              type="button"
              onClick={() => handleSelectPersona('userA')}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between group ${
                activePersonaKey === 'userA'
                  ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                  : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{USER_PERSONAS.userA.avatar}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-slate-900">{USER_PERSONAS.userA.name}</span>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded">User A</span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">Sector 65, Gurugram • Non-Veg Biryani</span>
                </div>
              </div>
              {activePersonaKey === 'userA' && <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />}
            </button>

            {/* User B */}
            <button
              type="button"
              onClick={() => handleSelectPersona('userB')}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between group ${
                activePersonaKey === 'userB'
                  ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                  : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{USER_PERSONAS.userB.avatar}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-slate-900">{USER_PERSONAS.userB.name}</span>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded">User B</span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">DLF Cyber City, Sector 24 • Pure Veg & Bowls</span>
                </div>
              </div>
              {activePersonaKey === 'userB' && <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />}
            </button>

            {/* Admin */}
            <button
              type="button"
              onClick={() => handleSelectPersona('admin')}
              className={`p-3 rounded-2xl border text-left transition flex items-center justify-between group ${
                activePersonaKey === 'admin'
                  ? 'border-purple-500 bg-purple-50/40 ring-2 ring-purple-500/20'
                  : 'border-slate-200 hover:border-purple-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{USER_PERSONAS.admin.avatar}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-slate-900">{USER_PERSONAS.admin.name}</span>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.2 bg-purple-100 text-purple-800 rounded">Admin</span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">Lead SRE • Unit 4 Telemetry & Metrics</span>
                </div>
              </div>
              {activePersonaKey === 'admin' && <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0" />}
            </button>
          </div>
        </div>

        <div className="relative my-4 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <span className="relative bg-white px-3 text-[11px] font-bold text-slate-400 uppercase">
            Or Sign in with Email
          </span>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  required
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-500 focus:bg-white transition"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="anurag@quickbite.io"
                required
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-brand-500 focus:bg-white transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-brand-500 hover:bg-brand-600 text-white font-black text-xs rounded-xl shadow-lg shadow-brand-500/25 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : isRegister ? 'Create Account' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-xs text-brand-600 font-bold hover:underline"
          >
            {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
};
