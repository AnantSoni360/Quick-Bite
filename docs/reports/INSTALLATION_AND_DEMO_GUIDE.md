# QuickBite: Step-by-Step Installation & Live Demonstration Guide

This guide provides instructions to run, verify, and demonstrate all components of the **QuickBite Cloud-Native Food Ordering Platform** and its **DevOps Lifecycle**.

---

## 📋 Prerequisites
* **Node.js:** v20+ or v26+
* **Docker Engine & Docker Compose:** Installed and operational (Docker Desktop on Windows or Docker on Linux)
* **Git:** Installed
* **Optional:** k6 (for load testing), Python 3 & Selenium (for browser tests)

---

## 🚀 1. Quick Start with Docker Compose (Recommended)

To run the complete platform (React Frontend + Node.js API Gateway + MongoDB Database):

```bash
# 1. Navigate to project root
cd c:\Users\Acer\Downloads\biscuit

# 2. Build and start all services in detached mode
docker compose up -d --build

# 3. Check status of running containers
docker compose ps
```

### Expected Output:
| Name | Image | Status | Ports |
| :--- | :--- | :--- | :--- |
| `quickbite-mongodb` | `mongo:7.0` | Up (healthy) | `0.0.0.0:27017->27017/tcp` |
| `quickbite-backend` | `biscuit-backend:latest` | Up (healthy) | `0.0.0.0:5000->5000/tcp` |
| `quickbite-frontend` | `biscuit-frontend:latest` | Up (healthy) | `0.0.0.0:3000->80/tcp` |

---

## 🌐 2. Web Access Endpoints

| Component | URL | Description |
| :--- | :--- | :--- |
| **Customer Storefront** | [`http://localhost:3000`](http://localhost:3000) | Browse restaurants, add dishes to cart, apply coupons, and checkout. |
| **Admin Console** | [`http://localhost:3000/admin`](http://localhost:3000/admin) | Real-time sales charts, order dispatcher, food catalog, and cluster metrics. |
| **Interactive API Docs** | [`http://localhost:5000/api/docs`](http://localhost:5000/api/docs) | OpenAPI / Swagger interactive testing interface. |
| **Liveness Probe** | [`http://localhost:5000/health`](http://localhost:5000/health) | Kubernetes liveness probe returning `{ status: "UP" }`. |
| **Readiness Probe** | [`http://localhost:5000/ready`](http://localhost:5000/ready) | Kubernetes readiness probe verifying database connectivity. |
| **Prometheus Metrics** | [`http://localhost:5000/metrics`](http://localhost:5000/metrics) | Application telemetry stream scraped by Prometheus. |

---

## 🎬 3. Live Demonstration Walkthrough (For Viva)

### Step 1: Customer Food Ordering Flow
1. Open [`http://localhost:3000`](http://localhost:3000) in your web browser.
2. Select your city using the top **Location Selector** (e.g., *Gurugram, Sector 48*).
3. Click on **Explore** or choose a cuisine like **Biryani** or **Pizza**.
4. Select a restaurant (e.g., *Spice Symphony Kitchen*).
5. Add items to your cart by clicking the **ADD +** button. Notice the quantity controls update dynamically.
6. Open the slide-in **Cart Drawer**:
   * Enter coupon code **`WELCOME50`** and click **Apply**.
   * Observe the discount calculation update the final bill.
7. Click **Proceed to Checkout**:
   * Select **Cash on Delivery (COD)** or **Simulated Instant Payment**.
   * Click **Place Order**.
8. You will be redirected to the **Live Order Tracking** screen:
   * Observe the step progress bar: *Order Placed* $\rightarrow$ *Confirmed* $\rightarrow$ *Preparing* $\rightarrow$ *Out for Delivery* $\rightarrow$ *Delivered*.
   * Click the **Step to Next Status** button to demonstrate live status progression.

---

### Step 2: Administrative Operations & Telemetry
1. Navigate to [`http://localhost:3000/admin`](http://localhost:3000/admin).
2. **Overview:** Review total revenue, order count, active customers, and the weekly revenue area chart.
3. **Order Lifecycle Dispatcher:** Click **Orders** in the sidebar. Locate your recently placed order and update its status from *Order Placed* to *Preparing*.
4. **DevOps & Cluster Infrastructure:** Click **DevOps & Metrics** in the sidebar:
   * View live simulated Kubernetes pod states.
   * Click the **Prometheus Metrics** link to inspect live latency histograms and counters.

---

### Step 3: Run Automated Test Suites
Run the backend test suite verifying probes, validation, and API routes:

```bash
cd backend
npm test
```
* **Expected Result:** All 7 unit and API integration tests pass with 0 errors.

---

### Step 4: Run k6 Load Testing
Simulate high-concurrency peak dining rush traffic:

```bash
# Execute k6 load test script
k6 run tests/load/k6-load-test.js
```
* **Expected Result:** Ramps up to 100 concurrent virtual users; p95 latency stays under 1,000 ms; error rate remains under 2%.

---

### Step 5: Disaster Recovery Demonstration (Backup & Restore)
Demonstrate automated BSON database backup and point-in-time restoration:

```bash
# 1. Take database backup
bash scripts/backup-mongodb.sh

# 2. Verify compressed archive created
ls -lh backups/mongodb/

# 3. Simulate disaster recovery restoration
bash scripts/restore-mongodb.sh backups/mongodb/<LATEST_BACKUP>.tar.gz
```
* **Expected Result:** Database restored cleanly, verified via `/ready` endpoint responding with HTTP 200 `READY`.

---

## 🛑 4. Stopping the Application
```bash
# Stop all Docker Compose containers
docker compose down

# Stop containers and remove persistent volumes
docker compose down -v
```
