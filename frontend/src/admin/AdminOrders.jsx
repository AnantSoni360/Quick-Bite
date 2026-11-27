import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Bike,
  ChefHat,
  PackageCheck,
  ChevronRight,
  Eye,
  MapPin,
  X
} from 'lucide-react';

export const AdminOrders = () => {
  const [orders, setOrders] = useState([
    {
      id: 'QB-849201',
      customer: 'Anurag Pandey',
      phone: '+91 98765 43210',
      restaurant: 'Spice Symphony Kitchen',
      items: [
        { name: 'Special Dum Hyderabadi Mutton Biryani', qty: 1, price: 380 },
        { name: 'Garlic Butter Naan (2 Pcs)', qty: 1, price: 90 },
      ],
      amount: '₹494',
      status: 'Preparing',
      address: 'Flat 402, Palm Grove, Sector 65, Gurugram',
      payment: 'Cash on Delivery',
      time: '10 mins ago'
    },
    {
      id: 'QB-849200',
      customer: 'Pabitra Giri',
      phone: '+91 98112 33445',
      restaurant: 'Artisan Woodfire Pizzeria',
      items: [{ name: 'Truffle Burrata Margherita', qty: 1, price: 490 }],
      amount: '₹615',
      status: 'Out for Delivery',
      address: 'House 18, Block C, Hauz Khas, New Delhi',
      payment: 'Simulated Online',
      time: '18 mins ago'
    },
    {
      id: 'QB-849199',
      customer: 'Saksham Pachauri',
      phone: '+91 99881 22334',
      restaurant: 'The Burger Foundry',
      items: [{ name: 'Double Smash Bacon Cheeseburger', qty: 1, price: 320 }],
      amount: '₹378',
      status: 'Order Placed',
      address: 'Villa 12, Indiranagar, Bengaluru',
      payment: 'Cash on Delivery',
      time: '2 mins ago'
    },
    {
      id: 'QB-849198',
      customer: 'Anant Soni',
      phone: '+91 97112 88990',
      restaurant: 'Royal Punjabi Dhaba',
      items: [{ name: 'Dal Makhani Bukhara Style', qty: 2, price: 240 }],
      amount: '₹525',
      status: 'Delivered',
      address: 'Sector 62, Noida, Uttar Pradesh',
      payment: 'Simulated Online',
      time: '45 mins ago'
    },
  ]);

  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalOrder, setActiveModalOrder] = useState(null);

  const statuses = ['Order Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    if (activeModalOrder && activeModalOrder.id === orderId) {
      setActiveModalOrder({ ...activeModalOrder, status: newStatus });
    }
  };

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.restaurant.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || o.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Order Lifecycle Dispatcher</h1>
          <p className="text-xs text-slate-400 mt-1">Live order orchestration and real-time status propagation</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', 'Order Placed', 'Preparing', 'Out for Delivery', 'Delivered'].map((st) => (
          <button
            key={st}
            onClick={() => setSelectedFilter(st)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedFilter === st
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3 rounded-l-xl">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Restaurant</th>
              <th className="p-3">Total</th>
              <th className="p-3">Update Status</th>
              <th className="p-3">Time</th>
              <th className="p-3 rounded-r-xl text-right">View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.map((ord) => (
              <tr key={ord.id} className="hover:bg-slate-900/40 transition">
                <td className="p-3 font-mono font-bold text-white">{ord.id}</td>
                <td className="p-3">
                  <div className="font-semibold text-white">{ord.customer}</div>
                  <div className="text-[10px] text-slate-500">{ord.phone}</div>
                </td>
                <td className="p-3 text-slate-300">{ord.restaurant}</td>
                <td className="p-3 font-black text-white">{ord.amount}</td>
                <td className="p-3">
                  <select
                    value={ord.status}
                    onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-1 text-xs font-bold text-white focus:outline-none focus:border-brand-500"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="p-3 text-slate-500">{ord.time}</td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => setActiveModalOrder(ord)}
                    className="p-1.5 text-slate-400 hover:text-brand-400 hover:bg-slate-800 rounded-lg transition"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {activeModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-black text-white">Order Details #{activeModalOrder.id}</h3>
                <p className="text-xs text-slate-400">{activeModalOrder.restaurant}</p>
              </div>
              <button
                onClick={() => setActiveModalOrder(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800/80">
                <span className="text-slate-400 block font-semibold mb-1">Customer & Delivery</span>
                <p className="text-white font-bold">{activeModalOrder.customer} ({activeModalOrder.phone})</p>
                <p className="text-slate-400 mt-1">{activeModalOrder.address}</p>
                <p className="text-emerald-400 mt-1 font-semibold">Payment: {activeModalOrder.payment}</p>
              </div>

              <div>
                <span className="text-slate-400 font-bold block mb-2">Ordered Dishes</span>
                <div className="space-y-2">
                  {activeModalOrder.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between p-2 bg-slate-950 rounded-xl">
                      <span className="text-slate-300">{it.qty}x {it.name}</span>
                      <span className="font-bold text-white">₹{it.price * it.qty}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center text-sm font-black text-white border-t border-slate-800">
                <span>Grand Total</span>
                <span className="text-brand-400">{activeModalOrder.amount}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveModalOrder(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
