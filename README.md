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

## 📸 Visual Showcase & Implementation Proof

### 1. 🍽️ Customer Storefront & Ordering Workflow
| Restaurant Discovery & Hero Banner | Restaurant Menu & Customization | Cart Drawer & Bill Breakdown |
| :---: | :---: | :---: |
| <img src="ss/01_customer_home.png" width="280" /> | <img src="ss/02_restaurant_menu.png" width="280" /> | <img src="ss/04_cart_bill_breakdown.png" width="280" /> |

### 2. ⚡ Real-Time Multi-Tenant Isolation & Brewer's CAP AP Mode
| User A (Anurag) Order Tracker | User B (Priya) Order Tracker | Brewer's CAP AP Mode Architecture |
| :---: | :---: | :---: |
| <img src="ss/05_user_a_orders.png" width="280" /> | <img src="ss/06_user_b_orders.png" width="280" /> | <img src="ss/07_cap_ap_modal.png" width="280" /> |

### 3. 🛡️ Admin Operations & Order Dispatcher
| Operations Dashboard | Real-Time Order Dispatcher | Restaurant & Catalog Management |
| :---: | :---: | :---: |
| <img src="ss/08_admin_dashboard.png" width="280" /> | <img src="ss/09_admin_dispatcher.png" width="280" /> | <img src="ss/10_admin_catalog.png" width="280" /> |

### 4. 📊 Unit 4 SRE Observability & DevSecOps Center
| SRE Telemetry & Live Gauges | Centralized Winston JSON Logs | DevSecOps Security & JWT Audit |
| :---: | :---: | :---: |
| <img src="ss/11_unit4_sre_telemetry.png" width="280" /> | <img src="ss/12_centralized_logs.png" width="280" /> | <img src="ss/13_security_devsecops.png" width="280" /> |

### 5. 🚀 CI/CD Pipeline & GitHub Actions Automation
| 7-Stage DevOps Pipeline Visualizer | GitHub Actions Automated Workflow Runs | Raw Prometheus OpenMetrics (`/metrics`) |
| :---: | :---: | :---: |
| <img src="ss/15_cicd_pipeline_flowchart.png" width="280" /> | <img src="ss/16_github_actions_runs.png" width="280" /> | <img src="ss/14_prometheus_raw_metrics.png" width="280" /> |

### 6. 🐳 Docker Desktop Production Stack & E2E Test Suite
| Docker Desktop Multi-Container Stack | Real-Time Container Engine Logs | Jest Automated E2E Test Suite (28/28 Pass) |
| :---: | :---: | :---: |
| <img src="ss/17_docker_desktop_stack.png" width="280" /> | <img src="ss/18_docker_desktop_logs.png" width="280" /> | <img src="ss/19_jest_tests_passing.png" width="280" /> |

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

## 🛠️ Getting Started

### 🐳 Quick Start with Docker Desktop (Recommended)
Launch the entire multi-container production stack (Frontend, Backend, MongoDB) with a single command:
```bash
docker compose -f docker/docker-compose.yml up -d --build
```
* **Customer Storefront:** `http://localhost:3000` (Nginx Alpine Multi-stage)
* **Administrative Operations Console:** `http://localhost:3000/admin`
* **API Gateway & Health Probes:** `http://localhost:5000`
  * Health Probe (Liveness): `http://localhost:5000/health`
  * Readiness Probe: `http://localhost:5000/ready`
  * Prometheus Telemetry: `http://localhost:5000/metrics`
* **MongoDB Database Container:** `localhost:27017` (Persistent Volume `mongodb_data`)

---

### 💻 Manual Local Development (Node.js)

#### 1. Backend Server
```bash
cd backend
npm install
npm run dev # Runs on http://localhost:5000 with nodemon and Winston logging
```

#### 2. Frontend Application
```bash
cd frontend
npm install
npm run dev # Runs on http://localhost:5173 with Vite HMR
```

---

## 👥 Demo User Personas & Credentials

The system provides multi-tenant data isolation following real-world e-commerce standards:

