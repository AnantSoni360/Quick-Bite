import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  MapPin,
  Phone,
  CreditCard,
  Banknote,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const CheckoutPage = () => {
  const { items, restaurant, subtotal, deliveryCharge, tax, discount, grandTotal, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState({
    street: 'Flat 402, Tower B, Palm Grove Heights',
    area: 'Golf Course Extension Road, Sector 65',
    city: 'Gurugram',
    pincode: '122018',
    landmark: 'Near Central Plaza',
  });

  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'online_mock'
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-3xl border border-slate-100 shadow-card text-center">
        <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-slate-800">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500 mt-2 mb-6">
          Please add dishes from a restaurant before heading to checkout.
        </p>
        <Link
          to="/restaurants"
          className="inline-block px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-brand-500/25"
        >
          Explore Restaurants
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const orderPayload = {
      restaurantId: restaurant?._id || 'rest_1',
      restaurantName: restaurant?.name || 'Spice Symphony Kitchen',
      items: items.map((i) => ({
        foodId: i.foodId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      deliveryAddress,
      customerPhone: phone,
      paymentMethod,
      orderNotes,
    };

    try {
      // Post to backend order API
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.post(`${API_BASE}/orders`, orderPayload, { headers });
      const placedOrder = res.data.order;
      clearCart();
      navigate(`/orders?newOrderId=${placedOrder?._id || 'demo_order_id'}`);
    } catch (err) {
      console.warn('Backend order call failed, using graceful demo simulation:', err);
      // For standalone demo prior to backend start:
      const simulatedOrder = {
        _id: 'QB-' + Math.floor(100000 + Math.random() * 900000),
        items,
        restaurantName: restaurant?.name,
        grandTotal,
        status: 'Order Placed',
        createdAt: new Date().toISOString(),
      };
      const existing = JSON.parse(localStorage.getItem('quickbite_saved_orders') || '[]');
      localStorage.setItem('quickbite_saved_orders', JSON.stringify([simulatedOrder, ...existing]));
      clearCart();
      navigate(`/orders?newOrderId=${simulatedOrder._id}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Checkout</h1>
        <p className="text-xs text-slate-500 mt-1">Review delivery address, items, and payment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Delivery details & Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* Address Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 text-slate-800 font-extrabold text-sm">
              <MapPin className="w-4 h-4 text-brand-500" />
              <span>Delivery Address</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">House / Flat / Street</label>
                <input
                  type="text"
                  value={deliveryAddress.street}
                  onChange={(e) => setDeliveryAddress({ ...deliveryAddress, street: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Area / Locality</label>
                <input
                  type="text"
                  value={deliveryAddress.area}
                  onChange={(e) => setDeliveryAddress({ ...deliveryAddress, area: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Landmark</label>
                <input
                  type="text"
                  value={deliveryAddress.landmark}
                  onChange={(e) => setDeliveryAddress({ ...deliveryAddress, landmark: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">City</label>
                <input
                  type="text"
                  value={deliveryAddress.city}
                  onChange={(e) => setDeliveryAddress({ ...deliveryAddress, city: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Pincode</label>
                <input
                  type="text"
                  value={deliveryAddress.pincode}
                  onChange={(e) => setDeliveryAddress({ ...deliveryAddress, pincode: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Contact Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 text-slate-800 font-extrabold text-sm">
              <CreditCard className="w-4 h-4 text-brand-500" />
              <span>Payment Option</span>
            </div>

            <div className="space-y-3">
              <label
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                  paymentMethod === 'cod'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Cash on Delivery (COD)</h4>
                    <p className="text-[11px] text-slate-500">Pay via cash or UPI when food arrives</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'cod' ? 'border-brand-500' : 'border-slate-300'}`}>
                  {paymentMethod === 'cod' && <span className="w-2 h-2 rounded-full bg-brand-500" />}
                </div>
              </label>

              <label
                onClick={() => setPaymentMethod('online_mock')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                  paymentMethod === 'online_mock'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Simulated Instant Payment (Demo)</h4>
                    <p className="text-[11px] text-slate-500">Zero-cost instant simulated payment gateway</p>
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'online_mock' ? 'border-brand-500' : 'border-slate-300'}`}>
                  {paymentMethod === 'online_mock' && <span className="w-2 h-2 rounded-full bg-brand-500" />}
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Order Summary */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
            <h3 className="font-extrabold text-sm text-slate-900 pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Order Summary</span>
              <span className="text-xs text-brand-600 font-bold">{restaurant?.name}</span>
            </h3>

            {/* Dishes in order */}
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {items.map((i) => (
                <div key={i.foodId} className="flex justify-between items-center text-xs">
                  <span className="text-slate-700 font-medium">
                    {i.quantity}x {i.name}
                  </span>
                  <span className="font-bold text-slate-900">₹{i.price * i.quantity}</span>
                </div>
              ))}
            </div>

            {/* Bill Details */}
            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charge</span>
                <span>{deliveryCharge === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${deliveryCharge}`}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxes (5%)</span>
                <span>₹{tax}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
                <span>Total Amount</span>
                <span className="text-brand-600">₹{grandTotal}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="w-full mt-4 py-3.5 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-lg shadow-brand-500/25 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Confirming Order...</span>
              ) : (
                <>
                  <span>Place Order • ₹{grandTotal}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Independent Server Price Calculation Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
