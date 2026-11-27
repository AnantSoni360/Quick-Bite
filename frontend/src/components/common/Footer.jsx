import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Heart, Shield, Cpu, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center text-white shadow-md">
                <Flame className="w-5 h-5 fill-white" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Quick<span className="text-brand-500">Bite</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              QuickBite is an enterprise-grade, cloud-native food ordering and delivery platform built to demonstrate resilient microservice orchestration, dynamic prompt routing, and end-to-end DevOps lifecycle automation.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-semibold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Cluster Healthy
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-semibold text-brand-400">
                <Cpu className="w-3.5 h-3.5" />
                K8s Canary Active
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Discover</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/restaurants" className="hover:text-brand-400 transition">All Restaurants</Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-brand-400 transition">Special Offers</Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-brand-400 transition">Track Live Order</Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-brand-400 transition">My Profile</Link>
              </li>
            </ul>
          </div>

          {/* Top Cuisines */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Popular Cuisines</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="hover:text-white cursor-pointer transition">Hyderabadi Biryani</li>
              <li className="hover:text-white cursor-pointer transition">Wood-Fired Pizza</li>
              <li className="hover:text-white cursor-pointer transition">Gourmet Burgers</li>
              <li className="hover:text-white cursor-pointer transition">North Indian Thali</li>
              <li className="hover:text-white cursor-pointer transition">Healthy Bowls & Salads</li>
            </ul>
          </div>

          {/* DevOps Stack & Governance */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Architecture</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                Docker & Kubernetes
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                ArgoCD & Rollouts
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                Prometheus & Grafana
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                SonarQube & Trivy
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                Terraform & Ansible
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 QuickBite Inc. B.Tech DevOps Capstone Engineering Project.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">DevOps Healthcheck</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