| Persona | Role | Email | Password | Sample Data & Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **User A (Anurag Pandey)** | Customer | `anurag@quickbite.io` | `customerpassword123` | Non-Veg Biryani, Sector 65 Gurugram, Live Orders `QB-849201` & `QB-719342` |
| **User B (Priya Sharma)** | Customer | `priya@quickbite.io` | `customerpassword123` | 100% Pure Veg, DLF Cyber City, Live Order `QB-993411` |
| **Lead SRE Admin** | Administrator | `admin@quickbite.io` | `adminpassword123` | Full access to Dispatcher, Catalog, SRE Observability & CI/CD Pipeline |

> *Quick-Switch Feature:* Both Customer and Admin interfaces include 1-click persona switchers on the Navbar, Orders Page, and Admin Console to seamlessly demonstrate multi-tenant data isolation during lab evaluations.

---

## 🏛️ Brewer's CAP Theorem: AP Mode Architecture

QuickBite is architected according to **Brewer's CAP Theorem** as an **AP System (Availability + Partition Tolerance)** with **Eventual Consistency**:
* **High Availability (A):** In food delivery (like Swiggy/Zomato), browsing restaurants, adding dishes to cart, and placing orders must never fail or block the customer, even during peak flash sales or network disruptions.
* **Partition Tolerance (P):** The system survives network splits between the React client, API gateway pods, and MongoDB replica nodes using local optimistic caching and client-side cart reconciliation.
* **Eventual Consistency:** Order status changes (`PLACED` ➔ `CONFIRMED` ➔ `PREPARING` ➔ `OUT_FOR_DELIVERY` ➔ `DELIVERED`) are broadcast asynchronously via WebSocket (`Socket.IO`) events. In the event of a brief partition, the client seamlessly synchronizes upon reconnection.

---

## 📋 Comprehensive Phase Roadmap (100% Completed)

All 12 phases of the project have been fully architected, implemented, containerized, tested, and validated:

- [x] **PHASE 1: Project Foundation & Design System (Completed)**
  - Swiggy/Zomato-inspired responsive UI built with Tailwind CSS, Lucide icons, Inter & Plus Jakarta Sans typography.
  - Standardized color tokens (`#FF5200` brand orange, `#FDFBF7` cream backdrop, `#0F172A` dark console surface).

- [x] **PHASE 2: Customer Storefront Modules & Seed Data (Completed)**
  - Dynamic restaurant discovery, cuisine filters, search bar, and customizable food dishes (spiciness, extra cheese, portion sizes).
  - Sliding Cart Drawer, real-time bill breakdown (taxes, delivery fee, platform fee), and coupon redemption engine (`SWIGGY50`, `WELCOME20`, `FREEDEL`).

- [x] **PHASE 3: Admin Management & Dispatch Modules (Completed)**
  - Operations Dashboard with live GMV, active order count, customer growth metrics, and sales trend charts via Recharts.
  - Restaurant & menu catalog manager with 1-click availability toggles, dish price editors, and live order status dispatcher.

- [x] **PHASE 4: Backend REST APIs & Database Schemas (Completed)**
  - Express.js API gateway with asynchronous route handlers for `/api/restaurants`, `/api/foods`, `/api/orders`, `/api/coupons`, and `/api/auth`.
  - Mongoose schemas with strict validations, password hashing via bcrypt, and stateless JWT token authentication.
  - Seed pipeline (`backend/src/database/seed.js`) generating realistic multi-tenant restaurant and order data.

- [x] **PHASE 5: Full-Stack Integration & Real-Time Sockets (Completed)**
  - Bidirectional WebSocket communication via Socket.IO: order status updates in Admin Dispatcher reflect instantly on Customer tracker without page reload.
  - Multi-tenant customer data isolation ensuring User A cannot view User B's orders or profile data.

- [x] **PHASE 6: Docker Containerization & Compose (Completed)**
  - Multi-stage Dockerfiles (`frontend/Dockerfile` on Nginx Alpine, `backend/Dockerfile` on Node Alpine) optimizing image size to <60MB.
  - `docker-compose.yml` orchestrating Frontend, Backend, and MongoDB with custom bridge network (`quickbite-net`), healthchecks, restart policies, and named persistent volumes (`mongodb_data`).

