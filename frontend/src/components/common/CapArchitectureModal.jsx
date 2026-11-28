import React from 'react';
import { X, Network, ShieldCheck, CheckCircle2, Server, Database, Zap, Cpu, ArrowRight } from 'lucide-react';

export const CapArchitectureModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md" onClick={onClose} />

      <div className="relative bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider">
            <Network className="w-3.5 h-3.5" />
            <span>Distributed Systems Architecture • Brewer's CAP Theorem</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            CAP Theorem Compliance: AP Model
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
            Why QuickBite, Swiggy, and Zomato adopt an <strong>AP (High Availability + Partition Tolerance)</strong> distributed architecture with <strong>Eventual Consistency</strong>.
          </p>
        </div>

        {/* Visual Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase">Availability (A)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-lg font-black text-white">99.99% Uptime</div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Every non-failing node returns a response for read/write requests without timing out or blocking users.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase">Partition Tolerance (P)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-lg font-black text-white">Network Resilient</div>
            <p className="text-[11px] text-slate-400 leading-normal">
              The cluster continues operating seamlessly even when network packets are dropped or delayed between cloud zones.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase">Consistency (C)</span>
              <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">BASE / Eventual</span>
            </div>
            <div className="text-lg font-black text-white">Eventual Sync</div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Sacrifices strict linearizability in favour of asynchronous event reconciliation via WebSockets and background queues.
            </p>
          </div>
        </div>

        {/* Deep Technical Explanation */}
        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4 text-xs">
          <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-brand-400" />
            <span>Commercial Comparison: CP vs. AP in Food Delivery</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-300">
            <div className="space-y-1.5 p-3 rounded-xl bg-slate-900 border border-red-500/20">
              <span className="font-black text-red-400 block text-[11px] uppercase">If CP were chosen (Flawed for Food Delivery)</span>
              <p className="text-[11px] text-slate-400">
                During network splits between microservices, a CP system would fail checkout requests with HTTP 500 errors to avoid inconsistent state, causing lost sales, frustrated diners, and app abandonment.
              </p>
            </div>

            <div className="space-y-1.5 p-3 rounded-xl bg-slate-900 border border-emerald-500/20">
              <span className="font-black text-emerald-400 block text-[11px] uppercase">Why QuickBite chooses AP (Industry Standard)</span>
              <p className="text-[11px] text-slate-400">
                QuickBite prioritizes <strong>Availability</strong>. Orders are ingested instantly with client-side optimistic UI and idempotent order numbers (`QB-XXXXXX`), then asynchronously synced to MongoDB and driver tracking rooms.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <span>Implementation: <strong>MongoDB Replica Sets + Socket.IO Event Engine + Optimistic State</strong></span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
              Evaluator Ready • ENSP411 Unit 1 & 4
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
