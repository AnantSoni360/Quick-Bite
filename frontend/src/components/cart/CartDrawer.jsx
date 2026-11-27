import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ArrowRight, Tag, ShoppingBag, ShieldCheck } from 'lucide-react';

export const CartDrawer = () => {
  const {
    items,
    restaurant,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryCharge,
    tax,
    discount,
    grandTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'WELCOME50') {
      try {
        applyCoupon({
          code: 'WELCOME50',
          discountType: 'percentage',
          discountValue: 50,
          maxDiscount: 100,
          minOrderAmount: 200,
        });
        setCouponCode('');
      } catch (err) {
        setCouponError(err.message);
      }
    } else if (code === 'QUICKBITE20') {
      try {
        applyCoupon({
          code: 'QUICKBITE20',
          discountType: 'percentage',
          discountValue: 20,
          maxDiscount: 150,
          minOrderAmount: 150,
        });
        setCouponCode('');
      } catch (err) {
        setCouponError(err.message);
      }
    } else {
      setCouponError('Invalid coupon code. Try WELCOME50 or QUICKBITE20');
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
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-cream-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">Your Cart</h2>
                {restaurant && (
                  <p className="text-xs text-slate-500 truncate max-w-[220px]">
                    from <span className="font-semibold text-brand-600">{restaurant.name}</span>
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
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
              <h3 className="text-lg font-bold text-slate-800 mb-1">Your cart is empty</h3>
              <p className="text-sm text-slate-500 mb-6 max-w-xs">
                Explore delicious dishes from top restaurants and treat yourself!
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/restaurants');
                }}
                className="px-6 py-2.5 rounded-xl bg-brand-500 text-white font-medium hover:bg-brand-600 transition shadow-lg shadow-brand-500/25"
              >
                Browse Restaurants
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Item List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.foodId}
                    className="flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-white hover:border-brand-200 transition shadow-sm"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-slate-800 truncate">{item.name}</h4>
                        <p className="text-xs text-brand-600 font-bold mt-0.5">₹{item.price}</p>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                        <button
                          onClick={() => updateQuantity(item.foodId, -1)}
                          className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-white transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.foodId, 1)}
                          className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-white transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.foodId)}
                        className="p-1.5 text-slate-300 hover:text-red-500 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Section */}
              <div className="pt-2">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Enter Coupon (e.g. WELCOME50)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 uppercase font-medium"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl transition"
                  >
                    Apply
                  </button>
                </form>
                {couponError && <p className="text-xs text-red-500 mt-1 pl-1">{couponError}</p>}

                {appliedCoupon && (
                  <div className="mt-2 p-2 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-800">
                    <span className="font-semibold">Coupon '{appliedCoupon.code}' applied (-₹{discount})</span>
                    <button onClick={removeCoupon} className="text-emerald-700 hover:underline text-[11px] font-bold">
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Bill Details */}
              <div className="p-4 bg-cream-100 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="font-bold text-slate-700 pb-1 border-b border-slate-200 flex justify-between">
                  <span>Bill Breakdown</span>
                  <span className="text-slate-400 font-normal">All taxes included</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Charge</span>
                  <span>{deliveryCharge === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${deliveryCharge}`}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Taxes & Restaurant Charges (5%)</span>
                  <span>₹{tax}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>To Pay</span>
                  <span className="text-brand-600">₹{grandTotal}</span>
                </div>
              </div>
            </div>
          )}

          {/* Footer CTA */}
          {items.length > 0 && (
            <div className="p-4 border-t border-slate-100 bg-white">
              <button
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 px-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-bold flex items-center justify-between transition shadow-lg shadow-brand-500/25"
              >
                <div className="text-left">
                  <div className="text-xs uppercase tracking-wider text-brand-100">Total Amount</div>
                  <div className="text-base font-extrabold">₹{grandTotal}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
              <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>100% Secure Checkout & Live Order Updates</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
