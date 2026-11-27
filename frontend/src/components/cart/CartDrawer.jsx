import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShoppingBag,
  ShieldCheck,
  Heart,
  Bike,
  Sparkles,
  Check,
  MessageSquare,
  DoorClosed,
  PhoneOff,
  BellOff
} from 'lucide-react';
import { PROMO_COUPONS } from '../../data/mockData';

export const CartDrawer = () => {
  const {
    items,
    restaurant,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    platformFee,
    deliveryCharge,
    tax,
    discount,
    tip,
    setTip,
    deliveryInstructions,
    setDeliveryInstructions,
    grandTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const tipOptions = [
    { label: '₹20', value: 20 },
    { label: '₹30', value: 30 },
    { label: '₹50', value: 50 },
  ];

  const instructionOptions = [
    { label: 'Leave at door', icon: DoorClosed },
    { label: 'Avoid calling', icon: PhoneOff },
    { label: "Don't ring bell", icon: BellOff },
  ];

  const handleApplyCoupon = (e) => {
    if (e) e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    const found = PROMO_COUPONS.find((c) => c.code === code);
    if (found) {
      try {
        applyCoupon(found);
        setCouponCode('');
      } catch (err) {
        setCouponError(err.message);
      }
    } else {
      setCouponError('Invalid coupon code. Try WELCOME50, QUICKBITE20, or FREESHIP');
    }
  };

  const handleQuickApply = (coupon) => {
    setCouponError('');
    try {
      applyCoupon(coupon);
    } catch (err) {
      setCouponError(err.message);
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-cream-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-500 text-white flex items-center justify-center font-bold shadow-md shadow-brand-500/20">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">Your QuickBite Cart</h2>
                {restaurant && (
                  <p className="text-xs text-slate-500 truncate max-w-[220px]">
                    from <span className="font-bold text-brand-600">{restaurant.name}</span>
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Body */}
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center mb-4 text-brand-500">
                <ShoppingBag className="w-12 h-12 stroke-[1.5]" />
              </div>
              <h3 className="text-lg font-black text-slate-800 mb-1">Your cart is empty</h3>
              <p className="text-xs text-slate-500 mb-6 max-w-xs leading-relaxed">
                Explore authentic Biryanis, artisanal woodfire pizzas, juicy smash burgers, and fresh bowls!
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/restaurants');
                }}
                className="px-6 py-2.5 rounded-xl bg-brand-500 text-white text-xs font-bold hover:bg-brand-600 transition shadow-lg shadow-brand-500/25"
              >
                Browse Top Restaurants
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {/* Restaurant delivery banner */}
              {restaurant && (
                <div className="p-3 bg-cream-100 rounded-2xl border border-brand-100 flex items-center gap-2.5 text-xs text-slate-700">
                  <Bike className="w-4 h-4 text-brand-500 flex-shrink-0" />
                  <span className="font-medium">
                    Delivering in <strong className="text-slate-900">{restaurant.deliveryTime || 25} mins</strong> to your location
                  </span>
                </div>
              )}

              {/* Item List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.cartItemId || item.foodId}
                    className="p-3.5 rounded-2xl border border-slate-100 bg-white hover:border-brand-200 transition shadow-sm space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span
                          className={`w-3.5 h-3.5 mt-0.5 rounded border flex items-center justify-center bg-white flex-shrink-0 ${
                            item.isVeg ? 'border-emerald-600' : 'border-red-600'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                            }`}
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">{item.name}</h4>
                          <p className="text-xs text-brand-600 font-extrabold mt-0.5">₹{item.price}</p>
                          {item.instructions && (
                            <p className="text-[11px] text-slate-500 mt-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100 inline-block font-medium">
                              {item.instructions}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="flex items-center bg-brand-50 border border-brand-200 rounded-xl p-0.5">
                          <button
                            onClick={() => updateQuantity(item.cartItemId || item.foodId, -1)}
                            className="w-6 h-6 flex items-center justify-center rounded-lg text-brand-600 hover:bg-white transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-black text-brand-700">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId || item.foodId, 1)}
                            className="w-6 h-6 flex items-center justify-center rounded-lg text-brand-600 hover:bg-white transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.cartItemId || item.foodId)}
                          className="p-1.5 text-slate-300 hover:text-red-500 transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Instructions */}
              <div className="pt-2">
                <span className="text-[11px] font-bold text-slate-600 block mb-2 uppercase tracking-wider">
                  Delivery Instructions
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {instructionOptions.map(({ label, icon: Icon }) => {
                    const isSelected = deliveryInstructions === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setDeliveryInstructions(isSelected ? '' : label)}
                        className={`p-2 rounded-xl border text-center transition flex flex-col items-center gap-1 text-[11px] font-bold ${
                          isSelected
                            ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span className="truncate w-full">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Partner Tip */}
              <div className="p-3.5 bg-gradient-to-r from-amber-50/60 to-orange-50/60 rounded-2xl border border-amber-200/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-800 font-bold">
                    <Heart className="w-3.5 h-3.5 text-brand-500 fill-brand-500" />
                    <span>Tip your delivery partner</span>
                  </div>
                  {tip > 0 && (
                    <button
                      onClick={() => setTip(0)}
                      className="text-[11px] text-slate-500 hover:text-red-500 font-semibold"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  100% of your tip goes directly to our delivery executive.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  {tipOptions.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setTip(tip === t.value ? 0 : t.value)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition ${
                        tip === t.value
                          ? 'bg-brand-500 text-white shadow-sm'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-brand-300'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                  {tip > 0 && !tipOptions.some((t) => t.value === tip) && (
                    <span className="px-3 py-1.5 rounded-xl bg-brand-500 text-white text-xs font-black">
                      ₹{tip}
                    </span>
                  )}
                </div>
              </div>

              {/* Coupon Section */}
              <div className="pt-2 space-y-2">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Coupon (e.g. WELCOME50)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 uppercase font-bold text-slate-800"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
                  >
                    Apply
                  </button>
                </form>

                {couponError && <p className="text-xs text-red-500 font-medium pl-1">{couponError}</p>}

                {appliedCoupon ? (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-800">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold">
                        '{appliedCoupon.code}' applied (-₹{discount})
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-emerald-700 hover:text-red-600 text-[11px] font-extrabold uppercase tracking-wide hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {PROMO_COUPONS.slice(0, 3).map((cp) => (
                      <button
                        key={cp.code}
                        type="button"
                        onClick={() => handleQuickApply(cp)}
                        className="px-2.5 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-200 text-[10px] font-bold flex-shrink-0 transition flex items-center gap-1"
                      >
                        <Tag className="w-2.5 h-2.5" />
                        <span>{cp.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Bill Details */}
              <div className="p-4 bg-cream-100 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="font-black text-slate-800 pb-1.5 border-b border-slate-200 flex justify-between">
                  <span>Bill Details</span>
                  <span className="text-slate-400 font-normal text-[11px]">Inclusive of GST</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Item Total</span>
                  <span className="font-semibold text-slate-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Fee</span>
                  <span>
                    {deliveryCharge === 0 ? (
                      <span className="text-emerald-600 font-black">FREE</span>
                    ) : (
                      `₹${deliveryCharge}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Platform Fee</span>
                  <span>₹{platformFee}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST & Restaurant Charges (5%)</span>
                  <span>₹{tax}</span>
                </div>
                {tip > 0 && (
                  <div className="flex justify-between text-brand-600 font-bold">
                    <span>Delivery Tip</span>
                    <span>₹{tip}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-black">
                    <span>Coupon Savings</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-900">
                  <span>To Pay</span>
                  <span className="text-brand-600 text-base">₹{grandTotal}</span>
                </div>
              </div>
            </div>
          )}

          {/* Footer CTA */}
          {items.length > 0 && (
            <div className="p-4 border-t border-slate-100 bg-white">
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-between transition shadow-xl shadow-brand-500/25"
              >
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-brand-100">Total Bill</div>
                  <div className="text-base font-black">₹{grandTotal}</div>
                </div>
                <div className="flex items-center gap-2 font-black">
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
              <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>100% Hygienic Food • Safe Doorstep Delivery</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
