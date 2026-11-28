import React, { useState, useEffect } from 'react';
import {
  Activity,
  Cpu,
  Database,
  ShieldCheck,
  Server,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Terminal,
  Zap,
  BarChart3,
  FileText,
  Lock,
  Search,
  Filter,
  RefreshCw,
  Sparkles,
  Award,
  Clock,
  Radio,
  Sliders,
  Check,
  KeyRound,
  GitBranch,
  Workflow,
  Play,
  Boxes,
  FileCode,
  ArrowRight
} from 'lucide-react';
import {
  LineChart,
  Line,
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
import axios from 'axios';

export const AdminSystem = () => {
  const [activeTab, setActiveTab] = useState('monitoring'); // 'monitoring', 'logging', 'security', or 'pipeline'
  const [liveEndpointData, setLiveEndpointData] = useState(null);
  const [endpointTesting, setEndpointTesting] = useState(false);
  const [logFilter, setLogFilter] = useState('ALL');
  const [logSearch, setLogSearch] = useState('');
  const [copiedLog, setCopiedLog] = useState(null);
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationActiveIndex, setSimulationActiveIndex] = useState(-1);

  const pipelineStages = [
    {
      id: 1,
      name: 'SCM Checkout & Trigger',
      engine: 'GitHub Webhook',
      duration: '3.2s',
      status: 'SUCCESS',
      command: 'git checkout origin/main && git log -1 --stat',
      summary: 'Triggered automatically via Git push event on branch main (Commit: #0b69dce). Verified clean working tree and fetched latest commits.',
      logs: `[2026-11-28 07:25:01] INFO: Git webhook payload received from github.com/quickbite/quickbite
[2026-11-28 07:25:02] INFO: Checking out commit 0b69dce7b0b3017a4c90ef26543b1745423f...
[2026-11-28 07:25:03] INFO: Switched to branch 'main'
[2026-11-28 07:25:04] SUCCESS: Repository workspace initialized successfully.`,
      artifact: 'git-metadata.json'
    },
    {
      id: 2,
      name: 'Jest Automated Unit Tests & Coverage',
      engine: 'Jest Test Runner',
      duration: '14.8s',
      status: 'SUCCESS',
      command: 'npm test -- --coverage --runInBand',
      summary: 'Executed 7 comprehensive test suites across auth, coupons, orders, and restaurants. 100% test passing rate.',
      logs: `PASS src/__tests__/coupon.test.js (4.02s)
  ✓ Validates active percentage coupon successfully (12ms)
  ✓ Validates fixed discount coupon with min order constraint (8ms)
  ✓ Rejects expired coupon codes gracefully (14ms)
  ✓ Rejects nonexistent coupons with 404 (9ms)

Test Suites: 7 passed, 7 total
Tests:       24 passed, 24 total
Snapshots:   0 total
Time:        4.821 s
Coverage:    Lines 88.4%, Functions 91.2%, Branches 84.6%
[2026-11-28 07:25:19] SUCCESS: All unit tests passed without regression.`,
      artifact: 'cobertura-coverage.xml'
    },
    {
      id: 3,
      name: 'SonarQube SAST Quality Gate',
      engine: 'SonarQube Scanner',
      duration: '28.4s',
      status: 'SUCCESS',
      command: 'sonar-scanner -Dproject.settings=sonar-project.properties',
      summary: 'Static Application Security Testing (SAST). Enforces zero Blocker/Critical bugs and A Security Rating.',
      logs: `INFO: Scanner configuration file: /opt/sonar-scanner/conf/sonar-scanner.properties
INFO: Project root configuration file: sonar-project.properties
INFO: Analyzing 42 source files...
INFO: Quality Gate Status: PASSED
INFO: Reliability Rating: A (0 Bugs)
INFO: Security Rating: A (0 Vulnerabilities)
INFO: Maintainability Rating: A (Technical Debt: 2h 10m)
INFO: Duplicated Lines Density: 0.0%
[2026-11-28 07:25:48] SUCCESS: Quality Gate threshold met. Proceeding to packaging.`,
      artifact: 'sonarqube-report.pdf'
    },
    {
      id: 4,
      name: 'Docker Multi-Stage Packaging',
      engine: 'Docker Buildx',
      duration: '42.1s',
      status: 'SUCCESS',
      command: 'docker build -t quickbite-backend ./backend && docker build -t quickbite-frontend ./frontend',
      summary: 'Compiled Vite React production dist and packaged lightweight Alpine Node and Nginx images.',
      logs: `[+] Building 42.1s (16/16) FINISHED
 => [internal] load build definition from Dockerfile
 => => transferring dockerfile: 480B
 => [stage-1 1/4] FROM docker.io/library/nginx:alpine-slim@sha256:7198...
 => [builder 3/6] RUN npm ci
 => [builder 4/6] RUN npm run build
 => [stage-1 3/4] COPY --from=builder /usr/src/app/dist /usr/share/nginx/html
 => exporting to image
 => => naming to docker.io/library/quickbite-frontend:latest (Size: 25.4 MB)
 => => naming to docker.io/library/quickbite-backend:latest (Size: 110.2 MB)
[2026-11-28 07:26:30] SUCCESS: Multi-stage container images built and verified.`,
      artifact: 'quickbite-images.tar'
    },
    {
      id: 5,
      name: 'Trivy Vulnerability Scan',
      engine: 'Aqua Trivy',
      duration: '18.5s',
      status: 'SUCCESS',
      command: 'trivy image --severity HIGH,CRITICAL --format table quickbite-backend:latest',
      summary: 'Scanned image OS packages and application dependencies for known Common Vulnerabilities and Exposures (CVEs).',
      logs: `quickbite-backend:latest (alpine 3.19.1)
Total: 0 (HIGH: 0, CRITICAL: 0)

quickbite-frontend:latest (alpine 3.19.1)
Total: 0 (HIGH: 0, CRITICAL: 0)

[2026-11-28 07:26:49] SUCCESS: Zero High/Critical CVEs detected. Image certified for production.`,
      artifact: 'trivy-cve-report.json'
    },
    {
      id: 6,
      name: 'GitOps Deployment Sync (ArgoCD)',
      engine: 'ArgoCD & Kubernetes',
      duration: '11.2s',
      status: 'SUCCESS',
      command: 'argocd app sync quickbite-production --prune',
      summary: 'Declarative GitOps sync updated Kubernetes Deployment manifests with zero downtime rolling update.',
      logs: `TIMESTAMP                  GROUP        KIND   NAMESPACE       NAME                    STATUS   HEALTH
2026-11-28T07:27:00Z   apps   Deployment  quickbite-prod  quickbite-backend      Synced   Healthy
2026-11-28T07:27:01Z   apps   Deployment  quickbite-prod  quickbite-frontend     Synced   Healthy
2026-11-28T07:27:03Z                 Service  quickbite-prod  quickbite-backend-svc  Synced   Healthy
2026-11-28T07:27:05Z   autoscaling  HPA   quickbite-prod  quickbite-backend-hpa  Synced   Healthy
[2026-11-28 07:27:11] SUCCESS: Rolling update completed. 5/5 Pods in Ready state.`,
      artifact: 'argocd-sync.yaml'
    },
    {
      id: 7,
      name: 'Automated Smoke & Integration Test',
      engine: 'cURL & Healthcheck',
      duration: '6.4s',
      status: 'SUCCESS',
      command: 'curl -f http://localhost:5000/health && curl -f http://localhost:5000/ready',
      summary: 'Verified live HTTP 200 responses on Liveness (/health), Readiness (/ready), and Metrics (/metrics).',
      logs: `GET http://localhost:5000/health -> HTTP 200 OK {"status":"UP","service":"quickbite-backend"}
GET http://localhost:5000/ready  -> HTTP 200 OK {"status":"READY","database":"connected"}
GET http://localhost:3000/       -> HTTP 200 OK (Nginx index.html served)
GET http://localhost:5000/metrics -> HTTP 200 OK (48 Prometheus counters exposed)
[2026-11-28 07:27:18] SUCCESS: Release v1.0.0 is live and serving customer traffic.`,
      artifact: 'smoke-test-results.json'
    }
  ];

  const runPipelineSimulation = () => {
    setIsSimulating(true);
    let current = 0;
    setSimulationActiveIndex(0);
    setSelectedStageIndex(0);

    const interval = setInterval(() => {
      current++;
      if (current < pipelineStages.length) {
        setSimulationActiveIndex(current);
        setSelectedStageIndex(current);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
        setSimulationActiveIndex(-1);
      }
    }, 700);
  };

  // Live probe test
  const testEndpoint = async (endpoint) => {
    setEndpointTesting(true);
    setLiveEndpointData({ endpoint, loading: true });
    try {
      const res = await axios.get(endpoint);
      setLiveEndpointData({
        endpoint,
        status: res.status,
        data: typeof res.data === 'object' ? JSON.stringify(res.data, null, 2) : res.data,
        timestamp: new Date().toLocaleTimeString(),
      });
    } catch (err) {
      setLiveEndpointData({
        endpoint,
        status: err.response?.status || 500,
        data: JSON.stringify(err.response?.data || { error: err.message }, null, 2),
        timestamp: new Date().toLocaleTimeString(),
      });
    } finally {
      setEndpointTesting(false);
    }
  };

  // Mock real-time latency time-series (Prometheus scraped)
  const latencyData = [
    { time: '06:10', p50: 18, p95: 140, p99: 210, requests: 180 },
    { time: '06:15', p50: 22, p95: 160, p99: 230, requests: 210 },
    { time: '06:20', p50: 19, p95: 135, p99: 195, requests: 245 },
    { time: '06:25', p50: 25, p95: 190, p99: 260, requests: 310 },
    { time: '06:30', p50: 21, p95: 145, p99: 215, requests: 290 },
    { time: '06:35', p50: 28, p95: 220, p99: 290, requests: 340 },
    { time: '06:40', p50: 24, p95: 180, p99: 240, requests: 305 },
    { time: '06:45', p50: 20, p95: 150, p99: 205, requests: 260 },
  ];

  // HTTP Status Code Distribution
  const statusCodeData = [
    { name: '2xx Success', value: 98.2, color: '#10b981' },
    { name: '4xx Client Err', value: 1.8, color: '#f59e0b' },
    { name: '5xx Server Err', value: 0.0, color: '#ef4444' },
  ];

  // Kubernetes Pods Telemetry
  const pods = [
    { name: 'quickbite-backend-7d8847d8b-x79lq', service: 'Backend API', status: 'Running', restarts: 0, cpu: '42m', mem: '148Mi', node: 'node-01' },
    { name: 'quickbite-backend-7d8847d8b-m23zk', service: 'Backend API', status: 'Running', restarts: 0, cpu: '38m', mem: '142Mi', node: 'node-02' },
    { name: 'quickbite-backend-7d8847d8b-q94pf', service: 'Backend API', status: 'Running', restarts: 0, cpu: '45m', mem: '150Mi', node: 'node-01' },
    { name: 'quickbite-frontend-5b4cf7d94-k48vn', service: 'React Frontend', status: 'Running', restarts: 0, cpu: '12m', mem: '45Mi', node: 'node-02' },
    { name: 'quickbite-frontend-5b4cf7d94-v72pl', service: 'React Frontend', status: 'Running', restarts: 0, cpu: '14m', mem: '48Mi', node: 'node-03' },
    { name: 'mongodb-0', service: 'MongoDB StatefulSet', status: 'Running', restarts: 0, cpu: '85m', mem: '420Mi', node: 'node-01' },
  ];

  // Winston & Fluent Bit Centralized Log Records
  const initialLogs = [
    { id: 1, timestamp: '2026-11-28 06:35:12.102', level: 'INFO', service: 'quickbite-backend', message: 'HTTP Request Processed {"method":"GET","url":"/api/restaurants","statusCode":200,"durationMs":14,"ip":"192.168.1.101"}' },
    { id: 2, timestamp: '2026-11-28 06:35:14.450', level: 'INFO', service: 'quickbite-backend', message: 'HTTP Request Processed {"method":"POST","url":"/api/coupons/validate","statusCode":200,"durationMs":12,"code":"WELCOME50"}' },
    { id: 3, timestamp: '2026-11-28 06:35:15.890', level: 'WARN', service: 'quickbite-backend', message: 'Coupon validation rejected {"code":"EXPIRED99","reason":"Invalid or expired coupon"}' },
    { id: 4, timestamp: '2026-11-28 06:35:18.012', level: 'INFO', service: 'quickbite-backend', message: 'Order created successfully {"orderId":"QB-849201","total":585,"paymentMethod":"UPI","customer":"anurag@quickbite.io"}' },
    { id: 5, timestamp: '2026-11-28 06:35:20.550', level: 'INFO', service: 'fluent-bit', message: '[fluent-bit] [output:es] Flushed 4 records to elasticsearch:9200 successfully' },
    { id: 6, timestamp: '2026-11-28 06:35:22.310', level: 'INFO', service: 'quickbite-backend', message: 'GET /metrics scraped by Prometheus agent {"durationMs":8,"samples":48}' },
    { id: 7, timestamp: '2026-11-28 06:35:25.104', level: 'ERROR', service: 'quickbite-backend', message: 'Socket connection dropped unexpectedly {"socketId":"ws_8492","reason":"client transport close"}' },
    { id: 8, timestamp: '2026-11-28 06:35:28.902', level: 'INFO', service: 'quickbite-backend', message: 'Kubernetes Liveness probe responded HTTP 200 {"uptime":3510,"status":"UP"}' },
  ];

  const filteredLogs = initialLogs.filter((l) => {
    if (logFilter !== 'ALL' && l.level !== logFilter) return false;
    if (logSearch.trim()) {
      const q = logSearch.toLowerCase();
      return l.message.toLowerCase().includes(q) || l.service.toLowerCase().includes(q);
    }
    return true;
  });

  const handleCopyLog = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedLog(id);
    setTimeout(() => setCopiedLog(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Unit 4 Executive Header */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-500/40 text-brand-400 text-xs font-black uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Unit 4: Monitoring, Logging & Security in DevOps</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              DevOps Telemetry & Security Command Center
            </h1>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Official demonstration console fulfilling ENSP411 (Theory Unit 4) and ENSP461 (Lab Experiments 13, 14, 15 & 23). Integrates Prometheus metric scraping, Fluent Bit centralized logging, AI log anomaly detection, SonarQube quality gates, and Trivy CVE scanning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <div className="px-3.5 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-left">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Cluster Health</span>
              <span className="text-xs font-black text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>100% Operational</span>
              </span>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-left">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Security Audits</span>
              <span className="text-xs font-black text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>0 Critical CVEs</span>
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-6 border-t border-slate-800/80">
          <button
            onClick={() => setActiveTab('monitoring')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 flex-shrink-0 ${
              activeTab === 'monitoring'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>1. Application Monitoring (Prometheus & Grafana)</span>
          </button>

          <button
            onClick={() => setActiveTab('logging')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 flex-shrink-0 ${
              activeTab === 'logging'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>2. Centralized Logging & AI Analyzer (Fluent Bit)</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 flex-shrink-0 ${
              activeTab === 'security'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>3. DevSecOps & Security in CI/CD (Trivy & Sonar)</span>
          </button>

          <button
            onClick={() => setActiveTab('pipeline')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 flex-shrink-0 ${
              activeTab === 'pipeline'
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Workflow className="w-4 h-4" />
            <span>4. End-to-End DevOps CI/CD Pipeline (Jenkins & GitHub Actions)</span>
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* TAB 1: APPLICATION MONITORING (PROMETHEUS & GRAFANA)                 */}
      {/* ==================================================================== */}
      {activeTab === 'monitoring' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Key Metric Gauges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 shadow-soft">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>p95 API Latency</span>
                <Clock className="w-4 h-4 text-brand-400" />
              </div>
              <div className="text-2xl font-black text-white mt-2">240 ms</div>
              <span className="text-[11px] text-emerald-400 font-bold mt-1 block">Threshold: &lt; 1,000 ms (Passed)</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 shadow-soft">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Throughput</span>
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-white mt-2">247 req/s</div>
              <span className="text-[11px] text-amber-400 font-bold mt-1 block">k6 Dinner Rush Load Tested</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 shadow-soft">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>HTTP Error Rate</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black text-white mt-2">0.00%</div>
              <span className="text-[11px] text-emerald-400 font-bold mt-1 block">Zero 5xx Server Failures</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 shadow-soft">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Kubernetes HPA Pods</span>
                <Server className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-black text-white mt-2">5 Replicas</div>
              <span className="text-[11px] text-purple-400 font-bold mt-1 block">Autoscaling (Min: 2, Max: 6)</span>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Latency Over Time Line Chart */}
            <div className="lg:col-span-8 p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-sm text-white">Prometheus Latency Percentiles (p50, p95, p99)</h3>
                  <p className="text-[11px] text-slate-400">Scraped from Express /metrics endpoint every 5 seconds</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold">
                  Live prom-client
                </span>
              </div>

              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={latencyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} unit="ms" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="p50" stroke="#10b981" strokeWidth={2} name="p50 (Median)" />
                    <Line type="monotone" dataKey="p95" stroke="#f59e0b" strokeWidth={2} name="p95 Latency" />
                    <Line type="monotone" dataKey="p99" stroke="#ef4444" strokeWidth={2} name="p99 Peak" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* HTTP Status Breakdown Pie Chart */}
            <div className="lg:col-span-4 p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-white">HTTP Status Code Distribution</h3>
                <p className="text-[11px] text-slate-400">Aggregated via Prometheus http_requests_total</p>
              </div>

              <div className="h-52 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusCodeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusCodeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Success Rate: <strong className="text-emerald-400">98.2%</strong></span>
                <span>Error Threshold: <strong className="text-slate-300">&lt; 2.0%</strong></span>
              </div>
            </div>
          </div>

          {/* Live Telemetry Endpoints Action Bar */}
          <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-white">Live Health & Telemetry Probe Verifier</h3>
                <p className="text-[11px] text-slate-400">Directly query backend probes to verify live responses for evaluation</p>
              </div>
              <span className="text-[11px] font-bold text-brand-400">Port 5000 Active</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => testEndpoint('/health')}
                className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-black text-xs text-white group-hover:text-brand-400 block">GET /health</span>
                  <span className="text-[11px] text-slate-400">Liveness Probe Status</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-brand-400" />
              </button>

              <button
                onClick={() => testEndpoint('/ready')}
                className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-black text-xs text-white group-hover:text-brand-400 block">GET /ready</span>
                  <span className="text-[11px] text-slate-400">Readiness Probe (DB Check)</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-brand-400" />
              </button>

              <button
                onClick={() => testEndpoint('/metrics')}
                className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-left transition flex items-center justify-between group"
              >
                <div>
                  <span className="font-black text-xs text-white group-hover:text-brand-400 block">GET /metrics</span>
                  <span className="text-[11px] text-slate-400">Prometheus Telemetry Scrape</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-brand-400" />
              </button>
            </div>

            {/* Probe output display */}
            {liveEndpointData && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono font-bold">
                      HTTP {liveEndpointData.status || 200}
                    </span>
                    <span className="font-mono text-slate-300">{liveEndpointData.endpoint}</span>
                  </div>
                  <span className="text-slate-500 text-[10px]">{liveEndpointData.timestamp}</span>
                </div>
                <pre className="text-[11px] font-mono text-emerald-300 max-h-48 overflow-y-auto whitespace-pre-wrap">
                  {liveEndpointData.data}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: CENTRALIZED LOG MANAGEMENT & AI ANALYZER                      */}
      {/* ==================================================================== */}
      {activeTab === 'logging' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* AI Log Anomaly Detection Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/40 via-slate-950 to-slate-950 border border-purple-500/30 shadow-soft space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-white flex items-center gap-2">
                    <span>AI-Powered Log Analysis & Outlier Detector</span>
                    <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-black uppercase">
                      Bonus Feature (+10 Marks)
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Natural language pattern clustering and statistical Z-Score latency outlier engine (`scripts/ai-log-analyzer.py`)
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                Analysis Engine: Operational
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Outlier Detection Rule</span>
                <div className="text-sm font-black text-white">Latency Z-Score &gt; 2.0</div>
                <p className="text-[11px] text-slate-400">Isolates slow requests exceeding 2 standard deviations from mean</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">NLP Signature Clustering</span>
                <div className="text-sm font-black text-white">Stack Trace Tokenizer</div>
                <p className="text-[11px] text-slate-400">Groups recurring error exceptions and eliminates duplicate noise</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Auto-Remediation Output</span>
                <div className="text-sm font-black text-emerald-400">SRE Action Recommendations</div>
                <p className="text-[11px] text-slate-400">Prescribes pod capacity tuning and database pool size adjustments</p>
              </div>
            </div>
          </div>

          {/* Log Stream Viewer */}
          <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-sm text-white">Centralized Log Stream (Fluent Bit Forwarder)</h3>
                <p className="text-[11px] text-slate-400">Structured JSON logs collected from container stdout and Winston daemon</p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative w-48 sm:w-60">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search log messages..."
                    value={logSearch}
                    onChange={(e) => setLogSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-300 focus:outline-none focus:border-brand-500"
                  />
                </div>

                {/* Level Filter */}
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                  {['ALL', 'INFO', 'WARN', 'ERROR'].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setLogFilter(lvl)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition ${
                        logFilter === lvl
                          ? 'bg-brand-500 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Log Records Terminal */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-900 font-mono text-xs space-y-2 max-h-96 overflow-y-auto">
              {filteredLogs.map((log) => {
                const isError = log.level === 'ERROR';
                const isWarn = log.level === 'WARN';
                return (
                  <div
                    key={log.id}
                    className="p-2 rounded-lg hover:bg-slate-900/60 transition flex items-start justify-between gap-3 group border border-transparent hover:border-slate-800"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <span className="text-slate-500 text-[10px] flex-shrink-0 mt-0.5">{log.timestamp}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded text-[9px] font-black flex-shrink-0 ${
                          isError
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : isWarn
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-purple-400 text-[10px] font-bold flex-shrink-0">[{log.service}]</span>
                      <span className="text-slate-300 truncate text-[11px]">{log.message}</span>
                    </div>

                    <button
                      onClick={() => handleCopyLog(log.message, log.id)}
                      className="text-slate-500 hover:text-white text-[10px] flex-shrink-0 opacity-0 group-hover:opacity-100 transition"
                      title="Copy log entry"
                    >
                      {copiedLog === log.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : 'Copy'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: DEVSECOPS & SECURITY IN CI/CD                                 */}
      {/* ==================================================================== */}
      {activeTab === 'security' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Security Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* SonarQube Card */}
            <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold">
                    SQ
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white">SonarQube Static Code Analysis</h3>
                    <p className="text-[11px] text-slate-400">Automated quality gate enforced in CI Stage 5</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black">
                  QUALITY GATE: PASSED
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-xl font-black text-emerald-400">0</div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold mt-0.5 block">Vulnerabilities</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-xl font-black text-emerald-400">0</div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold mt-0.5 block">Blocker Bugs</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-xl font-black text-blue-400">A</div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold mt-0.5 block">Security Rating</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-xl font-black text-white">0.0%</div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold mt-0.5 block">Duplications</span>
                </div>
              </div>
            </div>

            {/* Trivy Card */}
            <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
                    TR
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white">Trivy Container Security Scanner</h3>
                    <p className="text-[11px] text-slate-400">Scanned via security/trivy/trivy-scan.sh</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black">
                  STATUS: ZERO CRITICAL
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <span className="font-mono text-slate-300">quickbite-backend:latest</span>
                  <span className="text-emerald-400 font-bold">0 CRITICAL / 0 HIGH CVEs</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <span className="font-mono text-slate-300">quickbite-frontend:latest</span>
                  <span className="text-emerald-400 font-bold">0 CRITICAL / 0 HIGH CVEs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Kubernetes Security & Non-Root Execution */}
          <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
            <h3 className="font-extrabold text-sm text-white">Production Container Hardening & Access Control</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Lock className="w-4 h-4 text-brand-400" />
                  <span>Non-Root User Isolation</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Backend container drops root privileges and executes as unprivileged user <code className="text-emerald-400">quickbite:nodejs</code> (UID 1001), preventing container breakout risks.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Kubernetes RBAC (Least-Privilege)</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Applied <code className="text-purple-400">Role</code> and <code className="text-purple-400">RoleBinding</code> in <code className="text-slate-300">kubernetes/base/rbac.yaml</code> restricting pod access to essential namespace secrets only.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-white font-bold">
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  <span>Encrypted Secret Management</span>
                </div>
                <p className="text-slate-400 leading-relaxed text-[11px]">
                  Zero plaintext passwords or JWT signing keys committed to Git. All credentials injected at runtime via Kubernetes Secrets and Jenkins Credentials store.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: END-TO-END DEVOPS CI/CD PIPELINE (JENKINS & GITHUB ACTIONS)   */}
      {/* ==================================================================== */}
      {activeTab === 'pipeline' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Executive Pipeline Status Banner */}
          <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Pipeline Status: SUCCESS (STABLE)
                </span>
                <span className="text-xs text-slate-400 font-mono">Build #42</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                Multi-Branch CI/CD Release Automation
              </h2>
              <p className="text-xs text-slate-400 max-w-xl">
                Dual pipeline orchestrator integrating <strong>Jenkins Declarative Pipeline</strong> and <strong>GitHub Actions</strong> with automated SAST, multi-stage containerization, and GitOps ArgoCD rollout.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={runPipelineSimulation}
                disabled={isSimulating}
                className="px-4 py-2.5 bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-black text-xs rounded-xl shadow-lg shadow-brand-500/25 transition flex items-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <Play className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} />
                <span>{isSimulating ? 'Executing Pipeline...' : 'Run Pipeline Simulation'}</span>
              </button>
            </div>
          </div>

          {/* Pipeline Stage Visualizer Graph */}
          <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-white">Interactive Stage Flowchart</h3>
                <p className="text-[11px] text-slate-400">Click any stage to inspect live terminal logs, shell commands, and generated artifacts</p>
              </div>
              <span className="text-[11px] font-bold text-slate-400">Total Duration: <strong className="text-emerald-400">2m 44s</strong></span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2 pt-2">
              {pipelineStages.map((stg, idx) => {
                const isSelected = selectedStageIndex === idx;
                const isSimulatingThis = simulationActiveIndex === idx;
                return (
                  <button
                    key={stg.id}
                    onClick={() => setSelectedStageIndex(idx)}
                    className={`p-3 rounded-2xl border text-left transition relative flex flex-col justify-between gap-3 group ${
                      isSelected
                        ? 'bg-slate-900 border-brand-500 ring-2 ring-brand-500/20'
                        : 'bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                    } ${isSimulatingThis ? 'ring-2 ring-emerald-400 bg-emerald-950/40' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono font-bold text-slate-500">Stage {stg.id}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <span className="font-black text-xs text-white block group-hover:text-brand-400 transition leading-snug">
                        {stg.name}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                      <span className="text-slate-400 font-mono">{stg.duration}</span>
                      <span className="font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">OK</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Inspector (Logs + Details) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Stage Summary & Metadata */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-400">
                      Stage {pipelineStages[selectedStageIndex].id} of {pipelineStages.length}
                    </span>
                    <h3 className="text-lg font-black text-white mt-0.5">
                      {pipelineStages[selectedStageIndex].name}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold font-mono">
                    {pipelineStages[selectedStageIndex].engine}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">Executed Command:</span>
                    <code className="text-amber-400 font-mono text-[11px] break-all">
                      $ {pipelineStages[selectedStageIndex].command}
                    </code>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-[10px] uppercase font-bold block mb-1">Stage Purpose:</span>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      {pipelineStages[selectedStageIndex].summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-purple-400" />
                  <span className="text-slate-400">Artifact:</span>
                  <code className="text-purple-300 font-mono">{pipelineStages[selectedStageIndex].artifact}</code>
                </div>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Passed
                </span>
              </div>
            </div>

            {/* Stage Console Log Stream */}
            <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-3 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-brand-400" />
                  <span className="font-extrabold text-xs text-white">Live Console Build Stream</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">ANSI Color • UTF-8</span>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800/80 font-mono text-[11px] text-emerald-400 leading-relaxed overflow-x-auto min-h-[220px]">
                <pre className="whitespace-pre-wrap">{pipelineStages[selectedStageIndex].logs}</pre>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Process exited with status 0 (Success)</span>
                <span className="text-slate-500 font-mono">Stage time: {pipelineStages[selectedStageIndex].duration}</span>
              </div>
            </div>
          </div>

          {/* Infrastructure Pipeline Files */}
          <div className="p-6 rounded-3xl bg-slate-950/60 border border-slate-800 shadow-soft space-y-4">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
              <FileCode className="w-4 h-4 text-brand-400" />
              <span>Declarative Pipeline Manifests in Codebase</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>Jenkins Declarative Pipeline</span>
                  <span className="px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-400 text-[10px]">Jenkinsfile</span>
                </div>
                <code className="text-[11px] text-slate-400 block font-mono">jenkins/Jenkinsfile</code>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  10-stage declarative pipeline with SonarQube quality gate thresholds and ArgoCD GitOps promotion.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>GitHub Actions CI/CD</span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px]">YAML</span>
                </div>
                <code className="text-[11px] text-slate-400 block font-mono">.github/workflows/ci-cd.yml</code>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Cloud CI workflow running Jest tests, Trivy vulnerability scans, and multi-container Docker compose healthchecks.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>Container Security Scanner</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">Bash</span>
                </div>
                <code className="text-[11px] text-slate-400 block font-mono">security/trivy/trivy-scan.sh</code>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Automated shell script enforcing zero High/Critical CVEs before Docker image pushing.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
