import React, { useState } from 'react';
import { Tag, Copy, Check, Sparkles, Gift, Percent } from 'lucide-react';

export const OffersPage = () => {
  const [copiedCode, setCopiedCode] = useState('');

  const coupons = [
    {
      code: 'WELCOME50',
      discountType: 'percentage',
      discountValue: 50,
      maxDiscount: 100,
      minOrderAmount: 200,
      description: 'Get 50% discount on your first 3 food orders.',
      expiry: 'Valid till 31 Dec 2026',
      badge: 'POPULAR'
    },
    {
      code: 'QUICKBITE20',
      discountType: 'percentage',
      discountValue: 20,
      maxDiscount: 150,
      minOrderAmount: 150,
      description: 'Flat 20% off on all Biryani and Woodfire Pizza orders.',
      expiry: 'Valid on orders above ₹150',
      badge: 'HOT DEAL'
    },
    {
      code: 'FREESHIP',
      discountType: 'fixed',
      discountValue: 40,
      maxDiscount: 40,
      minOrderAmount: 300,
      description: 'Zero delivery fee on all weekend gourmet dinners.',
      expiry: 'Friday - Sunday Special',
      badge: 'FREE DELIVERY'
    },
    {
      code: 'DEVOPS100',
      discountType: 'fixed',
      discountValue: 100,
      maxDiscount: 100,
      minOrderAmount: 500,
      description: 'Special ₹100 discount coupon celebrating our DevOps pipeline launch!',
      expiry: 'Special Capstone Edition',
      badge: 'SPECIAL'
    }
  ];

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-600 to-amber-500 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-card">
        <div className="relative z-10 max-w-xl space-y-3">
          <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 backdrop-blur-sm">
            <Gift className="w-3.5 h-3.5" /> QuickBite Promo Hub
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Savory Savings & Exclusive Promo Codes
          </h1>
          <p className="text-xs sm:text-sm text-brand-50 leading-relaxed font-medium">
            Save more on every bite! Copy coupon codes below and apply them directly in your cart or checkout.
          </p>
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {coupons.map((c) => (
          <div
            key={c.code}
            className="bg-white rounded-3xl p-6 border border-slate-100 hover:border-brand-200 transition shadow-sm hover:shadow-card flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="px-2.5 py-1 rounded-lg bg-brand-50 text-brand-600 text-[10px] font-black uppercase tracking-wider">
                  {c.badge}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">{c.expiry}</span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-black text-slate-900">{c.code}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{c.description}</p>
                <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                  <span>Min order: ₹{c.minOrderAmount}</span>
                  <span>•</span>
                  <span>Max discount: ₹{c.maxDiscount}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-brand-600">
                {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} FLAT OFF`}
              </span>

              <button
                onClick={() => handleCopy(c.code)}
                className="px-4 py-2 bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition"
              >
                {copiedCode === c.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
