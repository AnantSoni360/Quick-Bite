import React from 'react';
import {
  Activity,
  Cpu,
  Database,
  ShieldCheck,
  Server,
  Layers,
  CheckCircle2,
  ExternalLink,
  Terminal,
  Zap
} from 'lucide-react';

export const AdminSystem = () => {
  const pods = [
    { name: 'quickbite-backend-7d8847d8b-x79lq', service: 'Backend API', status: 'Running', restarts: 0, cpu: '42m', mem: '148Mi' },
    { name: 'quickbite-backend-7d8847d8b-m23zk', service: 'Backend API', status: 'Running', restarts: 0, cpu: '38m', mem: '142Mi' },
    { name: 'quickbite-backend-7d8847d8b-q94pf', service: 'Backend API', status: 'Running', restarts: 0, cpu: '45m', mem: '150Mi' },
    { name: 'quickbite-frontend-5b4cf7d94-k48vn', service: 'React Frontend', status: 'Running', restarts: 0, cpu: '12m', mem: '45Mi' },
    { name: 'quickbite-frontend-5b4cf7d94-v72pl', service: 'React Frontend', status: 'Running', restarts: 0, cpu: '14m', mem: '48Mi' },
    { name: 'mongodb-0', service: 'MongoDB StatefulSet', status: 'Running', restarts: 0, cpu: '85m', mem: '420Mi' },
  ];

  const metricsEndpoints = [
    { label: 'Prometheus Application Metrics', url: 'http://localhost:5000/metrics', desc: 'Real-time counters, gauges, order totals and duration histograms' },
    { label: 'Liveness Probe Endpoint', url: 'http://localhost:5000/health', desc: 'Kubernetes liveness probe verification' },
    { label: 'Readiness Probe Endpoint', url: 'http://localhost:5000/ready', desc: 'Database connectivity and dependency readiness check' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">DevOps & Cluster Infrastructure</h1>
        <p className="text-xs text-slate-400 mt-1">Live telemetry, Kubernetes pod states, and automated security controls</p>
      </div>

      {/* Cluster Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-soft">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Cluster Status</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <div className="text-xl font-black text-white mt-2">Kubernetes v1.30</div>
          <span className="text-[11px] text-emerald-400 font-bold mt-1 block">All Nodes Ready</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-soft">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Canary Rollout</span>
            <Zap className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-xl font-black text-white mt-2">Argo Rollouts</div>
          <span className="text-[11px] text-brand-400 font-bold mt-1 block">10% Step Routing (Stable)</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-soft">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Security Scan</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-black text-white mt-2">Trivy & Sonar</div>
          <span className="text-[11px] text-emerald-400 font-bold mt-1 block">0 Critical CVEs</span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 shadow-soft">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>GitOps Sync</span>
            <Layers className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xl font-black text-white mt-2">ArgoCD</div>
          <span className="text-[11px] text-blue-400 font-bold mt-1 block">Synced with 'main'</span>
        </div>
      </div>

      {/* Pod Status Table */}
      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-white">Active Pod Replicas</h3>
          <span className="text-[11px] font-bold text-slate-400">Namespace: quickbite</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/60 text-slate-400 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Pod Name</th>
                <th className="p-3">Service</th>
                <th className="p-3">Status</th>
                <th className="p-3">Restarts</th>
                <th className="p-3">CPU Usage</th>
                <th className="p-3 rounded-r-xl">Memory</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
              {pods.map((p) => (
                <tr key={p.name} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 font-semibold text-white">{p.name}</td>
                  <td className="p-3 text-slate-400 font-sans">{p.service}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-sans">
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3 text-slate-400">{p.restarts}</td>
                  <td className="p-3 text-brand-400 font-bold">{p.cpu}</td>
                  <td className="p-3 text-slate-300">{p.mem}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Telemetry Endpoints Card */}
      <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800/80 shadow-soft space-y-4">
        <h3 className="font-extrabold text-sm text-white">Exposed Metrics & Health Endpoints</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {metricsEndpoints.map((ep) => (
            <div key={ep.url} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <span className="font-bold text-white text-xs block">{ep.label}</span>
              <p className="text-[11px] text-slate-400 leading-relaxed">{ep.desc}</p>
              <a
                href={ep.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-400 hover:underline pt-1"
              >
                <span>{ep.url}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
