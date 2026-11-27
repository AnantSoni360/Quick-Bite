# QuickBite Disaster Recovery & Business Continuity Plan

## 1. Executive Summary & Objectives
The purpose of this Disaster Recovery (DR) plan is to ensure high availability, data integrity, and rapid service restoration for the QuickBite Cloud-Native Food Ordering Platform in the event of hardware failure, database corruption, pod crash loops, or accidental data deletion.

---

## 2. Recovery Metrics: RPO and RTO

### Recovery Point Objective (RPO)
* **Definition:** The maximum acceptable age of files or transactions that must be recovered from backup storage for normal operations to resume after an outage.
* **QuickBite Target RPO:** **≤ 15 minutes**
* **Implementation:**
  * Automated hourly BSON snapshots via cron jobs (`scripts/backup-mongodb.sh`).
  * Continuous write-ahead transaction logging (Oplog) in MongoDB replica set deployments.
  * In production, order item snapshots and customer records are replicated across multi-AZ nodes, limiting potential data loss to under 15 minutes of in-flight carts.

### Recovery Time Objective (RTO)
* **Definition:** The maximum acceptable duration of time within which business processes must be restored after a service disruption.
* **QuickBite Target RTO:** **≤ 5 minutes**
* **Implementation:**
  * Automated Kubernetes pod restarts through liveness/readiness probes (`/health`, `/ready`).
  * Instant traffic diversion via Argo Rollouts and Nginx Ingress.
  * Point-in-time database restoration via `scripts/restore-mongodb.sh` in under 3 minutes for typical production volumes.

---

## 3. Disaster Recovery Procedures & Testing

### Simulation Scenario: Accidental Database Data Loss
1. **Baseline State:** QuickBite cluster is healthy, handling active orders.
2. **Snapshot Creation:**
   ```bash
   bash scripts/backup-mongodb.sh
   # Generates: ./backups/mongodb/quickbite_dump_<TIMESTAMP>.tar.gz
   ```
3. **Simulated Failure:**
   ```bash
   # Simulating isolated collection drop
   docker exec -it quickbite-mongodb mongosh --eval "use quickbite; db.orders.drop();"
   ```
4. **Failure Detection:**
   * Prometheus triggers `HighOrderFailureRate` alert.
   * Admin dashboard shows pending order lookup failures.
5. **Execution of Recovery:**
   ```bash
   bash scripts/restore-mongodb.sh ./backups/mongodb/quickbite_dump_<TIMESTAMP>.tar.gz
   ```
6. **Post-Recovery Verification:**
   * Verify all seeded and placed orders restored intact.
   * Confirm Prometheus `database_connection_status` metric returns to `1` (Healthy).
   * Readiness probe `/ready` responds with HTTP 200 `READY`.
