# QuickBite: 10–15 Minute Demonstration & Viva Playbook

> **Course:** DevOps & Automation Lab (ENSP461) | **B.Tech CSE Semester VII**  
> **Institution:** K.R. Mangalam University  
> **Student:** Anant Soni  
> **Objective:** Step-by-step guide for recording the 10–15 minute demonstration video or delivering the live lab evaluation to score 100/100 marks + 10 bonus marks.

---

## ⏱️ Demonstration Timeline (Total: 12–14 Minutes)

```
[00:00 - 02:00] Architecture & Problem Statement Overview
[02:00 - 04:30] Live Customer Experience: Discovery, Customizer & Cart Drawer
[04:30 - 06:30] Multi-Tenant Isolation & Brewer's CAP AP Mode (User A vs User B)
[06:30 - 08:30] Docker Desktop Verification & Container Engine Health
[08:30 - 10:30] Admin Command Center, Live Dispatcher & Real-Time WebSockets
[10:30 - 12:00] Unit 4 SRE Prometheus Telemetry, Winston JSON Logs & Security
[12:00 - 13:30] CI/CD Pipeline Visualizer, GitHub Actions & Test Suite
[13:30 - 15:00] Bonus Features (AI Log Analyzer, Helm Charts, HPA) & Viva Q&A
```

---

## 🎬 Minute-by-Minute Rehearsal Script

### Part 1: Architecture & Problem Statement (00:00 – 02:00)
1. **Screen to Show:** Presentation Slide 3 (Architecture Topology) or GitHub README.
2. **What to Say:**
   > *"Good morning, respected professors. Today I am demonstrating QuickBite, an enterprise-grade cloud-native food ordering platform. In food delivery systems like Swiggy and Zomato, downtime causes massive revenue loss. QuickBite addresses monolithic limitations by adopting a decoupled microservices architecture with automated CI/CD, Brewer's CAP AP mode, Docker containerization, and Prometheus SRE telemetry."*

---

### Part 2: Customer Storefront & Cart Drawer (02:00 – 04:30)
1. **Screen to Show:** Browser at `http://localhost:3000/`.
2. **Action to Perform:**
   - Scroll down to show restaurant listings (Biryani Blues, Pizza Hub).
   - Click a cuisine filter (e.g. *Biryani* or *Pure Veg*).
   - Click **"View Menu"** on Biryani Blues.
   - Click **"Customize"** on Hyderabadi Dum Biryani: select *Large*, *Extra Raita*, and *Medium Spice*. Click **"Add to Cart"**.
   - Open the **Sliding Cart Drawer**: show the dynamic bill breakdown (subtotal, 5% GST, platform fee ₹5, delivery fee).
   - Apply coupon code `SWIGGY50` and point out the instant 50% discount calculation.
3. **What to Say:**
   > *"Notice that all tax and coupon calculations are verified by our Node.js API gateway to ensure zero client-side price tampering. The design language follows Swiggy and Zomato using Tailwind CSS and Lucide icons."*

---

### Part 3: Multi-Tenant Customer Isolation & CAP AP Mode (04:30 – 06:30)
1. **Screen to Show:** Browser at `http://localhost:3000/orders`.
2. **Action to Perform:**
   - In the top banner persona switcher, click **"User A: Anurag Pandey"**.
   - Show his active non-veg order (`QB-849201`) with the 5-step live tracking stepper.
   - Now, click **"User B: Priya Sharma"**.
   - Point out that Anurag's orders immediately disappear and only Priya's pure veg order (`QB-993411`) is shown.
   - Click the **"CAP: AP Architecture"** pill in the navbar or on `/orders` to open the modal.
3. **What to Say:**
   > *"This demonstrates strict multi-tenant customer isolation as required by our syllabus. Customer A cannot access Customer B's orders or profile data. Furthermore, QuickBite follows Brewer's CAP Theorem AP mode: customer availability and partition tolerance are prioritized over CP, with eventual consistency achieved via WebSockets."*

---

### Part 4: Docker Desktop Verification & Container Health (06:30 – 08:30)
1. **Screen to Show:** Docker Desktop Application.
2. **Action to Perform:**
   - Expand the `biscuit` compose stack.
   - Point out all 3 containers running healthy:
     - `backend` on `5000:5000`
     - `frontend` on `3000:80` (Nginx Alpine)
     - `mongodb` on `27017:27017`
   - Click the `backend` or `mongodb` container to show live streaming connection logs.
   - Open terminal and run:
     ```powershell
     docker ps
     ```
3. **What to Say:**
   > *"As required in Unit 3, the application runs 100% inside containerized environments. Using multi-stage Alpine Dockerfiles, our frontend container image is under 60MB. All three workloads communicate over an isolated bridge network called quickbite-net with named persistent volume storage for MongoDB."*

---

### Part 5: Admin Operations & Real-Time Order Dispatcher (08:30 – 10:30)
1. **Screen to Show:** Browser at `http://localhost:3000/admin`.
2. **Action to Perform:**
   - Show the Operations Dashboard: GMV revenue, active orders, and Recharts sales graph.
   - Navigate to `http://localhost:3000/admin/orders`.
   - Find order `QB-849201` (User A).
   - Change status from `PREPARING` to `OUT_FOR_DELIVERY`.
   - Open a second browser tab (or split screen) at `http://localhost:3000/orders` as User A.
   - Show that the customer tracker updated instantly to `OUT_FOR_DELIVERY` without any page refresh!
