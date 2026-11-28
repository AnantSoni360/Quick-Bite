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
  AlertCircle,
  QrCode,
  Sparkles,
  Heart,
  DoorClosed,
  PhoneOff,
  BellOff,
  Home,
  Briefcase
} from 'lucide-react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const CheckoutPage = () => {
  const {
    items,
    restaurant,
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
    clearCart,
  } = useCart();

  const { user, token } = useAuth();
  const navigate = useNavigate();

  // Saved address presets
  const addressPresets = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      street: 'Flat 402, Tower B, Palm Grove Heights',
      area: 'Golf Course Extension Road, Sector 65',
      city: 'Gurugram',
      pincode: '122018',
      landmark: 'Near Central Plaza Mall',
    },
    {
      id: 'work',
      label: 'Work',
      icon: Briefcase,
      street: 'DLF Cyber City, Building 10, 4th Floor',
      area: 'DLF Phase 2, Sector 24',
      city: 'Gurugram',
      pincode: '122002',
      landmark: 'Opposite Cyber Hub',
    },
  ];

  const [selectedPreset, setSelectedPreset] = useState('home');
  const [deliveryAddress, setDeliveryAddress] = useState(addressPresets[0]);
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi', 'cod', or 'card'
  const [selectedUpiApp, setSelectedUpiApp] = useState('gpay');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sync address & phone when active persona/user changes
  useEffect(() => {
    if (user?.phone) setPhone(user.phone);
    if (user?.email === 'priya@quickbite.io') {
      setSelectedPreset('work');
      setDeliveryAddress(addressPresets[1]);
    } else {
      setSelectedPreset('home');
      setDeliveryAddress(addressPresets[0]);
    }
  }, [user?.email]);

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

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-3xl border border-slate-100 shadow-card text-center">
        <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-black text-slate-800">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500 mt-2 mb-6">
          Please select dishes from a restaurant before heading to checkout.
        </p>
        <Link
          to="/restaurants"
          className="inline-block px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-brand-500/25"
        >
          Explore Top Restaurants
        </Link>
      </div>
    );
  }

  const handleSelectPreset = (preset) => {
    setSelectedPreset(preset.id);
    setDeliveryAddress(preset);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const newOrderId = 'QB-' + Math.floor(100000 + Math.random() * 900000);

    const orderPayload = {
      restaurantId: restaurant?._id || 'rest_1',
      restaurantName: restaurant?.name || 'Behrouz Royal Biryani',
      items: items.map((i) => ({
        foodId: i.foodId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        instructions: i.instructions || '',
      })),
      deliveryAddress,
      customerName: user?.name || 'Anurag Pandey',
      customerEmail: user?.email || 'anurag@quickbite.io',
      customerPhone: phone || user?.phone || '+91 98765 43210',
      paymentMethod,
      tip,
      deliveryInstructions,
      orderNotes,
    };

    try {
      // Post to backend order API
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.post(`${API_BASE}/orders`, orderPayload, { headers });
      const placedOrder = res.data.order;
      clearCart();
      navigate(`/orders?newOrderId=${placedOrder?._id || newOrderId}`);
    } catch (err) {
      console.warn('Backend order call failed, using graceful simulation for demonstration:', err);
      // For standalone demo prior to backend start:
      const simulatedOrder = {
        _id: newOrderId,
        items,
        restaurantName: restaurant?.name || 'Behrouz Royal Biryani',
        grandTotal,
        subtotal,
        deliveryFee: deliveryCharge,
        tip,
        deliveryInstructions,
        deliveryAddress: `${deliveryAddress.street}, ${deliveryAddress.area}, ${deliveryAddress.city}`,
        status: 'Order Placed',
        createdAt: new Date().toISOString(),
        paymentMethod: paymentMethod.toUpperCase(),
        deliveryPartner: {
          name: 'Ramesh Kumar',
          phone: '+91 98112 34567',
          rating: 4.9,
          vaccinated: true,
          vehicle: 'Hero Electric (HR-26-ED-8419)',
        },
        deliveryOtp: '8492',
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Checkout & Place Order</h1>
        <p className="text-xs text-slate-500 mt-1">Review delivery address, items, and secure payment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Delivery details & Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* Address Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>Delivery Address</span>
              </div>
              <span className="text-[11px] text-brand-600 font-bold">25-30 mins delivery</span>
            </div>

            {/* Presets */}
            <div className="flex gap-2">
              {addressPresets.map((preset) => {
                const Icon = preset.icon;
                const isSelected = selectedPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition ${
                      isSelected
                        ? 'bg-brand-500 text-white shadow-sm'
                        : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">House / Flat / Building</label>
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
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Phone Number for Delivery Updates</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          {/* Delivery Instructions */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-3">
            <span className="text-xs font-black text-slate-800 block">Delivery Instructions for Executive</span>
            <div className="grid grid-cols-3 gap-2">
              {instructionOptions.map(({ label, icon: Icon }) => {
                const isSelected = deliveryInstructions === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setDeliveryInstructions(isSelected ? '' : label)}
                    className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 text-xs font-bold ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="truncate w-full">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery Partner Tip */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-black text-slate-800">
                <Heart className="w-4 h-4 text-brand-500 fill-brand-500" />
                <span>Tip Your Delivery Executive</span>
              </div>
              {tip > 0 && (
                <button
                  type="button"
                  onClick={() => setTip(0)}
                  className="text-xs text-slate-400 hover:text-red-500 font-bold"
                >
                  Clear Tip
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Your kindness makes their day. 100% of tips are transferred directly to our delivery executive.
            </p>
            <div className="flex items-center gap-2">
              {tipOptions.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTip(tip === t.value ? 0 : t.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition ${
                    tip === t.value
                      ? 'bg-brand-500 text-white shadow-sm'
                      : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-900 font-black text-sm">
              <CreditCard className="w-4 h-4 text-brand-500" />
              <span>Select Payment Option</span>
            </div>

            <div className="space-y-3">
              {/* UPI Option */}
              <label
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border flex flex-col gap-3 cursor-pointer transition ${
                  paymentMethod === 'upi'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                        <span>Instant UPI (Google Pay, PhonePe, Paytm)</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-black">
                          RECOMMENDED
                        </span>
                      </h4>
                      <p className="text-[11px] text-slate-500">Scan QR or approve instant payment simulation</p>
                    </div>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'upi' ? 'border-brand-500' : 'border-slate-300'
                    }`}
                  >
                    {paymentMethod === 'upi' && <span className="w-2 h-2 rounded-full bg-brand-500" />}
                  </div>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="pt-2 border-t border-brand-100 flex items-center gap-2">
                    {['gpay', 'phonepe', 'paytm'].map((app) => (
                      <button
                        key={app}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedUpiApp(app);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition ${
                          selectedUpiApp === app
                            ? 'bg-purple-600 text-white shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-700'
                        }`}
                      >
                        {app}
                      </button>
                    ))}
                    <span className="text-[11px] text-emerald-600 font-bold ml-auto flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Zero Gateway Charges
                    </span>
                  </div>
                )}
              </label>

              {/* Cash on Delivery (COD) */}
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
                    <h4 className="text-xs font-black text-slate-900">Cash on Delivery (COD)</h4>
                    <p className="text-[11px] text-slate-500">Pay via cash or UPI scan when food arrives</p>
                  </div>
                </div>
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentMethod === 'cod' ? 'border-brand-500' : 'border-slate-300'
                  }`}
                >
                  {paymentMethod === 'cod' && <span className="w-2 h-2 rounded-full bg-brand-500" />}
                </div>
              </label>

              {/* Credit / Debit Card */}
              <label
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                  paymentMethod === 'card'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Credit / Debit Card (Visa, Mastercard, RuPay)</h4>
                    <p className="text-[11px] text-slate-500">Simulated 128-bit encrypted payment demo</p>
                  </div>
                </div>
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentMethod === 'card' ? 'border-brand-500' : 'border-slate-300'
                  }`}
                >
                  {paymentMethod === 'card' && <span className="w-2 h-2 rounded-full bg-brand-500" />}
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Order Summary & Bill */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-soft space-y-4">
            <h3 className="font-black text-sm text-slate-900 pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Order Summary ({items.length} items)</span>
              <span className="text-xs text-brand-600 font-black">{restaurant?.name}</span>
            </h3>

            {/* Dishes list */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {items.map((i) => (
                <div key={i.cartItemId || i.foodId} className="flex justify-between items-start text-xs">
                  <div className="pr-2">
                    <span className="text-slate-800 font-bold">
                      {i.quantity}x {i.name}
                    </span>
                    {i.instructions && (
                      <p className="text-[10px] text-slate-400 mt-0.5">{i.instructions}</p>
                    )}
                  </div>
                  <span className="font-black text-slate-900 flex-shrink-0">₹{i.price * i.quantity}</span>
                </div>
              ))}
            </div>

            {/* Bill Details */}
            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Item Subtotal</span>
                <span className="font-semibold text-slate-800">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charge</span>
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
                <span>Taxes & Restaurant Charges (5%)</span>
                <span>₹{tax}</span>
              </div>
              {tip > 0 && (
                <div className="flex justify-between text-brand-600 font-bold">
                  <span>Delivery Partner Tip</span>
                  <span>₹{tip}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-black">
                  <span>Coupon Savings ({appliedCoupon?.code})</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
                <span>Total Amount to Pay</span>
                <span className="text-brand-600 text-lg">₹{grandTotal}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="w-full mt-4 py-3.5 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-xl shadow-brand-500/25 disabled:opacity-50"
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
