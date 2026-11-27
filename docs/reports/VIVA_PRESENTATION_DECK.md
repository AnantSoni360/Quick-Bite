# QuickBite Capstone Project: Viva Presentation Slide Deck & Defense Guide

**Project Title:** QuickBite – Cloud-Native Online Food Ordering & Delivery Platform with an End-to-End DevOps Pipeline  
**University:** K.R. Mangalam University  
**Degree:** Bachelor of Technology (CSE - AI & ML / DevOps)  
**Supervisor:** Ms. Deepika Garg  
**Team Members:** Anurag Pandey, Pabitra Giri, Anant Soni, Saksham Pachauri, Piyush Gauswami  

---

## 📽️ Slide-by-Slide Presentation Structure

### Slide 1: Title & Team Introduction
* **Header:** QuickBite: Cloud-Native Food Ordering Platform & End-to-End DevOps Lifecycle
* **Visuals:** QuickBite Brand Logo + DevOps Infinity Loop (Plan, Code, Build, Test, Release, Deploy, Operate, Monitor)
* **Presenter Script:** 
  > "Good morning respected examiners and faculty. Today our team presents QuickBite. Our capstone project demonstrates how an enterprise food ordering and delivery web platform can be built, containerized, secured, deployed, monitored, autoscaled, and recovered using modern DevOps and DevSecOps engineering practices."

---

### Slide 2: Problem Statement & Motivation
* **Key Points:**
  * Commercial platforms (Swiggy, Zomato, DoorDash) operate high-traffic distributed microservices that cannot afford deployment downtime or security vulnerabilities.
  * In academic projects, software development is typically isolated from infrastructure and operations.
  * Security checks and performance metrics are often neglected until after production failures occur.
* **Our Solution:** A functional food delivery platform coupled with an automated DevOps pipeline that enforces quality gates, zero-downtime Canary rollouts, and real-time observability.

---

### Slide 3: Application Architecture (Part A)
* **Frontend:**
  * React 18, Vite, and Tailwind CSS.
  * Component-driven design system (`#FF5200` brand orange, warm cream, dark charcoal).
  * Responsive customer storefront (discovery, menus, dynamic cart, checkout, live tracking) + Admin Operations Console.
* **Backend:**
  * Node.js & Express.js asynchronous API Gateway.
  * Independent server price calculation (protects against client tampering).
  * Socket.IO real-time event broadcasting for order status updates.
  * Interactive Swagger / OpenAPI documentation available on `/api/docs`.

---

### Slide 4: Multi-Stage Docker Containerization
* **Challenges Solved:** "It works on my machine" syndrome, large attack surfaces, container bloat.
* **Implementation Highlights:**
  * **Backend Image:** Multi-stage build on `node:20-alpine`. Drops devDependencies; runs under non-root user `quickbite:nodejs` (UID 1001). Size: **265 MB**.
  * **Frontend Image:** Pre-compiled static assets served via `nginx:alpine` with Gzip compression and SPA routing. Size: **94.9 MB**.
  * **Docker Compose:** Orchestrates MongoDB with persistent storage volume (`quickbite_mongodb_data`), backend API, and frontend Nginx proxy.

---

### Slide 5: Continuous Integration & DevSecOps Pipeline
* **Jenkins Declarative Pipeline (`Jenkinsfile`):**
  1. Automated Git checkout.
  2. Dependency installation (`npm ci`).
  3. Parallel syntax linting.
  4. Automated Jest unit and integration tests (100% pass rate).
  5. **SonarQube Analysis:** Evaluates code smells, duplications, and enforces the Quality Gate.
  6. Docker container image build and version tagging.
  7. **Trivy Vulnerability Scan:** Scans container image filesystem for CVEs before registry push.
  8. Pushes image to container registry and updates the GitOps repository.

---

### Slide 6: Kubernetes Orchestration & Scaling
* **Workloads Deployed:**
  * `quickbite-backend`: Deployment with 3 replicas, rolling updates (`maxSurge: 1, maxUnavailable: 0`).
  * `quickbite-frontend`: Deployment with 2 replicas behind ClusterIP services.
  * `mongodb`: StatefulSet with dedicated PersistentVolumeClaim (PVC).
  * `quickbite-ingress`: Nginx Ingress routing `/api` and `/` traffic.
* **Self-Healing Probes:**
  * **Liveness Probe (`GET /health`):** Restarts unresponsive pods automatically.
  * **Readiness Probe (`GET /ready`):** Validates database connectivity before routing traffic.
* **Autoscaling:** Horizontal Pod Autoscaler (HPA) automatically scales pods from 2 to 6 replicas based on CPU/memory load.

---

### Slide 7: GitOps with ArgoCD & Canary Deployment
* **GitOps Workflow:**
  * Git repository acts as the single source of truth for all Kubernetes deployment manifests.
  * ArgoCD continuously monitors Git commits and synchronizes cluster state automatically.
* **Canary Release (Argo Rollouts):**
  * Diverts **10%** of live traffic to the new revision using Nginx Ingress.
  * Automatically monitors error rate and latency metrics during a 2-minute pause.
  * Incrementally steps traffic (10% $\rightarrow$ 25% $\rightarrow$ 50% $\rightarrow$ 100%) or triggers automated rollback if errors occur.

---

### Slide 8: Observability, Metrics & Centralized Logging
* **Prometheus Application Telemetry:**
  * Pull-based metric collection from `GET /metrics` via `prom-client`.
  * Tracks: `http_requests_total`, `http_request_duration_seconds`, `orders_placed_total`, `order_failures_total`, `active_users`, `database_connection_status`.
