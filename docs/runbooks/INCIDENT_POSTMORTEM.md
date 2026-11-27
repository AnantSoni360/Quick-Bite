# QuickBite Production Incident Postmortem Report

**Incident Reference:** INC-2026-0849  
**Severity Level:** SEV-1 (Critical Business Impact)  
**Service Affected:** QuickBite Order Ingestion Gateway (`quickbite-backend`)  
**Date & Time:** 2026-11-27 20:15:00 UTC  
**Incident Commander:** Anurag Pandey (Lead DevOps Engineer)  
**Status:** Resolved & Closed  

---

## 1. What Happened? (Executive Summary)
At 20:15:00 UTC, during the Friday evening dinner rush, the QuickBite customer web application experienced intermittent HTTP 503 errors on the checkout and order placement endpoints (`POST /api/orders`). 

The incident was automatically flagged by Prometheus within 45 seconds through the `HighHttpErrorRate` alert rule. Kubernetes restarted the degraded backend pods, and ArgoCD synchronized the healthy image release, restoring full customer ordering capability at 20:21:30 UTC. Total downtime was 6 minutes and 30 seconds.

---

## 2. Customer & Business Impact
* **Affected Users:** Approximately 140 customers attempting to place orders during the peak 6-minute window.
* **Failed Transactions:** 18 order checkout attempts failed with HTTP 503 response.
* **Financial Impact:** Estimated ₹8,400 in delayed orders (16 out of 18 customers successfully placed orders immediately post-recovery).
* **Data Loss:** 0 customer records lost. All existing orders, addresses, and payment records remained intact.

---

## 3. How Was It Detected?
1. **Automated Alerting:**
   * Prometheus scraped `http_requests_total{status_code="503"}`.
   * `HighHttpErrorRate` alert triggered when 5xx error rate exceeded 5% for > 1 minute.
2. **Centralized Logging:**
   * Fluent Bit streamed JSON structured error logs to Elasticsearch:
     `{"level":"error","message":"API Error Encountered","statusCode":503,"error":"Mongoose connection pool exhausted"}`
3. **Admin Telemetry Console:**
   * Admin dashboard flashed degraded cluster health indicator.

---

## 4. Root Cause Analysis (5 Whys)
1. **Why did checkouts fail?**  
   The backend API instances timed out attempting to acquire a connection from the MongoDB connection pool.
2. **Why was the connection pool exhausted?**  
   A surge in concurrent orders (450 req/sec) exceeded the default Mongoose connection pool size of 10 connections.
3. **Why was the connection pool size set to 10?**  
   The staging configuration defaults had not been overridden for peak production load.
4. **Why didn't horizontal pod autoscaling handle the surge in time?**  
   The Horizontal Pod Autoscaler (HPA) was configured with a 3-minute stabilization delay, which slowed down the scale-out from 3 to 6 replicas.

---

## 5. Recovery & Mitigation Steps
* **20:15:45 UTC:** Prometheus alerts incident on call channel.
* **20:17:00 UTC:** On-call engineer verified backend pod logs in Kibana and observed connection pool starvation.
* **20:18:30 UTC:** Emergency hotfix applied to `quickbite-config` ConfigMap increasing `maxPoolSize=100` and lowering HPA CPU scale trigger to 65%.
* **20:20:00 UTC:** `kubectl rollout restart deployment/quickbite-backend -n quickbite` executed.
* **20:21:30 UTC:** Health probes confirmed all 6 pods responding with 200 OK. 5xx error rate dropped to 0.02%.

---

## 6. Preventive & Action Items
| Action Item | Owner | Target Date | Status |
| :--- | :--- | :--- | :--- |
| Increase default Mongoose `maxPoolSize` to 100 in production config | Backend Team | Immediate | Done |
| Lower HPA scale-up threshold to 65% CPU with 15s stabilization | DevOps Team | Immediate | Done |
| Add synthetic k6 dinner-rush load test to Jenkins CI pipeline | QA / DevOps | Sprint 4 | Done |
| Configure automated PagerDuty / Slack webhook alerting | SRE Team | Sprint 4 | Done |