- [x] **PHASE 7: Jenkins CI/CD & DevSecOps Scanning (Completed)**
  - 10-stage declarative pipeline (`jenkins/Jenkinsfile`) automating checkout, linting, unit tests, SonarQube quality gate, Trivy CVE vulnerability scan, Docker multi-stage build, container registry push, and staging deployment.
  - GitHub Actions automated CI/CD workflow (`.github/workflows/ci-cd.yml`) running tests and vulnerability scans on every push and PR.
  - Interactive DevOps Pipeline Visualizer embedded in Admin Console (`AdminSystem.jsx` Tab 4) with step-by-step stage inspection and live simulation.

- [x] **PHASE 8: Kubernetes Orchestration & Scaling (Completed)**
  - Modularized Kubernetes manifests (`kubernetes/base` and `kubernetes/overlays/prod`) including Deployments, Services (ClusterIP & LoadBalancer), ConfigMaps, and Secrets.
  - Horizontal Pod Autoscaler (HPA) configured to auto-scale API Gateway pods between 2 and 6 replicas based on CPU/Memory thresholds.
  - Least-privilege RBAC service accounts, RoleBindings, and NetworkPolicies securing inter-pod communication.

- [x] **PHASE 9: Terraform IaC & Ansible Configuration (Completed)**
  - Modular Terraform infrastructure (`terraform/`) provisioning AWS VPC, public/private subnets, Internet Gateway, security groups, EC2 instances, and managed database.
  - Ansible configuration playbooks (`ansible/`) automating Docker engine installation, system security hardening, container deployment, and monitoring agent setup.

- [x] **PHASE 10: Prometheus, Grafana & ELK Observability (Completed)**
  - Real-time Prometheus metrics exposition via `prom-client` on `/metrics` (HTTP request duration, status codes, active connections, memory usage).
  - Unit 4 SRE Observability Dashboard integrated directly into Admin Console (`AdminSystem.jsx` Tab 1 & Tab 2) displaying live telemetry gauges, Grafana metric charts, and Winston structured JSON logs.
  - Python AI Log Analyzer script (`scripts/ai_log_analyzer.py`) detecting log anomalies, error spikes, and latency bottlenecks.

- [x] **PHASE 11: ArgoCD GitOps & Canary Deployments (Completed)**
  - Argo Rollouts configuration with a 10% canary traffic shifting step, automated health analysis, and zero-downtime progressive delivery.
  - Instant automated rollback runbooks (`docs/rollback_runbook.md`) ensuring fault resilience during failed releases.

- [x] **PHASE 12: E2E Automated Testing & Disaster Recovery (Completed)**
  - 7 comprehensive Jest test suites (`tests/`) validating authentication, order lifecycle, coupon calculations, cart validation, restaurant catalog, and security headers.
  - Automated disaster recovery automation scripts (`scripts/dr_backup_restore.ps1` and `scripts/dr_backup_restore.sh`) executing `mongodump` snapshots and automated recovery tests against local backup archives.

---

## 🎓 Academic Rubric & Curriculum Alignment

This project is tailored to fulfill and exceed the requirements of **B.Tech Computer Science Engineering (AI & ML / DevOps)**:

| Course Unit | Focus Area | QuickBite Project Implementation Proof |
| :--- | :--- | :--- |
| **Unit 1: Introduction to DevOps** | Principles, SDLC, Collaboration | Microservices architecture, Git workflow (`main`, `develop`, feature branches), documentation in `/docs`. |
| **Unit 2: CI/CD Pipelines** | Jenkins, Automation, Quality Gates | 10-stage `Jenkinsfile`, SonarQube quality gate, GitHub Actions workflow (`.github/workflows/ci-cd.yml`). |
| **Unit 3: Containerization & K8s** | Docker, Pods, Services, HPA | Multi-stage Dockerfiles, Compose stack, K8s manifests, HPA autoscaling (2–6 pods), Argo Rollouts canary. |
| **Unit 4: Monitoring & Security** | Prometheus, Grafana, Trivy | Prom-client `/metrics`, Unit 4 SRE telemetry dashboard in Admin portal, Trivy CVE scanning, Winston logs. |
| **Unit 5: IaC & Configuration** | Terraform, Ansible, GitOps | Terraform modular cloud infrastructure, 4 Ansible playbooks, ArgoCD GitOps manifests. |