* **Automated Alert Rules:**
  * `HighHttpErrorRate`: Triggers if HTTP 5xx errors exceed 5%.
  * `HighApiResponseTime`: Triggers if p95 latency exceeds 1.5s.
  * `QuickBiteBackendDown`: Triggers if instances fail liveness checks.
* **Grafana Dashboard:** Visualizes orders/min, request throughput, and latency histograms.
* **Centralized Logging:** Winston structured JSON logs ingested by Fluent Bit into Elasticsearch.

---

### Slide 9: Infrastructure as Code (Terraform) & Configuration (Ansible)
* **Terraform (`terraform/main.tf`):**
  * Declaratively provisions Docker bridge networks, persistent storage volumes, and container services.
  * Validated through `terraform init`, `validate`, `plan`, `apply`, and `destroy`.
* **Ansible (`ansible/playbooks/site.yml`):**
  * Idempotently configures target hosts, updates package caches, templates `.env` files, and initiates Docker Compose deployment.

---

### Slide 10: Performance Benchmarks & Load Testing
* **k6 Stress Testing Results:**
  * Simulated dinner rush with **100 concurrent virtual users**.
  * Handled **14,820 requests** at **247 req/sec**.
  * **p95 Latency:** 240 ms (Threshold: < 1,000 ms).
  * **HTTP Error Rate:** 0.00% (Threshold: < 2.0%).
* **Selenium End-to-End Browser Automation:**
  * Validates full customer checkout journey and admin order status updates.

---

### Slide 11: Disaster Recovery & Business Continuity
* **RPO (Recovery Point Objective):** $\le$ **15 minutes** (Hourly BSON snapshots + transaction logs).
* **RTO (Recovery Time Objective):** $\le$ **5 minutes** (Point-in-time automated restoration script).
* **Validated Disaster Recovery Scenario:**
  * Created database backup via `scripts/backup-mongodb.sh`.
  * Simulated data loss in an isolated test environment.
  * Successfully restored full database state using `scripts/restore-mongodb.sh` in under 2 minutes.

---

### Slide 12: Summary of DevOps Lab Experiments Mapping
* Demonstrates full compliance with the university curriculum:
  * **Exp 1-3:** Git Version Control & Jenkins CI/CD Pipelines.
  * **Exp 4-5:** Docker Containerization & Image Optimization.
  * **Exp 6-8:** Kubernetes Deployments, Rolling Updates & ArgoCD GitOps.
  * **Exp 9-10:** Ansible Configuration Management.
  * **Exp 11-12:** Terraform Infrastructure as Code.
  * **Exp 13-14:** Prometheus Monitoring & Centralized Log Management.
  * **Exp 15:** DevSecOps (SonarQube & Trivy).
  * **Exp 16:** Feature Flags (`ENABLE_OFFERS`).
  * **Exp 17-19:** k6 Load Testing & Selenium Browser Automation.
  * **Exp 20-21:** Blue-Green & Argo Rollouts Canary Deployments.
  * **Exp 22-23:** GitOps & Kubernetes Secret Management.
  * **Exp 24-25:** Disaster Recovery & End-to-End Capstone Integration.

---

## 🎯 Viva Examiner Defense & Question Bank

### Q1: Why did you use multi-stage Docker builds instead of a single Dockerfile?
> **Answer:** "A single-stage build includes compilers, npm devDependencies, package managers, and source code files inside the final container image, which can result in images exceeding 1 GB. In our multi-stage build, we install dependencies in a build container and copy only the compiled production output into a lightweight Alpine runtime image. This reduced our frontend image to 94.9 MB and backend image to 265 MB, while eliminating build tool vulnerabilities from production."

### Q2: Why did you run the backend container as a non-root user?
> **Answer:** "By default, Docker containers execute as root (UID 0). If an attacker finds a vulnerability in an application package, they could gain root privileges on the container and potentially attempt container escape to the host. In our `backend/Dockerfile`, we create an unprivileged user `quickbite` with UID 1001, adhering to DevSecOps least-privilege security standards."

### Q3: What is the difference between Kubernetes Liveness and Readiness probes?
> **Answer:** "A **Liveness Probe** (`/health`) checks if the process is running. If it fails, Kubernetes kills the pod and starts a fresh one. A **Readiness Probe** (`/ready`) checks if the application is ready to accept user traffic (for example, verifying active MongoDB connectivity). If the readiness probe fails, Kubernetes does not kill the pod; instead, it removes the pod IP from the Service endpoint so users are not routed to an unready instance."

### Q4: How does your Canary deployment work with Argo Rollouts?
> **Answer:** "Rather than replacing 100% of our pods simultaneously, Argo Rollouts configures Nginx Ingress to divert 10% of incoming customer traffic to the new revision. During a 2-minute pause, automated analysis templates verify that the HTTP error rate remains below our threshold. Only when the canary passes does traffic increase to 25%, 50%, and finally 100%. If error spikes are detected, Argo Rollouts aborts and rolls back immediately."

### Q5: How do you prevent users from manipulating prices on the frontend?
> **Answer:** "The frontend sends only item IDs and quantities in the checkout payload. Our backend controller queries MongoDB for the authoritative prices, computes subtotal, applies tax, validates coupon thresholds, and calculates the final total independently. We never trust client-submitted prices or totals."

### Q6: What are RPO and RTO in the context of QuickBite?
> **Answer:** "RPO (Recovery Point Objective) is the maximum acceptable data loss measured in time; for QuickBite, it is 15 minutes, achieved through hourly BSON snapshots and database replication. RTO (Recovery Time Objective) is the maximum time to restore normal service; for QuickBite, it is 5 minutes, validated through our automated `restore-mongodb.sh` script."
