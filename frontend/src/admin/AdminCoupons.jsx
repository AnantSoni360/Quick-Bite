import React, { useState } from 'react';
import { Tag, Plus, Trash2, CheckCircle2, Gift } from 'lucide-react';

export const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([
    { code: 'WELCOME50', type: 'percentage', value: 50, maxDiscount: 100, minOrder: 200, expiry: '2026-12-31', active: true },
    { code: 'QUICKBITE20', type: 'percentage', value: 20, maxDiscount: 150, minOrder: 150, expiry: '2026-10-31', active: true },
    { code: 'FREESHIP', type: 'fixed', value: 40, maxDiscount: 40, minOrder: 300, expiry: '2026-08-30', active: true },
    { code: 'DEVOPS100', type: 'fixed', value: 100, maxDiscount: 100, minOrder: 500, expiry: '2026-06-30', active: true },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    type: 'percentage',
    value: '',
    maxDiscount: '',
    minOrder: '',
    expiry: '2026-12-31'
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCoupon.code || !newCoupon.value) return;
    setCoupons([
      {
        ...newCoupon,
        code: newCoupon.code.toUpperCase(),
        value: Number(newCoupon.value),
        maxDiscount: Number(newCoupon.maxDiscount || 0),
        minOrder: Number(newCoupon.minOrder || 0),
        active: true
      },
      ...coupons
    ]);
    setShowModal(false);
    setNewCoupon({ code: '', type: 'percentage', value: '', maxDiscount: '', minOrder: '', expiry: '2026-12-31' });
  };

  const handleDelete = (code) => {
    setCoupons(coupons.filter((c) => c.code !== code));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Promotions & Coupons</h1>
          <p className="text-xs text-slate-400 mt-1">Configure discount rules, threshold restrictions, and promotional campaigns</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition shadow-lg shadow-brand-500/20 flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon</span>
        </button>
      </div>

      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3 rounded-l-xl">Coupon Code</th>
              <th className="p-3">Discount Type</th>
              <th className="p-3">Discount Value</th>
              <th className="p-3">Min Order</th>
              <th className="p-3">Max Cap</th>
              <th className="p-3">Expiry</th>
              <th className="p-3">Status</th>
              <th className="p-3 rounded-r-xl text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {coupons.map((c) => (
              <tr key={c.code} className="hover:bg-slate-900/40 transition">
                <td className="p-3 font-mono font-black text-brand-400 text-sm">{c.code}</td>
                <td className="p-3 uppercase text-slate-400 font-semibold">{c.type}</td>
                <td className="p-3 font-bold text-white">
                  {c.type === 'percentage' ? `${c.value}%` : `₹${c.value}`}
                </td>
                <td className="p-3 text-slate-300">₹{c.minOrder}</td>
                <td className="p-3 text-slate-300">{c.maxDiscount ? `₹${c.maxDiscount}` : 'None'}</td>
                <td className="p-3 text-slate-500">{c.expiry}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Active
                  </span>
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => handleDelete(c.code)}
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
            <h3 className="text-lg font-black text-white mb-4">Create New Promo Coupon</h3>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-bold mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. FLASH50"
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono focus:outline-none focus:border-brand-500 uppercase"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Type</label>
                  <select
                    value={newCoupon.type}
                    onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Discount Value</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 50"
                    value={newCoupon.value}
                    onChange={(e) => setNewCoupon({ ...newCoupon, value: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Min Order Amount (₹)</label>
                  <input
                    type="number"
                    value={newCoupon.minOrder}
                    onChange={(e) => setNewCoupon({ ...newCoupon, minOrder: e.target.value })}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Max Cap Discount (₹)</label>
                  <input
                    type="number"
                    value={newCoupon.maxDiscount}
                    onChange={(e) => setNewCoupon({ ...newCoupon, maxDiscount: e.target.value })}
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
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