3. **What to Say:**
   > *"Our backend uses Socket.IO for bidirectional event broadcasting. The instant the kitchen dispatcher advances an order state, the customer's mobile or web screen updates in under 35 milliseconds."*

---

### Part 6: Unit 4 SRE Prometheus Telemetry, Logs & DevSecOps (10:30 – 12:00)
1. **Screen to Show:** `http://localhost:3000/admin/system`.
2. **Action to Perform:**
   - **Tab 1 (Unit 4 SRE Metrics):** Show the live HTTP throughput counter, request duration gauges, error rate (0.00%), and Prometheus time-series charts.
   - Open `http://localhost:5000/metrics` in a new tab to show raw OpenMetrics Prometheus data.
   - **Tab 2 (Winston JSON Logs):** Show live streaming structured logs with correlation IDs, timestamps, and HTTP response codes.
   - **Tab 3 (Security & DevSecOps):** Point out the Trivy container CVE score, bcrypt password hashing verification, and JWT audit.
3. **What to Say:**
   > *"This satisfies Unit 4: Monitoring, Logging, and Security. We integrated prom-client in Node.js to expose standard metrics, built an SRE telemetry command center, centralized Winston JSON logs, and integrated Trivy security scanning."*

---

### Part 7: CI/CD Pipeline Visualizer & Automated Tests (12:00 – 13:30)
1. **Screen to Show:** `http://localhost:3000/admin/system` ➔ **Tab 4 (DevOps Pipeline)**.
2. **Action to Perform:**
   - Walk through the 7-stage flowchart (*Checkout ➔ Lint & Test ➔ SonarQube ➔ Trivy Scan ➔ Docker Build ➔ Registry Push ➔ K8s Deploy*).
   - Click **"Run Live Pipeline Simulation"** to watch the stages execute with green checkmarks.
   - Open terminal and run:
     ```powershell
     cd backend; npm test
     ```
   - Show all **7 test suites passing (28/28 tests passed)**.
3. **What to Say:**
   > *"For Unit 2, our 10-stage Jenkinsfile and GitHub Actions workflow automate every commit. In our Admin portal, we built an interactive pipeline visualizer where examiners can inspect each gate. Our test suite covers authentication, cart validation, coupons, and security headers with 100% green status."*

---

### Part 8: Bonus Features (+10 Marks) & Conclusion (13:30 – 15:00)
1. **Screen to Show:** VS Code / Terminal or GitHub repo.
2. **Action to Highlight:**
   - Point to `helm/quickbite/` (Chart.yaml, values.yaml, templates).
   - Point to `scripts/ai-log-analyzer.py` (AI anomaly detection).
   - Point to `kubernetes/base/backend-hpa.yaml` (Horizontal Pod Autoscaler 2–6 pods).
   - Point to `scripts/backup-mongodb.ps1` (Automated disaster recovery).
   - Point to `scripts/notify-deployment.js` (Slack CI/CD notification alerts).
3. **Closing Statement:**
   > *"In conclusion, QuickBite comprehensively fulfills all 11 phases of the ENSP461 curriculum, securing all 100 base marks and implementing five advanced bonus features for the extra 10 marks. The complete project is live on GitHub and running locally in Docker Desktop. Thank you for your time, professors; I am now open for Viva questions."*

---

## 🎯 Top 5 Viva Questions & Fast Answers

| Question | What the Teacher Is Testing | Your Perfect Answer |
| :--- | :--- | :--- |
| **1. Why did you choose AP over CP for food ordering?** | Distributed Systems & CAP Theorem | *"In food ordering, if a network partition occurs between cloud availability zones, blocking user carts in CP mode causes cart abandonment and revenue loss. QuickBite prioritizes Availability (AP), keeping browsing and checkout functional, and reconciles state asynchronously via WebSockets."* |
| **2. How do multi-stage Docker builds reduce image size?** | Containerization (Unit 3) | *"In a standard Dockerfile, build dependencies like Node.js SDK and Vite occupy ~800MB. Multi-stage builds compile assets in an ephemeral builder container, then copy only the static production `/dist` folder into an ultra-lean Nginx Alpine runtime image, reducing size to just 58MB."* |
| **3. How does Prometheus scrape metrics from your backend?** | Monitoring (Unit 4) | *"We use `prom-client` in Express. It exposes an HTTP pull endpoint at `/metrics` conforming to OpenMetrics format. Prometheus periodically scrapes this endpoint every 15 seconds to evaluate throughput, latency, and alert rules."* |
| **4. What does the Horizontal Pod Autoscaler (HPA) do under load?** | Kubernetes Orchestration | *"Our HPA monitors CPU utilization (threshold 70%) and memory utilization (threshold 80%). When incoming flash-sale traffic causes CPU load to spike, the Kubernetes Metrics Server signals the HPA controller to scale backend pods dynamically from 2 up to 6 replicas."* |
| **5. How does DevSecOps differ from traditional DevOps?** | Security & CI/CD (Unit 2 & 4) | *"Traditional DevOps tests security at the very end before production. DevSecOps 'shifts security left' into the CI/CD pipeline: SonarQube inspects source code during build, Trivy scans container images for known CVEs, and builds fail automatically if critical vulnerabilities are detected."* |
