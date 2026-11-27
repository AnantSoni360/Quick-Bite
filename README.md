# QuickBite – Cloud-Native Online Food Ordering & Delivery Platform

> **B.Tech CSE (AI & ML / DevOps) Capstone Engineering Project**
> An enterprise-grade, cloud-native food delivery system featuring microservices architecture, intelligent prompt routing, and an end-to-end DevOps/DevSecOps lifecycle pipeline.

---

## 📌 Project Overview

QuickBite is an end-to-end food ordering and delivery platform (inspired by Swiggy/Zomato) designed not merely as a web application, but as a robust platform to demonstrate real-world cloud deployment, container orchestration, telemetry, and automated delivery pipelines:

* **Customer Web Storefront:** Restaurant discovery, cuisine exploration, dish filtering, shopping cart, coupon application, independent server price calculation, order placement, and live status tracking.
* **Administrative Operations Console:** Real-time metrics overview, restaurant catalog management, dish menu toggling, order lifecycle dispatcher, customer account management, and promotional coupon engine.
* **Cloud-Native Backend & API Gateway:** Express.js REST API with asynchronous request processing, Winston structured logging, Socket.IO real-time event broadcasting, and `prom-client` Prometheus metrics exposition.
* **Integrated DevOps & DevSecOps Lifecycle:** Git branch workflows, multi-stage Docker builds, Jenkins declarative CI/CD pipelines, Trivy container security scanning, SonarQube static code quality gates, Kubernetes manifests with Horizontal Pod Autoscaling (HPA), Argo Rollouts canary deployments (10% step), Prometheus & Grafana telemetry, centralized ELK logging, Terraform IaC, and MongoDB disaster recovery workflows.

---

## 🏗️ Architecture & Component Topology

```
[ Developer Workstation ] ──(Git Push)──> [ GitHub Application Repository ]
                                                    │
                                                    ▼
                                       [ Jenkins CI/CD Pipeline ]
                                        ├── Frontend/Backend Linting
                                        ├── Unit & API Integration Tests
                                        ├── SonarQube Quality Gate
                                        ├── Docker Image Build & Tagging
                                        └── Trivy Security Vulnerability Scan
                                                    │
                                                    ▼
                                       [ GitOps Repository / ArgoCD ]
                                                    │
                                                    ▼
                                    [ Kubernetes / Local Cluster ]
 ┌──────────────────────────────────────────────────┴──────────────────────────────────────────────────┐
 │                                                                                                     │
 ▼                                                  ▼                                                  ▼
[ React Frontend Pods ]                 [ Node.js API Gateway Pods ]                     [ MongoDB StatefulSet ]
(Tailwind CSS, Vite, (HPA Autoscaled, Winston JSON logs, (PersistentVolumeClaims,
 Real-time Cart, Lucide)                 Prometheus Metrics, Sockets)                     Replica Set Health)
 │                                                  │                                                  │
 └──────────────────────────┬───────────────────────┘                                                  │
                            ▼                                                                          │
             [ Ingress / Argo Rollouts ] <─────────────────────────────────────────────────────────────┘
                (10% Canary Step)
                            │
                            ▼
           [ Observability & Monitoring Stack ]
           ├── Prometheus Scraper (/metrics)
           ├── Grafana Dashboards (Alert rules)
           └── Centralized Logging (Fluent Bit / ELK)
```

---

## 🎨 Design System & Color Palette

* **Primary Brand Orange:** `#FF5200` (QuickBite Signature)
* **Secondary Cream Background:** `#FDFBF7` / `#F9F6EF`
* **Dark Charcoal Surface:** `#0F172A` / `#020617` (Admin Portal & Highlights)
* **Typography:** `Plus Jakarta Sans` & `Inter`
* **Icons:** `lucide-react`
* **Charts & Analytics:** `Recharts`

---

## 🚀 Directory Structure

```
quickbite-app/
├── frontend/             # React 18 + Vite + Tailwind CSS + Lucide Icons + Recharts
│   ├── src/
│   │   ├── admin/        # Admin Portal (Dashboard, Restaurants, Foods, Orders, Users, Coupons, Analytics, System)
│   │   ├── components/   # Common Components (Navbar, Footer, CartDrawer, AuthModal)
│   │   ├── context/      # AuthContext, CartContext
│   │   ├── layouts/      # MainLayout, AdminLayout
│   │   ├── pages/        # Customer Storefront (Home, Restaurants, Details, Checkout, Orders, Offers, Profile)
│   │   ├── App.jsx       # Client App Routes
│   │   └── index.css     # Design Tokens & Tailwind Base
│   ├── package.json
│   └── vite.config.js
│
├── backend/              # Node.js + Express.js + Mongoose + Socket.IO + Prom-Client
│   ├── src/
│   │   ├── config/       # Winston Logger, MongoDB connection
│   │   ├── metrics/      # prom-client metrics setup (/metrics)
│   │   ├── middleware/   # requestLogger, errorHandler
│   │   └── server.js     # Express App, Health Probes (/health, /ready), Sockets
│   ├── package.json
│   └── .env.example
│
├── database/             # MongoDB Seed Scripts & Schemas
├── docker/               # Dockerfiles & docker-compose.yml
├── kubernetes/           # K8s manifests & Argo Rollouts
├── docs/                 # Architectural specifications & runbooks
├── .gitignore
└── README.md
```

---

## 🛠️ Getting Started (Local Development)

### 1. Prerequisites
* Node.js v20+ / v26+
* npm v10+

### 2. Frontend Development Server
```bash
cd frontend
npm install
npm run dev
```
Accessible at: `http://localhost:5173`

### 3. Backend Development Server
```bash
cd backend
npm install
npm run dev
# or: node src/server.js
```
Accessible at: `http://localhost:5000`
* Health Probe: `http://localhost:5000/health`
* Readiness Probe: `http://localhost:5000/ready`
* Prometheus Metrics: `http://localhost:5000/metrics`

---

## 📋 Phase Roadmap
- [x] **PHASE 1: Project Foundation & Design System** (Completed)
- [ ] **PHASE 2: Customer Storefront Modules & Seed Data** (In Progress)
- [ ] **PHASE 3: Admin Management & Dispatch Modules**
- [ ] **PHASE 4: Backend REST APIs & Database Schemas**
- [ ] **PHASE 5: Full-Stack Integration & Sockets**
- [ ] **PHASE 6: Docker Containerization & Compose**
- [ ] **PHASE 7: Jenkins CI/CD & DevSecOps Scanning**
- [ ] **PHASE 8: Kubernetes Orchestration & Scaling**
- [ ] **PHASE 9: Terraform IaC & Ansible Configuration**
- [ ] **PHASE 10: Prometheus, Grafana & ELK Observability**
- [ ] **PHASE 11: ArgoCD GitOps & Canary Deployments**
- [ ] **PHASE 12: E2E Automated Testing & Disaster Recovery**
