import React, { useState } from 'react';
import { Users, Search, Shield, UserCheck, UserX, Mail, Phone } from 'lucide-react';

export const AdminUsers = () => {
  const [users, setUsers] = useState([
    { id: 'usr_1', name: 'Anurag Pandey', email: 'anurag@quickbite.io', phone: '+91 98765 43210', role: 'customer', ordersCount: 14, status: 'Active' },
    { id: 'usr_2', name: 'Pabitra Giri', email: 'pabitra@quickbite.io', phone: '+91 98112 33445', role: 'customer', ordersCount: 8, status: 'Active' },
    { id: 'usr_3', name: 'Saksham Pachauri', email: 'saksham@quickbite.io', phone: '+91 99881 22334', role: 'customer', ordersCount: 19, status: 'Active' },
    { id: 'usr_4', name: 'Anant Soni', email: 'anant@quickbite.io', phone: '+91 97112 88990', role: 'customer', ordersCount: 5, status: 'Active' },
    { id: 'usr_5', name: 'Piyush Gauswami', email: 'piyush@quickbite.io', phone: '+91 96554 11223', role: 'customer', ordersCount: 11, status: 'Active' },
    { id: 'usr_admin', name: 'QuickBite Lead Admin', email: 'admin@quickbite.io', phone: '+91 90000 00001', role: 'admin', ordersCount: 42, status: 'Active' },
  ]);

  const [search, setSearch] = useState('');

  const handleToggleStatus = (id) => {
    setUsers(
      users.map((u) => {
        if (u.id === id) {
          if (u.role === 'admin') {
            alert('Cannot disable the primary admin account.');
            return u;
          }
          return { ...u, status: u.status === 'Active' ? 'Disabled' : 'Active' };
        }
        return u;
      })
    );
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">Customer & User Directory</h1>
        <p className="text-xs text-slate-400 mt-1">Manage registered customer accounts, roles, and authorization states</p>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Filter by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500"
        />
      </div>

      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3 rounded-l-xl">User</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Role</th>
              <th className="p-3">Orders</th>
              <th className="p-3">Account Status</th>
              <th className="p-3 rounded-r-xl text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.map((u) => (
              <tr key={u.id} className="hover:bg-slate-900/40 transition">
                <td className="p-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-extrabold text-white">{u.name}</div>
                      <div className="text-[10px] text-slate-500">{u.id}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3">
                  <div className="text-slate-300">{u.email}</div>
                  <div className="text-[10px] text-slate-500">{u.phone}</div>
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                      u.role === 'admin'
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="p-3 font-semibold text-white">{u.ordersCount} orders</td>
                <td className="p-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      u.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="p-3 text-right">
                  {u.role !== 'admin' && (
                    <button
                      onClick={() => handleToggleStatus(u.id)}
                      className="px-3 py-1 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                    >
                      {u.status === 'Active' ? 'Disable' : 'Enable'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
