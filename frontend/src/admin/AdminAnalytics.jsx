import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { TrendingUp, Award, DollarSign, Clock } from 'lucide-react';

export const AdminAnalytics = () => {
  const hourlyOrders = [
    { hour: '11 AM', orders: 45 },
    { hour: '12 PM', orders: 120 },
    { hour: '1 PM', orders: 210 },
    { hour: '2 PM', orders: 165 },
    { hour: '3 PM', orders: 50 },
    { hour: '6 PM', orders: 85 },
    { hour: '7 PM', orders: 180 },
    { hour: '8 PM', orders: 290 },
    { hour: '9 PM', orders: 340 },
    { hour: '10 PM', orders: 175 },
  ];

  const cuisineShare = [
    { name: 'Biryani', value: 38, color: '#ff5200' },
    { name: 'Pizza', value: 24, color: '#f59e0b' },
    { name: 'Burgers', value: 18, color: '#3b82f6' },
    { name: 'North Indian', value: 14, color: '#10b981' },
    { name: 'Others', value: 6, color: '#8b5cf6' },
  ];

  const topDishes = [
    { name: 'Dum Hyderabadi Mutton Biryani', orders: 480, revenue: '₹1,82,400', rating: 4.9 },
    { name: 'Truffle Burrata Margherita', orders: 395, revenue: '₹1,93,550', rating: 4.8 },
    { name: 'Double Smash Bacon Cheeseburger', orders: 340, revenue: '₹1,08,800', rating: 4.7 },
    { name: 'Dal Makhani Bukhara Style', orders: 310, revenue: '₹74,400', rating: 4.9 },
    { name: 'Paneer Tikka Afghani Kebab', orders: 260, revenue: '₹70,200', rating: 4.7 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">Business Intelligence & Analytics</h1>
        <p className="text-xs text-slate-400 mt-1">Deep-dive customer behavior, peak delivery patterns, and product performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Hourly Volume Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-white">Peak Order Volume by Hour</h3>
              <p className="text-[11px] text-slate-400">Highlights lunch (1-2 PM) and dinner (8-9 PM) operational surges</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold">
              Today's Volume
            </span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyOrders}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="orders" fill="#ff5200" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cuisine Share Pie */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-sm text-white">Cuisine Revenue Share</h3>
            <p className="text-[11px] text-slate-400">Percentage distribution across categories</p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cuisineShare}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {cuisineShare.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {cuisineShare.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span>{c.name}</span>
                </div>
                <span className="font-bold text-white">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top 5 Dishes Table */}
      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft space-y-4">
        <h3 className="font-extrabold text-sm text-white">Top 5 Revenue Generating Dishes</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Rank & Dish</th>
                <th className="p-3">Total Orders</th>
                <th className="p-3">Gross Revenue</th>
                <th className="p-3 rounded-r-xl">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {topDishes.map((d, idx) => (
                <tr key={d.name} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 font-semibold text-white flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-brand-400">
                      #{idx + 1}
                    </span>
                    <span>{d.name}</span>
                  </td>
                  <td className="p-3 text-slate-300 font-semibold">{d.orders} orders</td>
                  <td className="p-3 font-bold text-white">{d.revenue}</td>
                  <td className="p-3 text-emerald-400 font-bold">★ {d.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
